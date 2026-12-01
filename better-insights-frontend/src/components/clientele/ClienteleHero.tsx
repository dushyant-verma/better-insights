"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, Sparkles, Building2, Handshake, CheckCircle2 } from "lucide-react";
import { BlobButton } from "@/components/ui/BlobButton";

export function ClienteleHero() {
  const scrollToDirectory = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("clientele-directory");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 bg-[#0F0F10] text-white border-b border-white/10 select-none overflow-hidden [font-family:'Host_Grotesk',sans-serif]">
      {/* Subtle Lime Ambient Glow */}
      <div
        className="absolute -top-32 left-1/3 -translate-x-1/2 w-[700px] h-[450px] bg-[#CBFC6B]/[0.05] blur-[140px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Eyebrow badge */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-[#1A1B1E] text-neutral-200">
            <span className="w-2 h-2 rounded-full bg-[#CBFC6B]" />
            Our clientele &amp; partners
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Trusted long-term collaborations
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] text-white leading-[1.05] max-w-4xl [font-family:'Host_Grotesk',sans-serif]">
          Built on collaboration.<br />
          <span className="text-neutral-400">Driven by shared ambition.</span>
        </h1>

        {/* Supporting text */}
        <p className="mt-6 text-base sm:text-lg text-neutral-400 max-w-2xl font-light leading-relaxed">
          Every business has a different vision. We work alongside organizations to understand their goals and deliver digital experiences, technology, and growth solutions aligned with their needs.
        </p>

        {/* Action CTAs */}
        <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
          <BlobButton
            href="#clientele-directory"
            onClick={scrollToDirectory}
            size="md"
            icon="arrow-down"
          >
            Explore clientele
          </BlobButton>

          <BlobButton
            href="/work"
            size="md"
            variant="dark"
            icon="arrow-up-right"
          >
            View case studies
          </BlobButton>
        </div>

        {/* Trust Metric Counters */}
        <div className="mt-16 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <div className="text-2xl sm:text-4xl font-semibold text-white tracking-tight [font-family:'Host_Grotesk',sans-serif]">35+</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mt-1">
              Partner brands served
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-4xl font-semibold text-white tracking-tight [font-family:'Host_Grotesk',sans-serif]">4</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mt-1">
              Core industry sectors
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-4xl font-semibold text-white tracking-tight [font-family:'Host_Grotesk',sans-serif]">100%</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mt-1">
              Client commitment
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-4xl font-semibold text-white tracking-tight [font-family:'Host_Grotesk',sans-serif]">8+</div>
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mt-1">
              Years delivering value
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
