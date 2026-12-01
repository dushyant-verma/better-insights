<?php
/**
 * Template Name: Visitor Tracking + Book a Demo
 * Description: Demo landing page with a Book a Demo modal, first-party visitor/page-view tracking,
 * local WordPress storage, and optional Zoho Bigin Contact creation.
 *
 * ============================ REQUIRED ONE-TIME SETUP ============================
 * admin-ajax.php never loads page templates, so the AJAX handlers in this file are only
 * registered if WordPress loads this file early. Add this ONE line to the Astra Child
 * theme's functions.php (Appearance > Theme File Editor > functions.php):
 *
 *     require_once get_stylesheet_directory() . '/visitor-tracking-demo.php';
 *
 * When loaded that way the file registers the backend (AJAX handlers, post type, cron retry)
 * and stops before any HTML is output. When WordPress loads it as the page template it also
 * renders the page, exactly as before.
 * ================================================================================
 *
 * IMPORTANT:
 * - Anonymous browsing is stored in WordPress against a random first-party visitor ID.
 * - When the visitor submits the form, the visit summary is associated with the Bigin Contact.
 * - This template does NOT identify anonymous people by name/email/phone.
 * - Obtain appropriate consent and update your privacy notice before enabling analytics.
 *
 * Zoho credentials (add to wp-config.php, never in this file or in JavaScript):
 *   define('VTD_ZOHO_CLIENT_ID',     '...');
 *   define('VTD_ZOHO_CLIENT_SECRET', '...');
 *   define('VTD_ZOHO_REFRESH_TOKEN', '...');
 *   define('VTD_ZOHO_ACCOUNTS_URL',  'https://accounts.zoho.in');  // optional, default .in
 *   define('VTD_ZOHO_API_URL',       'https://www.zohoapis.in');   // optional, default .in
 */

if (!defined('ABSPATH')) { exit; }

/* =====================================================================================
 * BACKEND (loaded once, either from functions.php or from the template include)
 * ===================================================================================== */
if (!defined('VTD_BACKEND_LOADED')) {
define('VTD_BACKEND_LOADED', true);

/** Central logger. Goes to wp-content/debug.log when WP_DEBUG_LOG is on, else the PHP error log. Never pass secrets. */
function vtd_log($message, $context = array()) {
    $line = '[VTD] ' . $message;
    if (!empty($context)) { $line .= ' | ' . wp_json_encode($context); }
    error_log($line);
}

function vtd_install_table() {
    global $wpdb;
    $table = $wpdb->prefix . 'visitor_demo_events';
    require_once ABSPATH . 'wp-admin/includes/upgrade.php';
    $charset = $wpdb->get_charset_collate();
    $sql = "CREATE TABLE {$table} (
        id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
        visitor_id varchar(64) NOT NULL,
        session_id varchar(64) NOT NULL,
        event_type varchar(32) NOT NULL,
        page_url text NULL,
        referrer text NULL,
        event_data longtext NULL,
        created_at datetime NOT NULL,
        PRIMARY KEY  (id),
        KEY visitor_id (visitor_id),
        KEY session_id (session_id),
        KEY event_type (event_type),
        KEY created_at (created_at)
    ) {$charset};";
    dbDelta($sql);
}
add_action('after_switch_theme', 'vtd_install_table');
add_action('init', function () {
    if (!get_option('vtd_db_version')) {
        vtd_install_table();
        update_option('vtd_db_version', '1.0');
    }
});

add_action('init', function () {
    register_post_type('vtd_lead', array(
        'labels' => array('name' => 'Demo Leads', 'singular_name' => 'Demo Lead'),
        'public' => false, 'show_ui' => true, 'show_in_menu' => true,
        'supports' => array('title','editor'), 'capability_type' => 'post',
    ));
});

add_action('wp_enqueue_scripts', function () {
    if (!is_page_template(basename(__FILE__))) { return; }
    wp_enqueue_script('jquery');
});

function vtd_json_response($success, $data = array(), $status = 200) {
    wp_send_json(array_merge(array('success' => $success), $data), $status);
}

/** Verify the nonce; on failure return JSON (not "-1") so the frontend can refresh the nonce and retry. */
function vtd_verify_nonce() {
    $nonce = isset($_POST['nonce']) ? sanitize_text_field(wp_unslash($_POST['nonce'])) : '';
    if (!$nonce || !wp_verify_nonce($nonce, 'vtd_nonce')) {
        vtd_log('Nonce verification failed (page cached too long, or cookies blocked).', array('action' => $_POST['action'] ?? ''));
        vtd_json_response(false, array('code' => 'bad_nonce', 'message' => 'Your session expired. Please try again.'), 403);
    }
}

/** Public endpoint that issues a fresh nonce (used when a cached page carries an expired one). */
add_action('wp_ajax_vtd_nonce', 'vtd_nonce_ajax');
add_action('wp_ajax_nopriv_vtd_nonce', 'vtd_nonce_ajax');
function vtd_nonce_ajax() {
    nocache_headers();
    vtd_json_response(true, array('nonce' => wp_create_nonce('vtd_nonce')));
}

function vtd_save_event($visitor_id, $session_id, $event_type, $page_url = '', $referrer = '', $event_data = array()) {
    global $wpdb;
    $table = $wpdb->prefix . 'visitor_demo_events';
    $result = $wpdb->insert($table, array(
        'visitor_id' => substr(sanitize_text_field($visitor_id), 0, 64),
        'session_id' => substr(sanitize_text_field($session_id), 0, 64),
        'event_type' => substr(sanitize_text_field($event_type), 0, 32),
        'page_url' => esc_url_raw($page_url),
        'referrer' => esc_url_raw($referrer),
        'event_data' => wp_json_encode($event_data),
        'created_at' => current_time('mysql', true),
    ), array('%s','%s','%s','%s','%s','%s','%s'));
    if ($result === false) {
        vtd_log('Event insert failed', array('type' => $event_type, 'db_error' => $wpdb->last_error));
    }
    return $result;
}

