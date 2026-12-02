"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { ServiceItem } from "@/lib/data/services";
import { WPPost } from "@/types/wordpress";
import { ServicesWork } from "@/components/services/ServicesWork";
import { ServicesFaq } from "@/components/services/ServicesFaq";
import { ServicesCTA } from "@/components/services/ServicesCTA";
import { CultureBlogSlider } from "@/components/culture/CultureBlogSlider";
import { BlobCornerCutout } from "@/components/services/BlobCornerCutout";
import { ServiceOverviewSection } from "@/components/services/ServiceOverviewSection";
import { ServiceShowcaseSection } from "@/components/services/ServiceShowcaseSection";
import { ServiceMarqueeCTA } from "@/components/services/ServiceMarqueeCTA";
import { ServiceApproachShowcaseSection } from "@/components/services/ServiceApproachShowcaseSection";
import { ServiceProcessShowcaseSection } from "@/components/services/ServiceProcessShowcaseSection";
import { ServiceTechShowcase } from "@/components/services/ServiceTechShowcase";
import { ServiceCapabilitiesVideoSection } from "@/components/services/ServiceCapabilitiesVideoSection";
// Temporarily hidden on Single Service pages; preserved for future restoration
// import { ServiceVideoTestimonialsSection } from "@/components/services/ServiceVideoTestimonialsSection";
import { ServiceClientLogoMarquee } from "@/components/services/ServiceClientLogoMarquee";
import { ServiceTextTestimonialsSlider } from "@/components/services/ServiceTextTestimonialsSlider";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";
import { BlobButton } from "@/components/ui/BlobButton";

interface SingleServiceTemplateProps {
  service: ServiceItem;
  posts?: WPPost[];
}

