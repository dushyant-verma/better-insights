"use client";

import React, { useState } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { ServiceFaq } from "@/lib/data/services";
import { BlobButton } from "@/components/ui/BlobButton";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";

interface ServicesFaqProps {
  faqs?: ServiceFaq[];
  title?: string;
  subtitle?: string;
  theme?: "light" | "dark";
}

const DEFAULT_LANDING_FAQS: ServiceFaq[] = [
  {
    question: "How does Better Insights determine which services our business needs?",
    answer:
      "We begin every relationship with an exploratory discovery phase where we audit your existing digital infrastructure, analyze user drop-off points, and evaluate technical debt. We recommend only the services that directly solve your commercial bottlenecks and deliver measurable ROI.",
  },
  {
    question: "Can we engage Better Insights for a single service or do we need a full package?",
    answer:
      "Our services are completely modular. Many clients begin with a targeted high-priority initiative—such as a headless Next.js website re-architecture, a HubSpot/WhatsApp CRM integration, or an AI counseling bot—and later expand into performance marketing or broader digital transformation.",
  },
  {
    question: "How do your services work together to accelerate growth?",
    answer:
      "Our offerings are engineered to build upon one another. For example, a sub-second headless website improves paid ad conversion rates and organic search rankings, while CRM integrations ensure every captured lead is instantly routed to sales, and AI automation handles repetitive qualification.",
  },
  {
    question: "What is your typical project delivery timeline?",
    answer:
      "Targeted integrations and conversion landing funnels typically launch in 2 to 4 weeks. Full headless website re-platforms, enterprise AI agents, and comprehensive digital transformation roadmaps typically span 6 to 12 weeks, delivered in iterative, transparent two-week sprints.",
  },
  {
    question: "How do you coordinate with our existing internal teams or technology vendors?",
    answer:
      "We operate as an agile extension of your internal team. We integrate seamlessly into your preferred communication channels (Slack, Teams, Jira) and coordinate directly with internal IT, compliance leads, and marketing managers without disrupting day-to-day operations.",
  },
  {
    question: "How do we get started with a consultation?",
    answer:
      "You can submit an inquiry through our Contact page or select a specific service to discuss your requirements. We schedule an initial 30-minute discovery consultation with our technical and strategy leads to review your architecture and outline preliminary recommendations.",
  },
];

export function ServicesFaq({
  faqs = DEFAULT_LANDING_FAQS,
  title = "Frequently Asked Questions.",
  subtitle = "Clear answers about how we partner with clients, engineer digital architectures, and deliver measurable outcomes.",
  theme = "light",
}: ServicesFaqProps) {
  const isDark = theme === "dark";
  const [openIndex, setOpenIndex] = useState<number | null>(isDark ? null : 0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (isDark) {
    return (
      <section
        className="py-20 sm:py-28 bg-[#0D0D0F] text-white border-t border-white/10 select-none [font-family:'Host_Grotesk',sans-serif]"
        aria-label="Frequently asked questions"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Large Heading & Compact Lime CTA */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 mbs-reveal">
              <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-light tracking-[-0.03em] text-white leading-[1.06] mb-7 [font-family:'Host_Grotesk',sans-serif]">
                {title}
              </h2>

              <BlobButton
                onClick={() => openMarketingPlanModal()}
                size="sm"
                icon="arrow-up-right"
              >
                Get in touch
              </BlobButton>
            </div>

            {/* Right Column: Vertically Stacked Dark Charcoal FAQ Cards */}
            <div className="lg:col-span-7 space-y-3 mbs-reveal">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                const headingId = `faq-heading-${index}`;
                const panelId = `faq-panel-${index}`;

                return (
                  <div
                    key={index}
                    data-open={isOpen}
                    className="service-faq-item rounded-xl sm:rounded-2xl bg-[#16171B] border border-white/[0.06] overflow-hidden transition-colors"
                  >
                    <button
                      id={headingId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(index)}
                      className="w-full py-4 sm:py-5 px-5 sm:px-6 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] focus-visible:outline-2 focus-visible:outline-[#CBFC6B] focus-visible:outline-offset-2 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-light text-white leading-snug">
                        {faq.question}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full bg-white/[0.07] text-neutral-300 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-90" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={headingId}
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`py-24 sm:py-32 select-none ${
        isDark
          ? "bg-[#0D0D0F] text-white border-t border-white/10"
          : "bg-[#FAF5F0] border-b border-black/10"
      }`}
    >
      <div className={`${isDark ? "max-w-7xl" : "max-w-5xl"} mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className={isDark ? "grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start" : ""}>
          {/* Header */}
          <div className={isDark ? "lg:col-span-5 lg:sticky lg:top-28" : "text-center max-w-3xl mx-auto mb-16 sm:mb-20"}>
            <div className="inline-flex items-center gap-2 mb-3">
              <span
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border ${
                  isDark
                    ? "bg-white/5 border-white/10 text-white"
                    : "bg-white border-black/10 text-[#1B1411]"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#CBFC6B]" />
                Clarity &amp; transparency
              </span>
            </div>
            <h2
              className={`text-3xl sm:text-5xl font-semibold sm:font-bold tracking-[-0.03em] leading-tight [font-family:'Host_Grotesk',sans-serif] ${
                isDark ? "text-white" : "text-[#1B1411]"
              }`}
            >
              {title}
            </h2>
            <p
              className={`mt-4 text-base sm:text-lg font-normal leading-relaxed ${
                isDark ? "text-neutral-300" : "text-[#1B1411]/70"
              }`}
            >
              {subtitle}
            </p>
          </div>

          {/* Accordion Stack */}
          <div className={`${isDark ? "lg:col-span-7" : ""} space-y-4`}>
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const headingId = `faq-heading-${index}`;
              const panelId = `faq-panel-${index}`;

              return (
                <div
                  key={index}
                  data-open={isOpen}
                  className={`service-faq-item rounded-2xl border overflow-hidden shadow-2xs transition-colors ${
                    isDark
                      ? "bg-[#141518] border-white/10"
                      : "bg-white border-black/10"
                  }`}
                >
                  <button
                    id={headingId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(index)}
                    className={`w-full py-6 px-6 sm:px-8 text-left flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-[#CBFC6B] focus-visible:outline-offset-2 transition-colors ${
                      isDark ? "hover:bg-white/[0.03]" : "hover:bg-black/[0.02]"
                    }`}
                  >
                    <span
                      className={`text-base sm:text-lg font-semibold leading-snug [font-family:'Host_Grotesk',sans-serif] ${
                        isDark ? "text-white" : "text-[#1B1411]"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? "rotate-180 bg-[#CBFC6B] text-[#1B1411] border-[#CBFC6B]"
                          : isDark
                          ? "bg-white/5 text-neutral-300 border-white/10"
                          : "bg-[#FAF5F0] text-[#1B1411]/70 border-black/10"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headingId}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`px-6 sm:px-8 pb-6 pt-1 text-sm sm:text-base leading-relaxed font-normal ${
                          isDark ? "text-neutral-300" : "text-[#1B1411]/75"
                        }`}
                      >
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
