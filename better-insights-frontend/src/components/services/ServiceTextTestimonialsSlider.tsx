"use client";

import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BlobButton } from "@/components/ui/BlobButton";

interface TextTestimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
}

const CLIENT_TESTIMONIALS: TextTestimonial[] = [
  {
    name: "Eileen Brennan",
    role: "Managing Director",
    company: "Stylebar Ireland",
    quote:
      "Better Insights transformed our digital presence with exceptional agility. Their strategic clarity and engineering precision delivered measurable business growth from day one.",
  },
  {
    name: "David C. Gallagher",
    role: "Operations Director",
    company: "Old Fort Quarter",
    quote:
      "Working with Better Insights gave us the technological foundation we needed to scale. Their team combined deep technical insight with extraordinary execution speed.",
  },
  {
    name: "Ananya Khare",
    role: "Principal Partner",
    company: "Khare Legal Chambers",
    quote:
      "The AI automation workflows engineered by Better Insights eliminated our operational bottlenecks and significantly reduced document processing times across the firm.",
  },
  {
    name: "Marcus Thorne",
    role: "Head of Digital Platforms",
    company: "Voyya",
    quote:
      "From initial architecture through rollout, Better Insights demonstrated unmatched product engineering rigor. Our user engagement and conversion metrics increased dramatically.",
  },
  {
    name: "Dr. Rajesh Sharma",
    role: "Medical Director",
    company: "GT Diagnostics",
    quote:
      "A truly collaborative partner. Better Insights modernized our patient management and diagnostic reporting infrastructure with zero disruption to daily clinical operations.",
  },
  {
    name: "Liam O'Connor",
    role: "Commercial Lead",
    company: "Sanction Store",
    quote:
      "Their team built a high-volume drop infrastructure that effortlessly handled peak traffic spikes while keeping conversion rates at record highs.",
  },
];

export function ServiceTextTestimonialsSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  const scrollByCard = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="py-20 sm:py-28 bg-[#0D0D0F] text-white border-t border-white/10 overflow-hidden select-none [font-family:'Host_Grotesk',sans-serif]"
      aria-label="Client testimonials slider"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Eyebrow, Heading, Lime CTA & Carousel Arrows */}
          <div className="lg:col-span-4 mbs-reveal">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-light text-neutral-300 tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
              <span>Testimonials</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-light tracking-[-0.03em] text-white leading-[1.08] mb-7 [font-family:'Host_Grotesk',sans-serif]">
              What our clients say about us.
            </h2>

            <div className="mb-8">
              <BlobButton
                href="/clientele"
                size="sm"
                icon="arrow-up-right"
              >
                View all testimonials
              </BlobButton>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollByCard("prev")}
                disabled={!canScrollLeft}
                aria-label="Previous testimonials"
                className="w-11 h-11 rounded-full bg-[#16171B] border border-white/10 text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("next")}
                disabled={!canScrollRight}
                aria-label="Next testimonials"
                className="w-11 h-11 rounded-full bg-[#16171B] border border-white/10 text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Horizontal Scrolling Testimonial Cards */}
          <div className="lg:col-span-8 min-w-0 mbs-reveal">
            <div
              ref={trackRef}
              onScroll={updateScrollButtons}
              className="flex gap-5 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {CLIENT_TESTIMONIALS.map((item) => (
                <article
                  key={item.name}
                  className="shrink-0 w-[85%] sm:w-[46%] lg:w-[45%] snap-start bg-[#16171B] rounded-2xl lg:rounded-3xl p-7 sm:p-8 flex flex-col justify-between min-h-[260px] sm:min-h-[290px]"
                >
                  <p className="text-sm sm:text-base text-neutral-200 font-light leading-relaxed mb-8">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  <div className="flex items-center gap-3.5 mt-auto">
                    <span
                      className="w-10 h-10 rounded-xl bg-[#CBFC6B] text-[#111113] font-semibold text-sm flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      {item.name.charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-white truncate">
                        {item.name}
                      </div>
                      <div className="text-xs text-neutral-400 font-light truncate">
                        {item.role} &bull; {item.company}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