add_action('wp_ajax_vtd_track', 'vtd_track_ajax');
add_action('wp_ajax_nopriv_vtd_track', 'vtd_track_ajax');
function vtd_track_ajax() {
    @ini_set('display_errors', '0');
    vtd_verify_nonce();
    $visitor_id = isset($_POST['visitor_id']) ? sanitize_text_field(wp_unslash($_POST['visitor_id'])) : '';
    $session_id = isset($_POST['session_id']) ? sanitize_text_field(wp_unslash($_POST['session_id'])) : '';
    if (!preg_match('/^[a-f0-9-]{20,64}$/i', $visitor_id) || !preg_match('/^[a-f0-9-]{20,64}$/i', $session_id)) {
        vtd_json_response(false, array('message' => 'Invalid visitor/session identifier.'), 400);
    }
    $page = isset($_POST['page_url']) ? esc_url_raw(wp_unslash($_POST['page_url'])) : '';
    $ref = isset($_POST['referrer']) ? esc_url_raw(wp_unslash($_POST['referrer'])) : '';
    $event = isset($_POST['event_type']) ? sanitize_key(wp_unslash($_POST['event_type'])) : 'page_view';
    if (!in_array($event, array('page_view','return_visit'), true)) { $event = 'page_view'; }

    vtd_save_event($visitor_id, $session_id, $event, $page, $ref, array(
        'user_agent' => substr(sanitize_text_field(wp_unslash($_SERVER['HTTP_USER_AGENT'] ?? '')), 0, 500),
        'utm_source' => sanitize_text_field(wp_unslash($_POST['utm_source'] ?? '')),
        'utm_medium' => sanitize_text_field(wp_unslash($_POST['utm_medium'] ?? '')),
        'utm_campaign' => sanitize_text_field(wp_unslash($_POST['utm_campaign'] ?? '')),
    ));
    vtd_json_response(true);
}

/* ------------------------------------------------------------------ Zoho OAuth + API */

/** Refresh Zoho OAuth access token (cached) and return it, or WP_Error. */
function vtd_zoho_access_token($force_refresh = false) {
    if (!defined('VTD_ZOHO_CLIENT_ID') || !defined('VTD_ZOHO_CLIENT_SECRET') || !defined('VTD_ZOHO_REFRESH_TOKEN')) {
        return new WP_Error('zoho_not_configured', 'Zoho Bigin credentials are not configured in wp-config.php.');
    }
    if ($force_refresh) { delete_transient('vtd_zoho_access_token'); }
    $cached = get_transient('vtd_zoho_access_token');
    if ($cached) { return $cached; }

    $accounts_url = defined('VTD_ZOHO_ACCOUNTS_URL') ? VTD_ZOHO_ACCOUNTS_URL : 'https://accounts.zoho.in';
    $response = wp_remote_post(trailingslashit($accounts_url) . 'oauth/v2/token', array(
        'timeout' => 15,
        'body' => array(
            'refresh_token' => VTD_ZOHO_REFRESH_TOKEN,
            'client_id' => VTD_ZOHO_CLIENT_ID,
            'client_secret' => VTD_ZOHO_CLIENT_SECRET,
            'grant_type' => 'refresh_token',
        ),
    ));
    if (is_wp_error($response)) {
        vtd_log('Zoho token request failed (network)', array('error' => $response->get_error_message()));
        return new WP_Error('zoho_token_network', 'Zoho token request failed: ' . $response->get_error_message());
    }
    $http = (int) wp_remote_retrieve_response_code($response);
    $body = json_decode(wp_remote_retrieve_body($response), true);
    if (empty($body['access_token'])) {
        $reason = (is_array($body) && !empty($body['error'])) ? $body['error'] : 'HTTP ' . $http;
        vtd_log('Zoho token refresh failed', array('http' => $http, 'zoho_error' => $reason));
        return new WP_Error('zoho_token_failed', 'Zoho token refresh failed: ' . $reason);
    }
    set_transient('vtd_zoho_access_token', sanitize_text_field($body['access_token']), 50 * MINUTE_IN_SECONDS);
    return $body['access_token'];
}

/** Authenticated Bigin API call. Retries once with a fresh token on 401. Returns array(code, body) or WP_Error. */
function vtd_zoho_request($method, $path, $payload = null, $allow_retry = true) {
    $token = vtd_zoho_access_token(!$allow_retry);
    if (is_wp_error($token)) { return $token; }

    $api_base = defined('VTD_ZOHO_API_URL') ? VTD_ZOHO_API_URL : 'https://www.zohoapis.in';
    $args = array(
        'method' => $method,
        'timeout' => 15,
        'headers' => array(
            'Authorization' => 'Zoho-oauthtoken ' . $token,
            'Content-Type' => 'application/json',
        ),
    );
    if ($payload !== null) { $args['body'] = wp_json_encode($payload); }

    $response = wp_remote_request(trailingslashit($api_base) . ltrim($path, '/'), $args);
    if (is_wp_error($response)) {
        vtd_log('Bigin API request failed (network)', array('path' => $path, 'error' => $response->get_error_message()));
        return new WP_Error('bigin_network', 'Bigin request failed: ' . $response->get_error_message());
    }
    $code = (int) wp_remote_retrieve_response_code($response);
    $body = json_decode(wp_remote_retrieve_body($response), true);
    if ($code === 401 && $allow_retry) {
        return vtd_zoho_request($method, $path, $payload, false);
    }
    return array('code' => $code, 'body' => is_array($body) ? $body : array());
}

