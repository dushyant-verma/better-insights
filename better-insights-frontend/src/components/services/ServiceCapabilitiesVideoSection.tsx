"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Code2,
  Cpu,
  Compass,
  BarChart3,
  Layers,
  Zap,
  X,
} from "lucide-react";
import { ServiceItem } from "@/lib/data/services";
import { BlobButton } from "@/components/ui/BlobButton";
import { BlobCornerCutout } from "@/components/services/BlobCornerCutout";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";

interface ServiceCapabilitiesVideoSectionProps {
  service: ServiceItem;
}

const CAPABILITY_ICONS = [Code2, Cpu, Compass, BarChart3, Layers, Zap];

const FEATURED_VIDEO_TESTIMONIAL = {
  quote:
    "Working with Better Insights gave us the technological foundation we needed to scale.",
  author: "Rishi Acharya",
  role: "Dean, Veda Edu Academy",
  avatar: "/images/Veda-Edu-logo.png.webp",
  thumbnailSrc: "/images/culture/photo-1551836022-d5d88e9218df.jpg",
  videoSrc:
    "/BI%20Photos/Edited%20Videos%20reviews/Rishi%20Acharya%20Testimonial%2C%20Dean%20of%20VEDA%20College.mp4",
};

export function ServiceCapabilitiesVideoSection({
  service,
}: ServiceCapabilitiesVideoSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  const capabilities = service.capabilities.slice(0, 6);

  return (
    <section
      id="capabilities-overview"
      className="py-20 sm:py-28 bg-[#1A1B1E] text-white border-t border-white/10 select-none scroll-mt-20 [font-family:'Host_Grotesk',sans-serif]"
      aria-label={`${service.title} capabilities and client video testimonial`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Introduction Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 sm:mb-16 mbs-reveal">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-light text-neutral-300 tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
              <span>Specialized Scope &bull; What we can help you with</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-light tracking-[-0.03em] text-white leading-[1.06] [font-family:'Host_Grotesk',sans-serif]">
              Services &amp; capabilities for {service.title.toLowerCase()}.
            </h2>
          </div>

          <div className="shrink-0">
            <BlobButton
              onClick={() => openMarketingPlanModal()}
              size="sm"
              icon="arrow-up-right"
            >
              Get in touch today
            </BlobButton>
          </div>
        </div>

        {/* 2. Three-Column Services Grid (2 rows on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 mb-16 sm:mb-20 mbs-reveal">
          {capabilities.map((cap, idx) => {
            const IconComp = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
            const isFirstRowDesktop = idx < 3;

            return (
              <div
                key={cap.number}
                className={`pb-8 border-b border-white/10 ${
                  !isFirstRowDesktop ? "lg:border-b-0 lg:pb-0" : ""
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span
                    className="w-9 h-9 rounded-lg bg-[#CBFC6B] text-[#111113] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <IconComp className="w-4 h-4 stroke-[2]" />
                  </span>
                  <h3 className="text-xl sm:text-2xl font-light tracking-tight text-white [font-family:'Host_Grotesk',sans-serif]">
                    {cap.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                  {cap.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* 3. Large Video Testimonial Banner */}
        <div className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[540px] mbs-blob-frame mbs-reveal bg-[#1A1B1E] overflow-hidden group">
          {/* Temporary Landscape Testimonial Thumbnail */}
          <Image
            src={FEATURED_VIDEO_TESTIMONIAL.thumbnailSrc}
            alt={`${FEATURED_VIDEO_TESTIMONIAL.author} client testimonial`}
            fill
            sizes="(max-width: 1024px) 100vw, 1280px"
            className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
          />

          {/* Clickable Background Trigger for Modal */}
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            aria-label="Play testimonial video"
            className="absolute inset-0 z-[5] cursor-pointer focus-visible:outline-none"
          />

          {/* Legibility Overlay */}
          <div className="absolute inset-0 z-[6] bg-gradient-to-r from-black/75 via-black/35 to-black/20 pointer-events-none" />

          {/* Upper-Left Stepped Organic Black Testimonial Panel + Author Profile */}
          <div className="relative z-10 p-6 sm:p-10 lg:p-12 max-w-[36rem] pointer-events-none">
            <div className="flex flex-col items-start">
              {/* Stepped multi-line quote with deep black background hugging each line */}
              <blockquote className="text-xl sm:text-3xl lg:text-[2.15rem] font-light tracking-[-0.025em] text-white leading-[1.32]">
                <span className="inline bg-[#0D0D0F] text-white px-3.5 py-1 rounded-xl [box-decoration-break:clone]">
                  <svg
                    viewBox="0 0 24 20"
                    className="inline-block w-5 h-4 sm:w-6 sm:h-5 text-white fill-current mr-2.5 -mt-1.5 align-middle"
                    aria-hidden="true"
                  >
                    <path d="M9.6 0H2.4C1.08 0 0 1.08 0 2.4v7.2C0 10.92 1.08 12 2.4 12h4.2c-.36 2.4-1.8 4.44-4.2 5.76L3.6 20c4.08-1.92 6-5.28 6-10.4V2.4C9.6 1.08 8.52 0 7.2 0h2.4zm14.4 0h-7.2c-1.32 0-2.4 1.08-2.4 2.4v7.2c0 1.32 1.08 2.4 2.4 2.4h4.2c-.36 2.4-1.8 4.44-4.2 5.76L18 20c4.08-1.92 6-5.28 6-10.4V2.4C24 1.08 22.92 0 21.6 0H24z" />
                  </svg>
                  {FEATURED_VIDEO_TESTIMONIAL.quote}
                </span>
              </blockquote>

              {/* Attached Bottom-Left Author Profile Tab with Concave Fillet */}
              <div className="relative inline-flex items-center gap-3 bg-[#0D0D0F] rounded-b-2xl px-3.5 py-2.5 -mt-1">
                <svg
                  className="w-5 h-5 text-[#0D0D0F] fill-current absolute top-0 right-px translate-x-full pointer-events-none"
                  viewBox="0 0 52 52"
                  aria-hidden="true"
                >
                  <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
                </svg>

                <div className="relative w-9 h-9 rounded-lg overflow-hidden bg-white shrink-0">
                  <Image
                    src={FEATURED_VIDEO_TESTIMONIAL.avatar}
                    alt={FEATURED_VIDEO_TESTIMONIAL.author}
                    fill
                    className="object-contain p-1"
                    sizes="36px"
                  />
                </div>
                <div>
                  <div className="text-xs font-medium text-white">
                    {FEATURED_VIDEO_TESTIMONIAL.author}
                  </div>
                  <div className="text-[11px] text-neutral-400 font-light">
                    {FEATURED_VIDEO_TESTIMONIAL.role}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom-Left Lime Circular Play Button (Inline SVG) */}
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            aria-label="Play testimonial video"
            className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#CBFC6B] text-[#111113] flex items-center justify-center shadow-xl transition-transform duration-200 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          >
            <svg
              viewBox="0 0 16 16"
              className="w-3.5 h-3.5 fill-current translate-x-0.5"
              aria-hidden="true"
            >
              <path d="M4 2.5v11l9-5.5-9-5.5z" />
            </svg>
          </button>

          {/* Bottom-Right Organic Notch Controls with Blob Buttons */}
          <BlobCornerCutout
            position="bottom-right"
            bgColorClass="text-[#1A1B1E]"
            surfaceClass="bg-[#1A1B1E]"
            className="flex flex-wrap items-center gap-2.5 !pt-3.5 !pl-5 !pr-4 !pb-2 sm:!pt-4 sm:!pl-6 sm:!pr-5 sm:!pb-2.5"
          >
            <BlobButton
              onClick={() => setIsModalOpen(true)}
              size="sm"
              variant="primary"
              icon={
                <svg
                  viewBox="0 0 16 16"
                  className="w-2.5 h-2.5 fill-current translate-x-px"
                  aria-hidden="true"
                >
                  <path d="M4 2.5v11l9-5.5-9-5.5z" />
                </svg>
              }
            >
              Play video
            </BlobButton>

            <BlobButton
              href="/clientele"
              size="sm"
              variant="dark"
              icon="arrow-up-right"
            >
              View all testimonials
            </BlobButton>
          </BlobCornerCutout>
        </div>
      </div>

      {/* Accessible Testimonial Video Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${FEATURED_VIDEO_TESTIMONIAL.author} testimonial video`}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-[#0E0F10] border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close video"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-[#CBFC6B] hover:text-[#111113] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <video
              src={FEATURED_VIDEO_TESTIMONIAL.videoSrc}
              controls
              autoPlay
              playsInline
              className="w-full max-h-[80vh] bg-black object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
