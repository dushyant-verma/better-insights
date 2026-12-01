"use client";

import React, { useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { BlobButton } from "@/components/ui/BlobButton";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";

interface ClientLogo {
  name: string;
  image: string;
}

const TOP_ROW_LOGOS: ClientLogo[] = [
  { name: "Voyya", image: "/images/Voyya.webp" },
  { name: "Veda Edu", image: "/images/Veda-Edu-logo.png.webp" },
  { name: "TJC", image: "/images/tjc-logo.png.webp" },
  { name: "Stylebar Ireland", image: "/images/stylebar-ireland.png.webp" },
  { name: "Skydec", image: "/images/skydec-logo.png.webp" },
  { name: "Sanction Store", image: "/images/Sanction-Store-2.png.webp" },
  { name: "RK College", image: "/images/RK-College.webp" },
  { name: "Pooja Hospital", image: "/images/Pooja-Hospital.webp" },
  { name: "Perfect Frame Studios", image: "/images/Perfect-Frame-Studios-Logo.png.webp" },
  { name: "Old Fort Quarter", image: "/images/oldfortquater-logo.png.webp" },
];

const BOTTOM_ROW_LOGOS: ClientLogo[] = [
  { name: "Khare Legal Chambers", image: "/images/khare-legal-chambers-logo-1.png.webp" },
  { name: "GT Diagnostics", image: "/images/gt-diagnostics-logo-e1747472463202.png.webp" },
  { name: "Course Proxy", image: "/images/courseproxy-logo.png.webp" },
  { name: "Biotopics", image: "/images/Biotopics-Logo.png.webp" },
  { name: "Baraza", image: "/images/baraza-logo.png.webp" },
  { name: "Deshyoga", image: "/images/deshyoga-logo.png.webp" },
  { name: "Dentwin", image: "/images/Dentwin-1-e1757342321293.png.webp" },
  { name: "Lieber Earth", image: "/images/lieberearth-logo.png.webp" },
  { name: "LED CN", image: "/images/ledcn-logo.png.webp" },
  { name: "Label16", image: "/images/Label16-Logo.png.webp" },
];

function LogoTrack({
  logos,
  direction,
}: {
  logos: ClientLogo[];
  direction: "left" | "right";
}) {
  const trackClass =
    direction === "left" ? "mbs-marquee-track-left" : "mbs-marquee-track-right";

  return (
    <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_6%,black_94%,transparent_100%)]">
      <div className={trackClass}>
        {[0, 1].map((half) => (
          <div
            key={half}
            className="flex items-center gap-3.5 sm:gap-4 lg:gap-5 pr-3.5 sm:pr-4 lg:pr-5 shrink-0"
            aria-hidden={half === 1}
          >
            {logos.map((logo) => (
              <div
                key={`${half}-${logo.name}`}
                className="relative w-[150px] sm:w-[190px] lg:w-[215px] h-[84px] sm:h-[100px] lg:h-[112px] rounded-2xl bg-[#0E0F10] border border-white/[0.05] flex items-center justify-center p-4 sm:p-5 shrink-0"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={logo.image}
                    alt={logo.name}
                    fill
                    className="object-contain p-1 brightness-0 invert opacity-85"
                    sizes="(max-width: 640px) 150px, 215px"
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function buildTopLeftBlobClipPath(w: number, h: number): string {
  const r = w < 640 ? 22 : w < 1024 ? 28 : 32;
  const cw = w < 640 ? Math.min(128, w * 0.36) : Math.min(260, w * 0.21);
  const ch = w < 640 ? 40 : 52;
  const fr = Math.min(22, ch * 0.44, cw * 0.28);

  return [
    `M ${cw + fr} 0`,
    `L ${w - r} 0`,
    `A ${r} ${r} 0 0 1 ${w} ${r}`,
    `L ${w} ${h - r}`,
    `A ${r} ${r} 0 0 1 ${w - r} ${h}`,
    `L ${r} ${h}`,
    `A ${r} ${r} 0 0 1 0 ${h - r}`,
    `L 0 ${ch + r}`,
    `A ${r} ${r} 0 0 1 ${r} ${ch}`,
    `L ${cw - fr} ${ch}`,
    `A ${fr} ${fr} 0 0 0 ${cw} ${ch - fr}`,
    `L ${cw} ${fr}`,
    `A ${fr} ${fr} 0 0 1 ${cw + fr} 0`,
    "Z",
  ].join(" ");
}

export function ServiceClientLogoMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rawId = useId();
  const clipId = `bi-partners-blob-${rawId.replace(/:/g, "")}`;
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ w: rect.width, h: rect.height });
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const clipPathD =
    size.w > 0 && size.h > 0 ? buildTopLeftBlobClipPath(size.w, size.h) : "";

  return (
    <section
      className="py-16 sm:py-24 bg-[#0D0D0F] text-white border-t border-white/10 overflow-hidden select-none [font-family:'Host_Grotesk',sans-serif]"
      aria-label="Client organizations showcase"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={containerRef}
          className="relative bg-[#16171B] pt-16 pb-10 sm:pt-20 sm:pb-14 overflow-hidden"
          style={
            clipPathD
              ? { clipPath: `url(#${clipId})` }
              : { borderRadius: "1.5rem" }
          }
        >
          {clipPathD && (
            <svg
              className="absolute w-0 h-0 overflow-hidden pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
                  <path d={clipPathD} />
                </clipPath>
              </defs>
            </svg>
          )}

          {/* Introduction Area positioned toward right half */}
          <div className="px-6 sm:px-10 lg:px-14 mb-12 sm:mb-16">
            <div className="max-w-xl lg:ml-[42%] mbs-reveal">
              <div className="inline-flex items-center gap-2 mb-3 text-xs font-light text-neutral-300 tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
                <span>Trusted Partners</span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-light tracking-[-0.03em] text-white leading-[1.1] mb-6 [font-family:'Host_Grotesk',sans-serif]">
                We work with start-up businesses through to global organisations.
              </h2>

              <BlobButton
                onClick={() => openMarketingPlanModal()}
                size="sm"
                icon="arrow-up-right"
              >
                Join them
              </BlobButton>
            </div>
          </div>

          {/* Two Opposite-Direction Client Logo Rows */}
          <div className="space-y-3.5 sm:space-y-4 lg:space-y-5">
            <LogoTrack logos={TOP_ROW_LOGOS} direction="left" />
            <LogoTrack logos={BOTTOM_ROW_LOGOS} direction="right" />
          </div>
        </div>
      </div>
    </section>
  );
}