function vtd_zoho_error_text($res) {
    $b = $res['body'];
    $code = $b['code'] ?? ($b['data'][0]['code'] ?? '');
    $msg = $b['message'] ?? ($b['data'][0]['message'] ?? '');
    return trim('HTTP ' . $res['code'] . ' ' . $code . ' ' . $msg);
}

/** Find a Bigin Contact by email; create it if missing. Returns array(id, existing) or WP_Error. */
function vtd_bigin_find_or_create_contact($lead) {
    $search = vtd_zoho_request('GET', 'bigin/v2/Contacts/search?email=' . rawurlencode($lead['email']));
    if (is_wp_error($search)) { return $search; }

    if ($search['code'] === 200 && !empty($search['body']['data'][0]['id'])) {
        return array('id' => sanitize_text_field($search['body']['data'][0]['id']), 'existing' => true);
    }
    // 204 = no match. Anything else is a real failure; do not create blindly (avoids duplicates), retry later.
    if ($search['code'] !== 200 && $search['code'] !== 204) {
        $msg = 'Bigin Contact search failed: ' . vtd_zoho_error_text($search);
        vtd_log($msg);
        return new WP_Error('bigin_search_failed', $msg);
    }

    $name_parts = preg_split('/\s+/', trim($lead['name']), 2);
    $first_name = $name_parts[0] ?? '';
    $last_name = $name_parts[1] ?? '';
    if ($last_name === '') { $last_name = $first_name; $first_name = ''; }

    $description = "Created from website Book a Demo form.\nVisitor ID: {$lead['visitor_id']}";
    if (!empty($lead['company'])) { $description = "Company: {$lead['company']}\n" . $description; }

    // Company is kept in Description: Bigin's Account_Name is a lookup that needs a Company record ID, not free text.
    $record = array(
        'Last_Name' => $last_name,
        'First_Name' => $first_name,
        'Email' => $lead['email'],
        'Mobile' => $lead['phone'],
        'Phone' => $lead['phone'],
        'Description' => $description,
    );
    $record = apply_filters('vtd_bigin_contact_record', $record, $lead);

    $res = vtd_zoho_request('POST', 'bigin/v2/Contacts', array('data' => array($record)));
    if (is_wp_error($res)) { return $res; }

    $d = $res['body']['data'][0] ?? array();
    if (($d['code'] ?? '') === 'SUCCESS' && !empty($d['details']['id'])) {
        return array('id' => sanitize_text_field($d['details']['id']), 'existing' => false);
    }
    // A concurrent request may have created it between our search and create.
    if (($d['code'] ?? '') === 'DUPLICATE_DATA') {
        $dup_id = $d['details']['duplicate_record']['id'] ?? ($d['details']['id'] ?? '');
        if ($dup_id) { return array('id' => sanitize_text_field($dup_id), 'existing' => true); }
    }
    $msg = 'Bigin Contact creation failed: ' . vtd_zoho_error_text($res) . (isset($d['details']['api_name']) ? ' (field: ' . $d['details']['api_name'] . ')' : '');
    vtd_log($msg, array('response' => $res['body']));
    return new WP_Error('bigin_contact_failed', $msg);
}

/** Attach the enquiry + browsing history to a Contact as a Note. Returns true or WP_Error. */
function vtd_bigin_add_note($contact_id, $lead, $summary) {
    $content = "Website demo request\n\n"
        . "Name: {$lead['name']}\nEmail: {$lead['email']}\nPhone: {$lead['phone']}\n"
        . "Company: {$lead['company']}\nInterested in: {$lead['interest']}\nMessage: {$lead['message']}\n"
        . "Page: {$lead['page_url']}\nVisitor ID: {$lead['visitor_id']}\n\nVisit history:\n{$summary}";
    $res = vtd_zoho_request('POST', 'bigin/v2/Contacts/' . rawurlencode($contact_id) . '/Notes', array('data' => array(array(
        'Note_Title' => 'Website demo request - ' . current_time('Y-m-d H:i'),
        'Note_Content' => mb_substr($content, 0, 30000),
    ))));
    if (is_wp_error($res)) { return $res; }
    $d = $res['body']['data'][0] ?? array();
    if (($d['code'] ?? '') === 'SUCCESS') { return true; }
    $msg = 'Bigin Note creation failed: ' . vtd_zoho_error_text($res);
    vtd_log($msg, array('response' => $res['body']));
    return new WP_Error('bigin_note_failed', $msg);
}

/* ------------------------------------------------------------------ Local lead storage + CRM sync/retry */

function vtd_visit_summary($visitor_id) {
    global $wpdb;
    $table = $wpdb->prefix . 'visitor_demo_events';
    $events = $wpdb->get_results($wpdb->prepare(
        "SELECT event_type, page_url, created_at FROM {$table} WHERE visitor_id = %s ORDER BY id DESC LIMIT 100",
        $visitor_id
    ), ARRAY_A);
    if ($events === null) { vtd_log('Visit summary query failed', array('db_error' => $wpdb->last_error)); }
    $lines = array();
    foreach (array_reverse($events ?: array()) as $event) {
        $lines[] = $event['created_at'] . ' | ' . $event['event_type'] . ' | ' . $event['page_url'];
    }
    return $lines ? implode("\n", $lines) : 'No stored page-view history found.';
}

