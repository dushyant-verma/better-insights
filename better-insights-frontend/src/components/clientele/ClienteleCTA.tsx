import React from "react";
import Link from "next/link";
import { BlobButton } from "@/components/ui/BlobButton";
import { ArrowUpRight, MessageSquare, Briefcase } from "lucide-react";

export function ClienteleCTA() {
  return (
    <section className="py-20 sm:py-28 bg-[#1A1B1E] text-white border-t border-white/10 select-none [font-family:'Host_Grotesk',sans-serif]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F0F10] text-white rounded-[1.75rem] sm:rounded-[2rem] p-8 sm:p-14 lg:p-16 relative overflow-hidden text-center">
          
          {/* Ambient Depth Accent */}
          <div
            className="absolute -top-32 right-1/4 w-[600px] h-[400px] bg-[#CBFC6B]/[0.06] blur-[140px] rounded-full pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A1B1E] text-neutral-200 text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#CBFC6B]" />
              <span>Initiate dialogue</span>
            </span>

            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white leading-tight [font-family:'Host_Grotesk',sans-serif]">
              Let&apos;s create something valuable together.
            </h2>

            <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed">
              Have a project or business challenge in mind? Let&apos;s explore how the right combination of strategy, creativity, and technology can help.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <BlobButton
                href="/contact"
                size="md"
                icon="arrow-up-right"
              >
                Start a conversation
              </BlobButton>

              <BlobButton
                href="/work"
                size="md"
                variant="dark"
                icon="arrow-up-right"
              >
                Explore our work
              </BlobButton>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
