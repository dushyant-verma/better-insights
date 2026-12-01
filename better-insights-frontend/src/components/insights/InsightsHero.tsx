"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { BlobButton } from "@/components/ui/BlobButton";

export function InsightsHero() {
  const scrollToFeed = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("bi-insights-feed");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden select-none bg-[#0D0D0F] text-white border-b border-white/10"
      aria-label="Insights Editorial Hero"
    >
      {/* Subtle Ambient Glow Behind Content */}
      <div
        className="absolute -top-32 left-1/3 -translate-x-1/2 w-[700px] h-[450px] bg-[#CBFC6B]/[0.06] blur-[140px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl">
          {/* Eyebrow Pill Tag */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-white mb-6">
            <span className="w-2 h-2 rounded-full bg-[#CBFC6B] animate-pulse" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
              Ideas &amp; Perspectives
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.035em] text-white leading-[1.04] mb-6 [font-family:'Host_Grotesk',sans-serif]">
            Ideas that move <br className="hidden sm:inline" />
            <span className="text-neutral-400">businesses forward.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-xl text-neutral-300 max-w-2xl font-normal leading-relaxed mb-8">
            Explore perspectives, practical guidance, and emerging ideas across digital growth, marketing, AI, technology, and business transformation.
          </p>

          {/* Quick Jump CTA */}
          <div className="flex flex-wrap items-center gap-4">
            <BlobButton
              href="#bi-insights-feed"
              onClick={scrollToFeed}
              size="lg"
              icon="arrow-down"
            >
              Browse All Insights
            </BlobButton>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider rounded-full border border-white/15 transition-all"
            >
              <span>Start a Conversation</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