/** Save the lead as a private vtd_lead post with all fields in meta (so a CRM retry can rebuild it). Returns ID or 0. */
function vtd_store_lead($lead, $summary) {
    $id = wp_insert_post(wp_slash(array(
        'post_type' => 'vtd_lead',
        'post_status' => 'private',
        'post_title' => $lead['name'] . ' - ' . $lead['email'],
        'post_content' => "Phone: {$lead['phone']}\nCompany: {$lead['company']}\nInterest: {$lead['interest']}\nMessage: {$lead['message']}\nVisitor ID: {$lead['visitor_id']}\n\nVisit history:\n{$summary}",
    )), true);
    if (is_wp_error($id) || !$id) {
        vtd_log('Lead post insert failed', array('error' => is_wp_error($id) ? $id->get_error_message() : 'returned 0'));
        return 0;
    }
    foreach ($lead as $key => $value) { update_post_meta($id, '_vtd_' . $key, wp_slash($value)); }
    update_post_meta($id, '_vtd_summary', wp_slash($summary));
    update_post_meta($id, '_vtd_sync_status', 'pending');
    update_post_meta($id, '_vtd_sync_attempts', 0);
    return (int) $id;
}

function vtd_sync_fail($lead_id, $error, $attempts) {
    $delays = array(300, 1800, 7200, 21600, 86400); // 5 min, 30 min, 2 h, 6 h, 24 h
    update_post_meta($lead_id, '_vtd_sync_error', wp_slash(mb_substr($error->get_error_message(), 0, 500)));
    if ($attempts <= count($delays)) {
        update_post_meta($lead_id, '_vtd_sync_status', 'pending');
        if (!wp_next_scheduled('vtd_retry_crm_sync', array($lead_id))) {
            wp_schedule_single_event(time() + $delays[$attempts - 1], 'vtd_retry_crm_sync', array($lead_id));
        }
    } else {
        update_post_meta($lead_id, '_vtd_sync_status', 'failed');
    }
    vtd_log('Bigin sync failed', array('lead_id' => $lead_id, 'attempt' => $attempts, 'error' => $error->get_error_message()));
    return $error;
}

/** Push one stored lead to Bigin. Safe to call repeatedly. Returns true or WP_Error. */
function vtd_sync_lead_to_bigin($lead_id) {
    $lead_id = (int) $lead_id;
    if (!$lead_id || get_post_type($lead_id) !== 'vtd_lead') { return new WP_Error('bad_lead', 'Lead not found.'); }
    if (get_post_meta($lead_id, '_vtd_sync_status', true) === 'synced') { return true; }

    $attempts = (int) get_post_meta($lead_id, '_vtd_sync_attempts', true) + 1;
    update_post_meta($lead_id, '_vtd_sync_attempts', $attempts);

    $lead = array();
    foreach (array('name','email','phone','company','interest','message','visitor_id','page_url') as $key) {
        $lead[$key] = (string) get_post_meta($lead_id, '_vtd_' . $key, true);
    }
    $summary = (string) get_post_meta($lead_id, '_vtd_summary', true);

    $contact_id = get_post_meta($lead_id, '_vtd_bigin_contact_id', true);
    if (!$contact_id) {
        $contact = vtd_bigin_find_or_create_contact($lead);
        if (is_wp_error($contact)) { return vtd_sync_fail($lead_id, $contact, $attempts); }
        $contact_id = $contact['id'];
        update_post_meta($lead_id, '_vtd_bigin_contact_id', $contact_id);
        update_post_meta($lead_id, '_vtd_bigin_existing', $contact['existing'] ? '1' : '0');
    }

    $note = vtd_bigin_add_note($contact_id, $lead, $summary);
    if (is_wp_error($note)) { return vtd_sync_fail($lead_id, $note, $attempts); }

    update_post_meta($lead_id, '_vtd_sync_status', 'synced');
    delete_post_meta($lead_id, '_vtd_sync_error');
    vtd_save_event($lead['visitor_id'], $lead['visitor_id'], 'bigin_contact_linked', $lead['page_url'], '', array('lead_id' => $lead_id, 'bigin_contact_id' => $contact_id));
    return true;
}
add_action('vtd_retry_crm_sync', 'vtd_sync_lead_to_bigin');

/** Admin: show CRM status + "Retry sync" link in the Demo Leads list. */
add_filter('post_row_actions', function ($actions, $post) {
    if ($post->post_type === 'vtd_lead' && current_user_can('edit_post', $post->ID)) {
        $status = get_post_meta($post->ID, '_vtd_sync_status', true) ?: 'unknown';
        $error = get_post_meta($post->ID, '_vtd_sync_error', true);
        $html = 'CRM: <strong>' . esc_html($status) . '</strong>';
        if ($status !== 'synced') {
            $url = wp_nonce_url(admin_url('admin-post.php?action=vtd_retry_sync&lead_id=' . $post->ID), 'vtd_retry_' . $post->ID);
            $html .= ' | <a href="' . esc_url($url) . '">Retry sync</a>';
            if ($error) { $html .= ' <span title="' . esc_attr($error) . '">(' . esc_html(mb_substr($error, 0, 80)) . ')</span>'; }
        }
        $actions['vtd_sync'] = $html;
    }
    return $actions;
}, 10, 2);
add_action('admin_post_vtd_retry_sync', function () {
    $id = absint($_GET['lead_id'] ?? 0);
    if (!$id || !current_user_can('edit_post', $id)) { wp_die('Not allowed.'); }
    check_admin_referer('vtd_retry_' . $id);
    update_post_meta($id, '_vtd_sync_attempts', 0);
    update_post_meta($id, '_vtd_sync_status', 'pending');
    vtd_sync_lead_to_bigin($id);
    wp_safe_redirect(admin_url('edit.php?post_type=vtd_lead'));
    exit;
});

