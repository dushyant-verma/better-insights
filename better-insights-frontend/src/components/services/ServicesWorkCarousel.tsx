"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PortfolioProject } from "@/lib/data/portfolio";
import { BlobButton } from "@/components/ui/BlobButton";

interface ServicesWorkCarouselProps {
  projects: PortfolioProject[];
  title: string;
}

const CONCAVE_PATH = "M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z";

function WorkCard({
  project,
  supportsHoverCursor,
}: {
  project: PortfolioProject;
  supportsHoverCursor: boolean;
}) {
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const pills = Array.from(
    new Set([project.category, ...(project.tags || [])])
  ).slice(0, 3);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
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
    <article className="shrink-0 w-[84%] sm:w-[46%] lg:w-[31%] snap-start group">
      <Link
        href={`/work/${project.slug}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative block aspect-[4/3] w-full rounded-2xl lg:rounded-3xl overflow-hidden bg-[#16171B] border border-white/[0.06] ${
          supportsHoverCursor ? "cursor-none" : ""
        }`}
        aria-label={`View ${project.title} case study`}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 84vw, (max-width: 1024px) 46vw, 31vw"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />

        {/* Top-Right Organic Cutout & Category Pills (revealed on hover) */}
        <div className="absolute top-0 right-0 z-20 bg-[#0D0D0F] pb-3 pl-3.5 sm:pb-3.5 sm:pl-4 rounded-bl-2xl lg:rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          {/* Top-left concave fillet (rotated 90deg) */}
          <svg
            className="w-7 h-7 lg:w-9 lg:h-9 text-[#0D0D0F] fill-current absolute -top-px left-px -translate-x-full rotate-90 pointer-events-none"
            viewBox="0 0 52 52"
            aria-hidden="true"
          >
            <path d={CONCAVE_PATH} />
          </svg>
          {/* Bottom-right concave fillet (rotated 90deg) */}
          <svg
            className="w-7 h-7 lg:w-9 lg:h-9 text-[#0D0D0F] fill-current absolute bottom-px -right-px translate-y-full rotate-90 pointer-events-none"
            viewBox="0 0 52 52"
            aria-hidden="true"
          >
            <path d={CONCAVE_PATH} />
          </svg>

          <div className="flex flex-wrap items-center gap-1.5">
            {pills.map((pill) => (
              <span
                key={pill}
                className="px-3 py-1 rounded-full bg-[#16171B] border border-white/10 text-white text-[11px] font-light whitespace-nowrap"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Lime Circular Hover Cursor (Desktop pointer only) */}
        {supportsHoverCursor && (
          <span
            aria-hidden="true"
            style={{
              transform: `translate3d(${cursorPos.x - 40}px, ${cursorPos.y - 40}px, 0) scale(${
                cursorPos.active ? 1 : 0.4
              })`,
              opacity: cursorPos.active ? 1 : 0,
            }}
            className="hidden lg:flex pointer-events-none absolute top-0 left-0 z-30 w-20 h-20 rounded-full bg-[#CBFC6B] text-[#111113] items-center justify-center shadow-2xl transition-[opacity,transform] duration-150 ease-out"
          >
            <ArrowUpRight className="w-6 h-6 stroke-[1.5]" />
          </span>
        )}
      </Link>

      {/* Metadata & Title */}
      <div className="mt-4">
        <div className="flex items-center gap-2 text-xs text-neutral-400 font-light">
          <span>{project.category}</span>
          <span aria-hidden="true">&bull;</span>
          <span>{project.clientName}</span>
        </div>

        <h3 className="mt-1.5 text-xl sm:text-2xl font-light tracking-[-0.02em] text-white leading-snug [font-family:'Host_Grotesk',sans-serif]">
          <Link href={`/work/${project.slug}`}>{project.title.split(":")[0]}</Link>
        </h3>
      </div>
    </article>
  );
}

export function ServicesWorkCarousel({
  projects,
  title,
}: ServicesWorkCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [supportsHoverCursor, setSupportsHoverCursor] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setSupportsHoverCursor(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSupportsHoverCursor(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const updateButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  const scrollBySlide = (dir: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.48));
    el.scrollBy({
      left: dir === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="py-20 sm:py-28 bg-[#0D0D0F] text-white border-t border-white/10 overflow-hidden select-none [font-family:'Host_Grotesk',sans-serif]"
      aria-label="Our Work project carousel"
    >
      {/* Stationary Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-14 mbs-reveal">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-3 text-xs font-light text-neutral-300 tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
              <span>Our Work</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-light tracking-[-0.03em] text-white leading-[1.06] [font-family:'Host_Grotesk',sans-serif]">
              {title}
            </h2>
          </div>

          <div className="shrink-0">
            <BlobButton href="/work" size="sm" icon="arrow-up-right">
              View our work
            </BlobButton>
          </div>
        </div>
      </div>

      {/* Horizontal Project Carousel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={trackRef}
          onScroll={updateButtons}
          className="flex gap-5 sm:gap-6 lg:gap-7 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project) => (
            <WorkCard
              key={project.id}
              project={project}
              supportsHoverCursor={supportsHoverCursor}
            />
          ))}
        </div>

        {/* Centered Prev / Next Circular Navigation Buttons */}
        <div className="mt-10 sm:mt-12 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollBySlide("prev")}
            disabled={!canScrollLeft}
            aria-label="Previous projects"
            className="w-10 h-10 rounded-full bg-[#16171B] border border-white/10 text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
          </button>
          <button
            type="button"
            onClick={() => scrollBySlide("next")}
            disabled={!canScrollRight}
            aria-label="Next projects"
            className="w-10 h-10 rounded-full bg-[#16171B] border border-white/10 text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer"
          >
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </section>
  );
}

