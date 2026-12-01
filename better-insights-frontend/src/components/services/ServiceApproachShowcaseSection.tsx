"use client";

import React from "react";
import { ServiceItem } from "@/lib/data/services";
import { OrganicBlobImageFrame } from "@/components/services/OrganicBlobImageFrame";
import { BlobButton } from "@/components/ui/BlobButton";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";

interface ServiceApproachShowcaseSectionProps {
  service: ServiceItem;
}

export function ServiceApproachShowcaseSection({
  service,
}: ServiceApproachShowcaseSectionProps) {
  return (
    <section
      className="py-20 sm:py-28 bg-[#0D0D0F] text-white border-t border-white/10 select-none"
      aria-label={`${service.title} approach`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Category Label, Heading, Description & Lime CTA */}
          <div className="lg:col-span-6 xl:col-span-5 mbs-reveal">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-light text-neutral-300 tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
              <span>Engineering Discipline &bull; {service.eyebrow}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.15rem] font-light tracking-[-0.03em] text-white leading-[1.08] mb-5 [font-family:'Host_Grotesk',sans-serif]">
              How we approach {service.title.toLowerCase()}.
            </h2>

            <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed mb-8">
              We eliminate guesswork with a structured four-stage execution framework engineered to deliver high velocity and predictable commercial impact.
            </p>

            <BlobButton
              onClick={() => openMarketingPlanModal()}
              size="sm"
              icon="arrow-up-right"
            >
              Start a project today
            </BlobButton>
          </div>

          {/* Right Column: Large Landscape Image with Smooth SVG Bottom-Right Organic Cutout */}
          <div className="lg:col-span-6 xl:col-span-7 mbs-reveal">
            <OrganicBlobImageFrame
              src={service.approachImage || service.heroPoster || service.cardImage}
              alt={`${service.title} approach`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

