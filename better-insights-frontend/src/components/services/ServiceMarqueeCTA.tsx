"use client";

import React, { useEffect, useState } from "react";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";

interface ServiceMarqueeCTAProps {
  text?: string;
}

const PHRASES = Array.from({ length: 4 });

export function ServiceMarqueeCTA({
  text = "Let's work together.",
}: ServiceMarqueeCTAProps) {
  const [supportsHoverCursor, setSupportsHoverCursor] = useState(false);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setSupportsHoverCursor(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSupportsHoverCursor(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!supportsHoverCursor) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (!supportsHoverCursor) return;
    setCursorPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      className="relative w-full py-16 sm:py-24 lg:py-28 bg-[#0D0D0F] text-white border-t border-white/10 overflow-hidden select-none [font-family:'Host_Grotesk',sans-serif]"
      aria-label="Work together call to action"
    >
      <button
        type="button"
        onClick={() => openMarketingPlanModal()}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative block w-full text-left focus-visible:outline-2 focus-visible:outline-[#CBFC6B] focus-visible:outline-offset-4 ${
          supportsHoverCursor ? "cursor-none" : "cursor-pointer"
        }`}
        aria-label="Let's work together — Book a consultation"
      >
        {/* Top Row: Right to Left */}
        <div className="w-full overflow-hidden">
          <div className="mbs-marquee-track-left">
            {[0, 1].map((half) => (
              <div key={half} className="flex items-center shrink-0" aria-hidden={half === 1}>
                {PHRASES.map((_, idx) => (
                  <span
                    key={idx}
                    className="text-[13vw] sm:text-[9.5vw] lg:text-[7.5vw] font-light tracking-[-0.03em] leading-[1.05] text-white whitespace-nowrap pr-8 sm:pr-12 lg:pr-16"
                  >
                    {text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: Left to Right */}
        <div className="w-full overflow-hidden mt-3 sm:mt-4 lg:mt-5">
          <div className="mbs-marquee-track-right">
            {[0, 1].map((half) => (
              <div key={half} className="flex items-center shrink-0" aria-hidden={half === 1}>
                {PHRASES.map((_, idx) => (
                  <span
                    key={idx}
                    className="text-[13vw] sm:text-[9.5vw] lg:text-[7.5vw] font-light tracking-[-0.03em] leading-[1.05] text-white whitespace-nowrap pr-8 sm:pr-12 lg:pr-16"
                  >
                    {text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Lime Circular Hover Cursor (pointer devices only, hidden by default) */}
        {supportsHoverCursor && (
          <span
            aria-hidden="true"
            style={{
              transform: `translate3d(${cursorPos.x - 32}px, ${cursorPos.y - 32}px, 0) scale(${
                cursorPos.active ? 1 : 0.45
              })`,
              opacity: cursorPos.active ? 1 : 0,
            }}
            className="pointer-events-none absolute top-0 left-0 z-20 w-16 h-16 rounded-full bg-[#CBFC6B] text-[#111113] flex items-center justify-center shadow-xl transition-[opacity,transform] duration-150 ease-out"
          >
            <svg
              viewBox="0 0 16 16"
              className="w-5 h-5 stroke-current fill-none"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4.5 11.5L11.5 4.5" />
              <path d="M5.5 4.5H11.5V10.5" />
            </svg>
          </span>
        )}
      </button>
    </section>
  );
}
