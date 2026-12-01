"use client";

import React from "react";
import { Check } from "lucide-react";
import { ServiceItem } from "@/lib/data/services";
import { BlobButton } from "@/components/ui/BlobButton";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";

interface ServiceOverviewSectionProps {
  service: ServiceItem;
}

const BI_RECOGNITION_STATS = [
  {
    value: "100%",
    sub1: "Verified",
    sub2: "Outcomes",
    brand: "Client Satisfaction",
  },
  {
    value: "36+",
    sub1: "Partner",
    sub2: "Organizations",
    brand: "Brands Served",
  },
  {
    value: "50+",
    sub1: "Production",
    sub2: "Deployments",
    brand: "Solutions Delivered",
  },
  {
    value: "8+",
    sub1: "Years of",
    sub2: "Engineering",
    brand: "Industry Delivery",
  },
  {
    value: "4",
    sub1: "Integrated",
    sub2: "Practices",
    brand: "Core Disciplines",
  },
];

function LaurelWreath({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 28 56"
      className={`w-6 h-12 sm:w-7 sm:h-14 text-white/85 fill-current shrink-0 ${
        flip ? "-scale-x-100" : ""
      }`}
      aria-hidden="true"
    >
      <path d="M22.5 50.5c-4.2-2.6-7.6-6.2-10-10.5C10 35.6 8.8 30.8 8.8 25.8c0-5.4 1.4-10.7 4-15.4 1.3-2.3 2.9-4.5 4.7-6.4.4-.4.1-1.1-.5-1-3 .6-5.9 2.4-8.1 5-2.5 3-4.2 6.7-5 10.6-.9 4.5-.7 9.2.6 13.7 1.3 4.5 3.6 8.6 6.8 12 3.1 3.3 7 5.7 11.2 7.1.6.2 1-.6.5-.9z" />
      <ellipse cx="7.5" cy="14" rx="2.4" ry="4.4" transform="rotate(-28 7.5 14)" />
      <ellipse cx="5.2" cy="22" rx="2.4" ry="4.5" transform="rotate(-14 5.2 22)" />
      <ellipse cx="5.2" cy="30.5" rx="2.4" ry="4.5" transform="rotate(8 5.2 30.5)" />
      <ellipse cx="7.8" cy="38.5" rx="2.4" ry="4.4" transform="rotate(26 7.8 38.5)" />
      <ellipse cx="13" cy="45.2" rx="2.3" ry="4.1" transform="rotate(44 13 45.2)" />
    </svg>
  );
}

export function ServiceOverviewSection({ service }: ServiceOverviewSectionProps) {
  return (
    <section
      className="py-20 sm:py-28 lg:py-32 bg-[#0E0F10] text-white border-t border-white/10 select-none"
      aria-label={`${service.title} overview and capabilities`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start mbs-reveal">
          {/* Left / Center: Category Label + Large Lightweight Headline + Lime CTA */}
          <div className="lg:col-span-8 xl:col-span-9 relative">
            {/* Small Category Label positioned on the left of line 1 on desktop */}
            <div className="inline-flex items-center gap-2 mb-4 lg:mb-0 lg:absolute lg:left-0 lg:top-2.5 text-xs sm:text-sm font-light text-neutral-300">
              <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
              <span>{service.title}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[3.1rem] xl:text-[3.65rem] font-light tracking-[-0.03em] text-white leading-[1.08] lg:indent-40 xl:indent-44 [font-family:'Host_Grotesk',sans-serif]">
              {service.overview.subheadline}
            </h2>

            <div className="mt-8 sm:mt-10">
              <BlobButton
                onClick={() => openMarketingPlanModal()}
                size="sm"
                icon="arrow-up-right"
              >
                Get a Free Consultation
              </BlobButton>
            </div>
          </div>

          {/* Right Column: Website Capabilities List */}
          <div className="lg:col-span-4 xl:col-span-3 lg:pl-4">
            <h3 className="text-xs font-light text-neutral-400 tracking-wide mb-4 [font-family:'Host_Grotesk',sans-serif]">
              Our {service.shortTitle} Capabilities
            </h3>

            <ul className="space-y-3">
              {service.capabilities.map((cap) => (
                <li key={cap.number} className="flex items-center gap-3">
                  <span
                    className="w-5 h-5 rounded-full bg-[#CBFC6B] text-[#111113] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-3 h-3 stroke-[2.75]" />
                  </span>
                  <span className="text-xs sm:text-sm text-neutral-200 font-light leading-snug">
                    {cap.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom 5-Item Recognition / Statistics Row */}
        <div className="mt-20 sm:mt-24 pt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 items-center justify-items-center mbs-reveal">
          {BI_RECOGNITION_STATS.map((stat, idx) => (
            <div
              key={stat.brand}
              className={`flex flex-col items-center text-center ${
                idx === BI_RECOGNITION_STATS.length - 1
                  ? "col-span-2 sm:col-span-1"
                  : ""
              }`}
            >
              <div className="flex items-center justify-center gap-1.5">
                <LaurelWreath />
                <div className="flex flex-col items-center leading-tight min-w-[3.25rem]">
                  <span className="text-lg sm:text-xl font-medium text-white tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-[10px] text-neutral-400 font-light mt-0.5">
                    {stat.sub1}
                  </span>
                  <span className="text-[10px] text-neutral-400 font-light">
                    {stat.sub2}
                  </span>
                </div>
                <LaurelWreath flip />
              </div>

              <span className="mt-2 text-xs sm:text-sm font-medium text-white tracking-tight">
                {stat.brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

