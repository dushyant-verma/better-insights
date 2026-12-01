"use client";

import React from "react";
import { Check } from "lucide-react";
import { ServiceItem } from "@/lib/data/services";
import { OrganicBlobImageFrame } from "@/components/services/OrganicBlobImageFrame";
import { BlobButton } from "@/components/ui/BlobButton";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";

interface ServiceShowcaseSectionProps {
  service: ServiceItem;
}

export function ServiceShowcaseSection({ service }: ServiceShowcaseSectionProps) {
  return (
    <section
      className="py-20 sm:py-28 bg-[#0D0D0F] text-white border-t border-white/10 select-none"
      aria-label={`${service.title} highlights`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Large Landscape Image with Smooth SVG Bottom-Right Organic Cutout */}
          <div className="lg:col-span-6 xl:col-span-7 mbs-reveal">
            <OrganicBlobImageFrame
              src={service.showcaseImage || service.cardImage || service.heroPoster}
              alt={`${service.title} showcase`}
            />
          </div>

          {/* Right Column: Category, Heading, Description, Checklist & Lime CTA */}
          <div className="lg:col-span-6 xl:col-span-5 mbs-reveal">
            {/* A. Category Label */}
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-light text-neutral-300 tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
              <span>{service.overview.badge}</span>
            </div>

            {/* B. Main Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.15rem] font-light tracking-[-0.03em] text-white leading-[1.08] mb-5 [font-family:'Host_Grotesk',sans-serif]">
              {service.overview.headline}
            </h2>

            {/* C. Description */}
            <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed mb-7">
              {service.overview.description}
            </p>

            {/* D. Checklist */}
            <ul className="space-y-3 mb-8">
              {service.overview.coreOutcomes.map((outcome, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    className="w-5 h-5 rounded-full bg-[#CBFC6B] text-[#111113] flex items-center justify-center shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    <Check className="w-3 h-3 stroke-[2.75]" />
                  </span>
                  <span className="text-xs sm:text-sm text-neutral-200 font-light leading-snug">
                    {outcome}
                  </span>
                </li>
              ))}
            </ul>

            {/* E. CTA Button */}
            <BlobButton
              onClick={() => openMarketingPlanModal()}
              size="sm"
              icon="arrow-up-right"
            >
              Get a Free Consultation
            </BlobButton>
          </div>
        </div>
      </div>
    </section>
  );
}

