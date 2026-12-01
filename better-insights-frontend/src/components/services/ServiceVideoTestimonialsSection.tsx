"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { BlobCornerCutout } from "@/components/services/BlobCornerCutout";

interface VideoTestimonialItem {
  id: string;
  name: string;
  company: string;
  avatar: string;
  quote: string;
  videoSrc: string;
}

const VIDEO_TESTIMONIALS: VideoTestimonialItem[] = [
  {
    id: "rishi-acharya",
    name: "Rishi Acharya",
    company: "Dean, Veda Edu Academy",
    avatar: "/images/Veda-Edu-logo.png.webp",
    quote:
      "Working with Better Insights gave us the technological foundation we needed to scale",
    videoSrc:
      "/BI%20Photos/Edited%20Videos%20reviews/Rishi%20Acharya%20Testimonial%2C%20Dean%20of%20VEDA%20College.mp4",
  },
  {
    id: "sunil-chaudhary",
    name: "Sunil Chaudhary",
    company: "Skydec",
    avatar: "/images/skydec-logo.png.webp",
    quote:
      "Better Insights transformed our digital presence with exceptional agility and precision",
    videoSrc: "/BI%20Photos/Edited%20Videos%20reviews/Sunil%20Chaudhary%20Skydec.mp4",
  },
  {
    id: "dr-dinesh-sharma",
    name: "Dr. Dinesh Sharma",
    company: "GT Diagnostics",
    avatar: "/images/gt-diagnostics-logo-e1747472463202.png-150x150.webp",
    quote:
      "Better Insights modernized our infrastructure with zero disruption to daily operations",
    videoSrc: "/BI%20Photos/Edited%20Videos%20reviews/Dr.%20Dinesh%20Sharma.mp4",
  },
  {
    id: "ca-gaurav",
    name: "C.A. Gaurav",
    company: "Apki Return",
    avatar: "/images/apki-return-logo-e1747472274482.png.webp",
    quote:
      "Their strategic clarity and engineering execution delivered measurable business growth",
    videoSrc:
      "/BI%20Photos/Edited%20Videos%20reviews/C.A.%20Gaurav%20Testimonial.mp4",
  },
];

export function ServiceVideoTestimonialsSection() {
  const [activeVideo, setActiveVideo] = useState<VideoTestimonialItem | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveVideo(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeVideo]);

  return (
    <section
      className="py-20 sm:py-28 bg-[#0D0D0F] text-white border-t border-white/10 overflow-hidden select-none [font-family:'Host_Grotesk',sans-serif]"
      aria-label="Client video testimonials"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Upper-Right Aligned Heading */}
        <div className="mb-10 sm:mb-14 lg:ml-[49%] mbs-reveal">
          <h2 className="text-3xl sm:text-5xl lg:text-[3.15rem] font-light tracking-[-0.03em] text-white leading-[1.06] max-w-md [font-family:'Host_Grotesk',sans-serif]">
            What our happy clients say about us
          </h2>
        </div>

        {/* 4-Column Desktop Grid / Mobile Horizontal Swipeable Carousel */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4 lg:gap-7 lg:overflow-visible">
          {VIDEO_TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="w-[78%] sm:w-[46%] lg:w-auto shrink-0 snap-start mbs-reveal flex flex-col"
            >
              {/* Portrait Video Card */}
              <button
                type="button"
                onClick={() => setActiveVideo(item)}
                aria-label={`Play testimonial video from ${item.name}, ${item.company}`}
                className="group relative aspect-[9/14] w-full rounded-2xl lg:rounded-3xl overflow-hidden bg-[#141518] border border-white/10 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#CBFC6B] focus-visible:outline-offset-2"
              >
                <video
                  src={item.videoSrc}
                  preload="metadata"
                  playsInline
                  muted
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/15 pointer-events-none" />

                {/* Centered Lime Circular Play Button (Inline SVG) */}
                <span
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#CBFC6B] text-[#111113] flex items-center justify-center shadow-xl transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 16 16"
                    className="w-3.5 h-3.5 fill-current translate-x-px"
                  >
                    <path d="M4 2.5v11l9-5.5-9-5.5z" />
                  </svg>
                </span>

                {/* Bottom-Left Overlapping Black Profile Label with Organic Cutout */}
                <BlobCornerCutout
                  position="bottom-left"
                  bgColorClass="text-[#0D0D0F]"
                  surfaceClass="bg-[#0D0D0F]"
                  className="!pt-2.5 !pr-4 !pb-1.5"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-white shrink-0">
                      <Image
                        src={item.avatar}
                        alt={item.name}
                        fill
                        className="object-contain p-0.5"
                        sizes="32px"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-white truncate">
                        {item.name}
                      </div>
                      <div className="text-[10px] text-neutral-400 font-light truncate">
                        {item.company}
                      </div>
                    </div>
                  </div>
                </BlobCornerCutout>
              </button>

              {/* Quote Beneath Card with Inline SVG Quotation Mark */}
              <p className="mt-4 text-base sm:text-lg font-light tracking-[-0.02em] text-white leading-snug">
                <svg
                  viewBox="0 0 24 20"
                  className="inline-block w-4 h-3.5 text-white fill-current mr-2.5 -mt-1 align-middle"
                  aria-hidden="true"
                >
                  <path d="M9.6 0H2.4C1.08 0 0 1.08 0 2.4v7.2C0 10.92 1.08 12 2.4 12h4.2c-.36 2.4-1.8 4.44-4.2 5.76L3.6 20c4.08-1.92 6-5.28 6-10.4V2.4C9.6 1.08 8.52 0 7.2 0h2.4zm14.4 0h-7.2c-1.32 0-2.4 1.08-2.4 2.4v7.2c0 1.32 1.08 2.4 2.4 2.4h4.2c-.36 2.4-1.8 4.44-4.2 5.76L18 20c4.08-1.92 6-5.28 6-10.4V2.4C24 1.08 22.92 0 21.6 0H24z" />
                </svg>
                {item.quote}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Video Playback Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Testimonial video from ${activeVideo.name}`}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-[1000] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-[#141518] border border-white/15 rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <div className="text-sm font-semibold text-white">
                  {activeVideo.name}
                </div>
                <div className="text-xs text-neutral-400 font-light">
                  {activeVideo.company}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video modal"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[9/14] max-h-[75vh] w-full bg-black">
              <video
                key={activeVideo.id}
                src={activeVideo.videoSrc}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