/* ------------------------------------------------------------------ Lead submission endpoint */

add_action('wp_ajax_vtd_submit_lead', 'vtd_submit_lead_ajax');
add_action('wp_ajax_nopriv_vtd_submit_lead', 'vtd_submit_lead_ajax');
function vtd_submit_lead_ajax() {
    @ini_set('display_errors', '0'); // PHP notices must never corrupt the JSON response
    vtd_verify_nonce();
    try {
        $re = '/^[a-f0-9-]{20,64}$/i';
        $lead = array(
            'name' => mb_substr(sanitize_text_field(wp_unslash($_POST['name'] ?? '')), 0, 200),
            'email' => sanitize_email(wp_unslash($_POST['email'] ?? '')),
            'phone' => mb_substr(sanitize_text_field(wp_unslash($_POST['phone'] ?? '')), 0, 50),
            'company' => mb_substr(sanitize_text_field(wp_unslash($_POST['company'] ?? '')), 0, 200),
            'interest' => mb_substr(sanitize_text_field(wp_unslash($_POST['interest'] ?? '')), 0, 200),
            'message' => mb_substr(sanitize_textarea_field(wp_unslash($_POST['message'] ?? '')), 0, 5000),
            'visitor_id' => sanitize_text_field(wp_unslash($_POST['visitor_id'] ?? '')),
            'page_url' => esc_url_raw(wp_unslash($_POST['page_url'] ?? '')),
        );
        $session_id = sanitize_text_field(wp_unslash($_POST['session_id'] ?? ''));

        if (!$lead['name'] || !is_email($lead['email']) || !$lead['phone'] || !preg_match($re, $lead['visitor_id'])) {
            vtd_json_response(false, array('message' => 'Please complete the required fields.'), 400);
        }
        if (!preg_match($re, $session_id)) { $session_id = $lead['visitor_id']; }

        // Double-click / rapid resubmit guard (20 seconds per email).
        $lock_key = 'vtd_lock_' . md5(strtolower($lead['email']));
        if (get_transient($lock_key)) {
            vtd_json_response(true, array('message' => 'Your request has already been received. Our team will be in touch shortly.', 'bigin' => 'duplicate'));
        }
        set_transient($lock_key, 1, 20);

        $summary = vtd_visit_summary($lead['visitor_id']);

        // 1) Save locally FIRST. Nothing below may lose this data.
        $lead_id = vtd_store_lead($lead, $summary);
        if (!$lead_id) {
            // Fallback: keep the full submission in the events table so it is never lost.
            $fallback = vtd_save_event($lead['visitor_id'], $session_id, 'demo_form_fallback', $lead['page_url'], '', array_merge($lead, array('summary' => $summary)));
            if (!$fallback) {
                delete_transient($lock_key);
                vtd_log('Lead could NOT be stored anywhere.', array('email_domain' => substr(strrchr($lead['email'], '@'), 1)));
                vtd_json_response(false, array('message' => 'We could not save your request right now. Please try again in a moment.'), 500);
            }
            vtd_json_response(true, array('message' => 'Thank you! Your demo request has been received. Our team will be in touch shortly.', 'bigin' => 'pending'));
        }

        // Non-personal audit event (the personal data lives on the lead post).
        vtd_save_event($lead['visitor_id'], $session_id, 'demo_form_submitted', $lead['page_url'], wp_get_referer() ?: '', array(
            'lead_id' => $lead_id, 'interest' => $lead['interest'],
        ));

        // 2) CRM sync. Failure is logged and retried automatically; the visitor still sees success.
        $sync = vtd_sync_lead_to_bigin($lead_id);

        vtd_json_response(true, array(
            'message' => 'Thank you! Your demo request has been received. Our team will be in touch shortly.',
            'bigin' => is_wp_error($sync) ? 'pending' : 'synced',
        ));
    } catch (Throwable $e) {
        vtd_log('Fatal error in lead submission', array('error' => $e->getMessage(), 'file' => basename($e->getFile()), 'line' => $e->getLine()));
        vtd_json_response(false, array('message' => 'We could not submit your request right now. Please try again shortly.'), 500);
    }
}

} // end backend block

/* =====================================================================================
 * Stop here when loaded early (functions.php / admin-ajax / cron): no HTML must be output.
 * template_redirect has only fired when WordPress is rendering a front-end template.
 * ===================================================================================== */
if (!did_action('template_redirect')) {
    if (!defined('VTD_BOOTSTRAPPED')) { define('VTD_BOOTSTRAPPED', true); }
    return;
}

/* =====================================================================================
 * FRONT-END PAGE
 * ===================================================================================== */
global $wpdb;
$table = $wpdb->prefix . 'visitor_demo_events';
$ajax_url = admin_url('admin-ajax.php');

if (!defined('VTD_BOOTSTRAPPED')) {
    vtd_log('Template rendered but not loaded from functions.php; admin-ajax.php will return "0" for vtd_* actions. Add the require_once line.');
}

// Keep page caches from freezing the nonce; the JS also refreshes it if it ever expires.
if (!defined('DONOTCACHEPAGE')) { define('DONOTCACHEPAGE', true); }
nocache_headers();

