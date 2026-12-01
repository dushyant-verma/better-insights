"use client";

import React from "react";
import Link from "next/link";
import { ServiceItem } from "@/lib/data/services";
import { OrganicBlobImageFrame } from "@/components/services/OrganicBlobImageFrame";

interface ServiceProcessShowcaseSectionProps {
  service: ServiceItem;
}

export function ServiceProcessShowcaseSection({
  service,
}: ServiceProcessShowcaseSectionProps) {
  return (
    <section
      className="py-20 sm:py-28 bg-[#0D0D0F] text-white border-t border-white/10 select-none"
      aria-label={`${service.title} delivery standards`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Large Landscape Image with Smooth SVG Bottom-Right Organic Cutout */}
          <div className="lg:col-span-6 xl:col-span-7 mbs-reveal">
            <OrganicBlobImageFrame
              src={service.processImage || service.cardImage || service.heroPoster}
              alt={`${service.title} delivery`}
            />
          </div>

          {/* Right Column: Main Heading & Descriptive Paragraph */}
          <div className="lg:col-span-6 xl:col-span-5 mbs-reveal">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.15rem] font-light tracking-[-0.03em] text-white leading-[1.08] mb-5 [font-family:'Host_Grotesk',sans-serif]">
              Our process: discover to optimize.
            </h2>

            <p className="text-sm sm:text-base text-neutral-400 font-light leading-[1.75]">
              We apply a proven 4-stage execution framework customized for{" "}
              <span className="text-neutral-200">{service.title}</span>, ensuring
              transparent milestones, rigorous QA signoff, and zero disruption.
              Every deliverable is engineered to enterprise standards with full
              documentation, scalable architecture, and seamless operational
              handoff across{" "}
              <Link
                href="/services"
                className="inline-block bg-[#141518] text-neutral-200 underline decoration-white/30 underline-offset-4 px-1.5 py-0.5 rounded-md border border-white/10 hover:text-white transition-colors"
              >
                specialized capabilities
              </Link>{" "}
              and{" "}
              <Link
                href="/work"
                className="inline-block bg-[#141518] text-neutral-200 underline decoration-white/30 underline-offset-4 px-1.5 py-0.5 rounded-md border border-white/10 hover:text-white transition-colors"
              >
                verified case studies
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