export function SingleServiceTemplate({ service, posts }: SingleServiceTemplateProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>(".mbs-reveal, .mbs-image-reveal")
    );

    if (typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));

    // Ensure above-the-fold hero elements are immediately visible
    const timer = window.setTimeout(() => {
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.1) {
          el.classList.add("is-visible");
        }
      });
    }, 80);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [service.slug]);

  return (
    <article
      ref={rootRef}
      className="min-h-screen bg-[#0D0D0F] text-white [font-family:'Host_Grotesk',sans-serif]"
    >
      {/* ===================================================================
          SECTION 1: EDITORIAL TWO-COLUMN HERO + LARGE MEDIA WITH BLOB NOTCH
          =================================================================== */}
      <section className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 bg-[#0D0D0F] text-white overflow-hidden select-none">
        {/* Subtle Ambient Glow */}
        <div
          className="absolute -top-32 left-1/3 -translate-x-1/2 w-[700px] h-[450px] bg-[#CBFC6B]/[0.05] blur-[140px] rounded-full pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
            <ol className="flex items-center gap-2 text-xs font-medium text-neutral-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3 h-3" />
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3 h-3" />
              </li>
              <li className="text-white font-semibold" aria-current="page">
                {service.title}
              </li>
            </ol>
          </nav>

          {/* Two-Column Editorial Introduction (MadeByShape Blueprint) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-10 sm:mb-14">
            {/* Left Column: Category Label + Large Lightweight Heading */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 mb-4 sm:mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#CBFC6B]" />
                <span className="text-xs sm:text-sm font-light tracking-wide text-neutral-300">
                  {service.eyebrow} &bull; {service.categoryTag}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4.15rem] font-light tracking-[-0.03em] text-white leading-[1.03] lg:pr-8 [font-family:'Host_Grotesk',sans-serif]">
                {service.heroHeadline}
              </h1>
            </div>

            {/* Right Column: Muted Grey Service Description */}
            <div className="lg:col-span-5 lg:pt-10">
              <p className="text-sm sm:text-base lg:text-[17px] text-neutral-400 font-light leading-[1.7] max-w-xl">
                {service.heroDescription}
              </p>
            </div>
          </div>

          {/* Large Horizontal Hero Media with Top-Left Organic Blob CTA Notch */}
          <div className="relative w-full h-[46vh] sm:h-[60vh] lg:h-[66vh] min-h-[340px] max-h-[680px] mbs-blob-frame mbs-image-reveal is-visible bg-[#0D0D0F]">
            {/* Top-Left Organic Notch holding Compact Dark Pill CTA */}
            <BlobCornerCutout
              position="top-left"
              bgColorClass="text-[#0D0D0F]"
              surfaceClass="bg-[#0D0D0F]"
              className="!pt-3 !pl-3 !pb-4 !pr-5 sm:!pt-4 sm:!pl-4 sm:!pb-5 sm:!pr-6 lg:!pt-5 lg:!pl-5 lg:!pb-6 lg:!pr-8"
            >
              <BlobButton
                onClick={() => openMarketingPlanModal()}
                variant="dark"
                size="sm"
                icon="arrow-up-right"
              >
                Discuss Your Project
              </BlobButton>
            </BlobCornerCutout>

            {/* Hero Video or Poster */}
            {service.heroVideo ? (
              <video
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                poster={service.heroPoster}
              >
                <source src={service.heroVideo} type="video/mp4" />
              </video>
            ) : (
              <Image
                src={service.heroPoster}
                alt={service.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />
          </div>

          {/* Trust Indicators Strip */}
          <div className="flex flex-wrap items-center gap-6 pt-8 text-xs text-neutral-400 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#CBFC6B]" />
              Verified Case Studies
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#CBFC6B]" />
              Full Code &amp; Data Ownership
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#CBFC6B]" />
              Direct Lead Partner Strategy
            </span>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 2: EDITORIAL INTRO, CAPABILITIES LIST & RECOGNITION ROW
          =================================================================== */}
      <ServiceOverviewSection service={service} />

      {/* ===================================================================
          SECTION 3: FEATURED IMAGE WITH ORGANIC CUTOUT & OUTCOMES CHECKLIST
          =================================================================== */}
      <ServiceShowcaseSection service={service} />

      {/* ===================================================================
          SECTION 4: TWO-ROW OPPOSITE-DIRECTION INFINITE MARQUEE CTA
          =================================================================== */}
      <ServiceMarqueeCTA />

      {/* ===================================================================
          SECTION 5: APPROACH EDITORIAL COPY + RIGHT IMAGE WITH BLOB CUTOUT
          =================================================================== */}
      <ServiceApproachShowcaseSection service={service} />

      {/* ===================================================================
          SECTION 6: LEFT IMAGE WITH BLOB CUTOUT + PROCESS EDITORIAL COPY
          =================================================================== */}
      <ServiceProcessShowcaseSection service={service} />

      {/* ===================================================================
          SECTION 7: INFINITE TECHNOLOGY SHOWCASE MARQUEE
          =================================================================== */}
      <ServiceTechShowcase service={service} />

      {/* ===================================================================
          SECTION 8: SERVICES GRID & VIDEO TESTIMONIAL BANNER
          =================================================================== */}
      <ServiceCapabilitiesVideoSection service={service} />

      {/* ===================================================================
          SECTION 9: CLIENT VIDEO TESTIMONIALS GALLERY (4-COLUMN PORTRAIT)
          Temporarily hidden on Single Service pages; component & data preserved.
          =================================================================== */}
      {/* <ServiceVideoTestimonialsSection /> */}

      {/* ===================================================================
          SECTION 10: CLIENT LOGO SHOWCASE & FLOATING MARQUEE
          =================================================================== */}
      <ServiceClientLogoMarquee />

      {/* ===================================================================
          SECTION 11: CLIENT TEXT TESTIMONIALS SLIDER
          =================================================================== */}
      <ServiceTextTestimonialsSlider />

      {/* ===================================================================
          SECTION 7: RELEVANT WORK (Verified Case Studies with Blob Cutouts)
          =================================================================== */}
      <div id="relevant-work" className="scroll-mt-20">
        <ServicesWork
          projectSlugs={service.projectSlugs}
          title={`Verified ${service.shortTitle} Case Studies.`}
          subtitle={`Explore documented client outcomes where our ${service.title.toLowerCase()} capabilities solved critical operational and growth challenges.`}
          theme="dark"
        />
      </div>

      {/* ===================================================================
          SECTION 8: SERVICE-SPECIFIC FAQS (2-Column Sticky Accordion)
          =================================================================== */}
      <ServicesFaq
        faqs={service.faqs}
        title={`${service.title} FAQs.`}
        subtitle={`Everything you need to know about our approach, technical deliverables, and partnership for ${service.title.toLowerCase()}.`}
        theme="dark"
      />

      {/* ===================================================================
          CULTURE BLOG SLIDER (REUSED COMPONENT)
          =================================================================== */}
      <CultureBlogSlider initialPosts={posts} className="border-t border-white/10" />

      {/* ===================================================================
          SECTION 9: FINAL CONVERSION CTA
          =================================================================== */}
      <ServicesCTA
        headline={`Ready to scale with ${service.title.toLowerCase()}?`}
        supportingText="Discuss your objectives directly with our strategy and engineering leads. We will audit your requirements and map out the ideal delivery roadmap for your team."
        ctaLabel="Get a Free Consultation"
        serviceName={service.contactServiceValue}
        theme="dark"
      />
    </article>
  );
}
