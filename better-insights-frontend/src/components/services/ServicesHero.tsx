"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { BlobButton } from "@/components/ui/BlobButton";

export function ServicesHero() {
  const handleScrollToOverview = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("services-overview");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[75vh] sm:min-h-[85vh] flex items-center justify-center bg-[#0F0F10] text-white overflow-hidden pt-28 pb-20 select-none [font-family:'Host_Grotesk',sans-serif]">
      {/* Subtle Lime Ambient Glow */}
      <div
        className="absolute top-1/4 left-1/3 w-[550px] h-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#CBFC6B]/[0.06] blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Background Ambient Media */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/Technology-That-Moves-Business-Forward.webp"
        >
          <source src="/videos/2.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F10]/75 via-[#0F0F10]/85 to-[#0F0F10]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center sm:text-left">
        <div className="max-w-4xl">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 mb-6 sm:mb-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1B1E] text-[#CBFC6B] text-xs font-bold uppercase tracking-[0.18em]">
              <Sparkles className="w-3.5 h-3.5" />
              Enterprise Solutions &amp; Capabilities
            </span>
          </div>

          {/* Master Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.035em] text-white leading-[1.04] mb-6 [font-family:'Host_Grotesk',sans-serif]">
            Digital solutions built around your{" "}
            <span className="text-[#CBFC6B] block sm:inline">
              next big move.
            </span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-xl text-neutral-400 max-w-2xl font-light leading-relaxed mb-10">
            From digital experiences and business automation to marketing and transformation, we bring
            strategy, creativity, and technology together to help businesses move forward.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
            <BlobButton
              href="#services-overview"
              onClick={handleScrollToOverview}
              size="lg"
              icon="arrow-down"
            >
              Explore Capabilities
            </BlobButton>

            <BlobButton
              href="/contact"
              variant="dark"
              size="lg"
              icon="arrow-up-right"
            >
              Schedule Strategic Consult
            </BlobButton>
          </div>
        </div>
      </div>
    </section>
  );
}