// Render a standalone document instead of the active theme's header/footer.
// wp_head() and wp_footer() are retained so WordPress plugins and scripts can load.
$nonce = wp_create_nonce('vtd_nonce');
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class('vtd-standalone-page'); ?>>
<?php wp_body_open(); ?>
<?php if (!defined('VTD_BOOTSTRAPPED') && current_user_can('manage_options')) : ?>
<!-- VTD: backend not loaded early. Add require_once get_stylesheet_directory() . '/visitor-tracking-demo.php'; to the child theme functions.php -->
<?php endif; ?>

<style>
.vtd-wrap{font-family:Inter,system-ui,-apple-system,Segoe UI,sans-serif;color:#18212f}
.vtd-wrap *{box-sizing:border-box}
.vtd-hero{min-height:620px;display:flex;align-items:center;background:radial-gradient(circle at 80% 25%,#274b64 0,transparent 35%),linear-gradient(120deg,#101827,#172b3b);color:#fff;padding:90px max(6vw,24px);position:relative;overflow:hidden}
.vtd-hero-inner{max-width:1180px;margin:auto;width:100%;display:grid;grid-template-columns:1.1fr .9fr;gap:50px;align-items:center}
.vtd-eyebrow{display:inline-block;color:#cbfc6b;border:1px solid #cbfc6b66;border-radius:30px;padding:8px 14px;font-size:13px;letter-spacing:.04em}
.vtd-hero h1{font-size:clamp(40px,5.5vw,70px);line-height:1.04;letter-spacing:-.045em;color:#fff;margin:22px 0}
.vtd-hero p{font-size:18px;line-height:1.7;color:#c8d2dc;max-width:560px}
.vtd-btn{display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:8px;background:#cbfc6b;color:#14202a;padding:16px 25px;font-weight:750;font-size:16px;text-decoration:none;cursor:pointer;transition:.2s}
.vtd-btn:hover{background:#b9ed53;transform:translateY(-2px);color:#14202a}
.vtd-visual{min-height:340px;border:1px solid #ffffff24;border-radius:24px;background:linear-gradient(145deg,#ffffff18,#ffffff05);padding:25px;display:flex;align-items:center;justify-content:center}
.vtd-dashboard{width:100%;border-radius:15px;background:#f7fafc;padding:22px;color:#172333;box-shadow:0 25px 70px #0005}
.vtd-dash-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;font-weight:700}
.vtd-bars{display:flex;gap:12px;align-items:end;height:120px;border-bottom:1px solid #dce3e9;padding:0 10px 8px}
.vtd-bars i{display:block;flex:1;background:#a9d94d;border-radius:7px 7px 0 0}
.vtd-stat-row{display:flex;gap:12px;margin-top:18px}
.vtd-stat{background:#edf3f6;padding:14px;border-radius:9px;flex:1;font-size:12px;color:#506071}
.vtd-section{padding:85px 24px;max-width:1180px;margin:auto;text-align:center}
.vtd-section h2{font-size:clamp(30px,4vw,44px);margin:0 0 15px;color:#172333}
.vtd-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:38px;text-align:left}
.vtd-card{border:1px solid #e5eaf0;border-radius:16px;padding:26px;background:#fff}
.vtd-card h3{margin:12px 0;color:#172333}.vtd-card p{color:#64748b;line-height:1.7}
.vtd-footer{background:#101827;color:#cbd5e1;text-align:center;padding:35px 20px}
.vtd-modal{position:fixed;inset:0;background:#08111dcc;z-index:999999;display:none;align-items:center;justify-content:center;padding:18px;backdrop-filter:blur(5px)}
.vtd-modal.is-open{display:flex}
.vtd-modal-box{width:min(100%,560px);max-height:92vh;overflow:auto;background:#fff;border-radius:18px;padding:32px;position:relative;box-shadow:0 25px 90px #0005}
.vtd-close{position:absolute;right:18px;top:14px;border:0;background:#f1f5f9;width:36px;height:36px;border-radius:50%;font-size:22px;cursor:pointer}
.vtd-modal h2{font-size:29px;margin:0 40px 8px 0;color:#172333}.vtd-muted{color:#64748b;margin:0 0 22px}
.vtd-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.vtd-field{display:flex;flex-direction:column;gap:7px}.vtd-field.full{grid-column:1/-1}
.vtd-field label{font-size:13px;font-weight:650;color:#334155}
.vtd-field input,.vtd-field select,.vtd-field textarea{width:100%;padding:13px 14px;border:1px solid #dbe2ea;border-radius:8px;background:#fff;color:#172333;font:inherit}
.vtd-field textarea{min-height:90px;resize:vertical}
.vtd-submit{width:100%;margin-top:18px}
.vtd-status{font-size:14px;margin-top:14px}.vtd-status.success{color:#15803d}.vtd-status.error{color:#b91c1c}
.vtd-consent{position:fixed;bottom:16px;left:16px;right:16px;max-width:680px;margin:auto;background:#fff;color:#243244;padding:15px 18px;border-radius:12px;box-shadow:0 8px 40px #0002;z-index:99998;display:none;align-items:center;gap:15px;justify-content:space-between;font-size:13px}
.vtd-consent button{border:0;border-radius:7px;background:#172b3b;color:#fff;padding:10px 14px;cursor:pointer;white-space:nowrap}
@media(max-width:760px){.vtd-hero-inner{grid-template-columns:1fr}.vtd-hero{padding-top:70px;padding-bottom:70px}.vtd-visual{min-height:250px}.vtd-cards{grid-template-columns:1fr}.vtd-form-grid{grid-template-columns:1fr}.vtd-field.full{grid-column:auto}.vtd-consent{align-items:flex-start;flex-direction:column}}
</style>

<main class="vtd-wrap">
<section class="vtd-hero">
  <div class="vtd-hero-inner">
    <div>
      <span class="vtd-eyebrow">SMARTER BUSINESS GROWTH</span>
      <h1>Turn Every Website Visit Into a Better Opportunity.</h1>
      <p>Understand visitor journeys, capture qualified enquiries and build stronger customer relationships with one connected experience.</p>
      <button type="button" class="vtd-btn" id="vtd-open-demo">Book a Demo <span aria-hidden="true">&nbsp;→</span></button>
    </div>
    <div class="vtd-visual" aria-hidden="true">
      <div class="vtd-dashboard">
        <div class="vtd-dash-top"><span>Visitor Insights</span><span style="color:#16a34a;font-size:12px">● Live overview</span></div>
        <div style="font-size:12px;color:#64748b">Website engagement</div>
        <div class="vtd-bars"><i style="height:42%"></i><i style="height:68%"></i><i style="height:53%"></i><i style="height:88%"></i><i style="height:72%"></i><i style="height:100%"></i><i style="height:80%"></i></div>
        <div class="vtd-stat-row"><div class="vtd-stat"><b>Visitors</b><br>Live tracking</div><div class="vtd-stat"><b>Journeys</b><br>Page activity</div><div class="vtd-stat"><b>Leads</b><br>Demo requests</div></div>
      </div>
    </div>
  </div>
</section>

<section class="vtd-section">
  <h2>Make Every Interaction Count</h2>
  <p style="color:#64748b;max-width:680px;margin:auto;line-height:1.7">Bring visitor insights and meaningful conversations together to understand what your audience needs.</p>
  <div class="vtd-cards">
    <article class="vtd-card"><div style="font-size:28px">◎</div><h3>Understand Visitors</h3><p>See page activity and returning visits using a first-party visitor identifier.</p></article>
    <article class="vtd-card"><div style="font-size:28px">↗</div><h3>Capture Enquiries</h3><p>Give interested visitors a simple way to request a product or service demo.</p></article>
    <article class="vtd-card"><div style="font-size:28px">◇</div><h3>Connect Your CRM</h3><p>Associate identified demo requests with a Bigin Contact and their available visit history.</p></article>
  </div>
</section>
<footer class="vtd-footer">Better Insights · Visitor Tracking Demo Website</footer>
</main>

<div class="vtd-modal" id="vtd-modal" role="dialog" aria-modal="true" aria-labelledby="vtd-modal-title">
  <div class="vtd-modal-box">
    <button class="vtd-close" type="button" id="vtd-close-demo" aria-label="Close popup">×</button>
    <h2 id="vtd-modal-title">Book Your Free Demo</h2>
    <p class="vtd-muted">Share a few details and our team will get in touch.</p>
    <form id="vtd-demo-form">
      <div class="vtd-form-grid">
        <div class="vtd-field full"><label for="vtd-name">Full Name *</label><input id="vtd-name" name="name" required autocomplete="name"></div>
        <div class="vtd-field"><label for="vtd-email">Work Email *</label><input id="vtd-email" name="email" type="email" required autocomplete="email"></div>
        <div class="vtd-field"><label for="vtd-phone">Phone Number *</label><input id="vtd-phone" name="phone" type="tel" required autocomplete="tel"></div>
        <div class="vtd-field full"><label for="vtd-company">Company Name</label><input id="vtd-company" name="company" autocomplete="organization"></div>
        <div class="vtd-field full"><label for="vtd-interest">Interested In</label><select id="vtd-interest" name="interest"><option value="">Select a service</option><option>Website Visitor Tracking</option><option>CRM Integration</option><option>Sales Automation</option><option>Other</option></select></div>
        <div class="vtd-field full"><label for="vtd-message">Message</label><textarea id="vtd-message" name="message" placeholder="Tell us what you would like to achieve..."></textarea></div>
      </div>
      <button class="vtd-btn vtd-submit" type="submit" id="vtd-submit">Submit Demo Request</button>
      <div class="vtd-status" id="vtd-status" role="status" aria-live="polite"></div>
      <p style="font-size:11px;color:#64748b;line-height:1.5;margin-top:14px">By submitting, you agree that we may contact you about your request. See our privacy policy for details.</p>
    </form>
  </div>
</div>

<div class="vtd-consent" id="vtd-consent">
  <span>Allow analytics cookies so this demo can remember your browser and measure repeat visits. You can decline and still submit the demo form.</span>
  <span style="display:flex;gap:8px"><button type="button" id="vtd-decline" style="background:#e2e8f0;color:#172333">Decline</button><button type="button" id="vtd-accept">Accept</button></span>
</div>

<script>
(function(){
  const ajaxUrl = <?php echo wp_json_encode($ajax_url); ?>;
  let nonce = <?php echo wp_json_encode($nonce); ?>;
  const modal = document.getElementById('vtd-modal');
  const form = document.getElementById('vtd-demo-form');
  const statusEl = document.getElementById('vtd-status');
  const submitBtn = document.getElementById('vtd-submit');
  const consent = document.getElementById('vtd-consent');
  const visitorKey = 'vtd_visitor_id';
  const sessionKey = 'vtd_session_id';
  const consentKey = 'vtd_analytics_consent';
  function uuid(){ return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&3|8)).toString(16)}); }
  function getCookie(name){const m=document.cookie.match(new RegExp('(?:^|; )'+name.replace(/[.$?*|{}()[\]\\/+^]/g,'\\$&')+'=([^;]*)'));return m?decodeURIComponent(m[1]):'';}
  function setCookie(name,value,days){let s=name+'='+encodeURIComponent(value)+'; path=/; SameSite=Lax';if(days)s+='; max-age='+(days*86400);if(location.protocol==='https:')s+='; Secure';document.cookie=s;}
  let visitorId = getCookie(visitorKey);
  if(!visitorId){visitorId=uuid();setCookie(visitorKey,visitorId,180);}
  let sessionId = sessionStorage.getItem(sessionKey);
  if(!sessionId){sessionId=uuid();sessionStorage.setItem(sessionKey,sessionId);}

  /* Fetch a fresh nonce (used if the page was cached and the embedded nonce expired). */
  async function refreshNonce(){
    const res=await fetch(ajaxUrl,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8'},body:'action=vtd_nonce',credentials:'same-origin'});
    const json=await res.json();
    if(json&&json.nonce){nonce=json.nonce;return true;}
    return false;
  }
  /* POST to admin-ajax. Always resolves with parsed JSON, or throws an Error with a readable message. */
  async function post(action,data,retried){
    const body=new URLSearchParams(Object.assign({action:action,nonce:nonce},data));
    let res;
    try{
      res=await fetch(ajaxUrl,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8'},body:body.toString(),credentials:'same-origin'});
    }catch(netErr){
      console.error('[VTD] Network error', netErr);
      throw new Error('Network problem. Please check your connection and try again.');
    }
    const text=await res.text();
    let json=null;
    try{json=JSON.parse(text);}catch(_){}
    if(json&&typeof json==='object'){
      if(json.code==='bad_nonce'&&!retried){ if(await refreshNonce()) return post(action,data,true); }
      return json;
    }
    console.error('[VTD] Unexpected AJAX response. HTTP '+res.status+'. Body starts with:', text.slice(0,300));
    if(text.trim()==='0'||text.trim()==='-1'){ console.error('[VTD] "0" = action not registered (add the require_once line to functions.php). "-1" = nonce rejected.'); }
    throw new Error('The server could not process your request (HTTP '+res.status+'). Please try again or contact us directly.');
  }
  function track(){
    if(getCookie(consentKey)!=='yes') return;
    const params=new URLSearchParams(location.search);
    post('vtd_track',{
      visitor_id:visitorId,session_id:sessionId,event_type:'page_view',
      page_url:location.href,referrer:document.referrer,
      utm_source:params.get('utm_source')||'',utm_medium:params.get('utm_medium')||'',utm_campaign:params.get('utm_campaign')||''
    }).catch(()=>{});
  }
  if(!getCookie(consentKey)){consent.style.display='flex';}
  document.getElementById('vtd-accept').addEventListener('click',()=>{setCookie(consentKey,'yes',180);consent.style.display='none';track();});
  document.getElementById('vtd-decline').addEventListener('click',()=>{setCookie(consentKey,'no',180);consent.style.display='none';});
  if(getCookie(consentKey)==='yes') track();

  /* SalesIQ identify: uses the existing widget (no second script). If the widget isn't ready yet,
     the details are queued and applied from the widget's ready() callback below. */
  window.vtdSiqIdentify=function(d){
    const v=window.$zoho&&$zoho.salesiq&&$zoho.salesiq.visitor;
    if(!v||typeof v.email!=='function'){window.vtdPendingVisitor=d;return false;}
    try{
      if(d.name)v.name(d.name);
      if(d.email)v.email(d.email);
      if(d.phone)v.contactnumber(d.phone);
      v.info({'Company':d.company||'','Interest':d.interest||'','Lead Source':'Book a Demo form'});
      return true;
    }catch(siqErr){console.warn('[VTD] SalesIQ identify failed',siqErr);return false;}
  };

  function openModal(){modal.classList.add('is-open');document.body.style.overflow='hidden';document.getElementById('vtd-name').focus();}
  function closeModal(){modal.classList.remove('is-open');document.body.style.overflow='';}
  document.getElementById('vtd-open-demo').addEventListener('click',openModal);
  document.getElementById('vtd-close-demo').addEventListener('click',closeModal);
  modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('is-open'))closeModal();});

  form.addEventListener('submit',async function(e){
    e.preventDefault();statusEl.textContent='Submitting...';statusEl.className='vtd-status';submitBtn.disabled=true;
    const data=Object.fromEntries(new FormData(form).entries());
    Object.assign(data,{visitor_id:visitorId,session_id:sessionId,page_url:location.href});
    try{
      const result=await post('vtd_submit_lead',data);
      if(!result.success) throw new Error(result.message||'Unable to submit your request.');
      window.vtdSiqIdentify({name:data.name,email:data.email,phone:data.phone,company:data.company,interest:data.interest});
      statusEl.textContent=result.message;
      statusEl.className='vtd-status success';
      form.reset();
    }catch(err){statusEl.textContent=err.message||'Something went wrong. Please try again.';statusEl.className='vtd-status error';}
    finally{submitBtn.disabled=false;}
  });
})();
</script>
<script>window.$zoho=window.$zoho || {};$zoho.salesiq=$zoho.salesiq||{ready:function(){$zoho.salesiq.floatbutton.visible("hide");if(window.vtdPendingVisitor&&window.vtdSiqIdentify){var p=window.vtdPendingVisitor;window.vtdPendingVisitor=null;window.vtdSiqIdentify(p);}}}</script><script id="zsiqscript" src="https://salesiq.zohopublic.in/widget?wc=siq2e187df97ac2fe598f31859f2c2f2d893ab2657ff773bf2bd9f8b61306f68d9f" defer></script>

</body>
</html>