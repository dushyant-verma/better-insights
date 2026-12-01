"use client";

import React from "react";
import { ServiceItem } from "@/lib/data/services";

interface ServiceTechShowcaseProps {
  service: ServiceItem;
}

interface TechLogoItem {
  name: string;
  icon: React.ReactNode;
}

const BI_TECH_STACK: TechLogoItem[] = [
  {
    name: "Next.js",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 fill-current" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.85 15.22L9.9 8.25H8.5v7.5h1.2v-5.7l6.15 7.92a8.46 8.46 0 0 0 1-.75zM15.5 8.25h-1.2v5.1l1.2 1.55V8.25z" />
      </svg>
    ),
  },
  {
    name: "React",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 stroke-current fill-none" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="2" className="fill-current stroke-none" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 fill-current" aria-hidden="true">
        <path d="M3 3h18v18H3V3zm10.7 13.7c.4.3 1 .5 1.7.5 1.1 0 1.8-.6 1.8-1.5 0-.8-.5-1.2-1.4-1.6l-.5-.2c-.6-.2-.9-.4-.9-.8 0-.4.3-.6.8-.6.4 0 .8.1 1.1.4l.6-.9c-.4-.3-1-.5-1.7-.5-1 0-1.7.6-1.7 1.4 0 .8.5 1.2 1.4 1.6l.5.2c.6.2.9.4.9.8 0 .4-.4.7-1 .7-.6 0-1.1-.2-1.5-.6l-.1 1.1zM12 10.7H9.8V17H8.5v-6.3H6.3V9.6H12v1.1z" />
      </svg>
    ),
  },
  {
    name: "WordPress",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 fill-current" aria-hidden="true">
        <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zM3.443 12c0-1.21.258-2.36.716-3.403l3.944 10.806A8.56 8.56 0 0 1 3.443 12zm8.557 8.557c-.85 0-1.67-.127-2.444-.36l2.596-7.542 2.66 7.287c.018.043.04.082.065.118a8.53 8.53 0 0 1-2.877.497zm1.174-12.567c.521-.027.99-.082.99-.082.467-.055.412-.74-.055-.713 0 0-1.402.11-2.307.11-.85 0-2.28-.11-2.28-.11-.467-.027-.522.686-.055.713 0 0 .44.055.906.082l1.346 3.688-1.89 5.667-3.146-9.355c.522-.027.99-.082.99-.082.467-.055.412-.74-.055-.713 0 0-1.402.11-2.307.11-.162 0-.353-.004-.554-.01A8.552 8.552 0 0 1 12 3.443c2.226 0 4.253.85 5.774 2.244-.037-.002-.073-.007-.111-.007-.85 0-1.454.74-1.454 1.535 0 .713.412 1.316.85 2.029.33.576.714 1.316.714 2.386 0 .74-.285 1.599-.659 2.796l-.864 2.885-3.076-9.321zm4.47 11.46l2.633-7.61c.492-1.23.656-2.214.656-3.09 0-.318-.021-.613-.059-.887A8.553 8.553 0 0 1 20.557 12a8.559 8.559 0 0 1-2.913 6.45z" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 fill-current" aria-hidden="true">
        <path d="M12 1.85c-.27 0-.54.07-.78.21L3.78 6.35c-.48.28-.78.79-.78 1.35v8.6c0 .56.3 1.07.78 1.35l7.44 4.29c.48.28 1.08.28 1.56 0l7.44-4.29c.48-.28.78-.79.78-1.35V7.7c0-.56-.3-1.07-.78-1.35l-7.44-4.29c-.24-.14-.51-.21-.78-.21zm0 2.13l6.6 3.81v7.62L12 19.22l-6.6-3.81V7.79L12 3.98z" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 fill-current" aria-hidden="true">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z" />
      </svg>
    ),
  },
  {
    name: "HubSpot",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 fill-current" aria-hidden="true">
        <path d="M17.6 8.9V6.2a1.7 1.7 0 1 0-1.5 0v2.7a4.6 4.6 0 0 0-2.4 1.1L7.8 5.9a1.9 1.9 0 1 0-1 1.2l5.8 4a4.7 4.7 0 0 0-.1 5.2l-1.9 1.9a1.5 1.5 0 1 0 1.1 1.1l1.9-1.9a4.7 4.7 0 1 0 4-8.5zm-.8 7a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
      </svg>
    ),
  },
  {
    name: "OpenAI",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 fill-current" aria-hidden="true">
        <path d="M21.2 10.1a5.4 5.4 0 0 0-.5-4.4 5.5 5.5 0 0 0-5.9-2.6A5.4 5.4 0 0 0 10.7 1a5.5 5.5 0 0 0-5.2 3.8 5.4 5.4 0 0 0-3.6 2.6 5.5 5.5 0 0 0 .7 6.5 5.4 5.4 0 0 0 .5 4.4 5.5 5.5 0 0 0 5.9 2.6A5.4 5.4 0 0 0 13.3 23a5.5 5.5 0 0 0 5.2-3.8 5.4 5.4 0 0 0 3.6-2.6 5.5 5.5 0 0 0-.9-6.5zM13.3 21.4a4 4 0 0 1-2.6-.9l.1-.1 4.3-2.5a.7.7 0 0 0 .4-.6v-6.1l1.8 1.1v5.1a4 4 0 0 1-4 4zm-8.6-3.7a4 4 0 0 1-.5-2.7l.1.1 4.3 2.5a.7.7 0 0 0 .7 0l5.3-3v2.1l-4.4 2.5a4 4 0 0 1-5.5-1.5zM3.2 8.2a4 4 0 0 1 2.1-1.7v5.1a.7.7 0 0 0 .4.6l5.2 3-1.8 1-4.4-2.5A4 4 0 0 1 3.2 8.2zm14.9 3.5l-5.3-3 1.8-1 4.4 2.5a4 4 0 0 1-.6 7.2v-5.1a.7.7 0 0 0-.3-.6zm1.8-2.7l-.1-.1-4.3-2.5a.7.7 0 0 0-.7 0l-5.3 3V7.3l4.4-2.5a4 4 0 0 1 6 4.2zm-11.4 3.7l-1.8-1V6.6a4 4 0 0 1 6.6-3.1l-.1.1-4.3 2.5a.7.7 0 0 0-.4.6v6zm1-2.1L12 9.1l2.5 1.4v2.9L12 14.9l-2.5-1.4v-2.9z" />
      </svg>
    ),
  },
];

export function ServiceTechShowcase({ service }: ServiceTechShowcaseProps) {
  return (
    <section
      className="py-20 sm:py-28 bg-[#0D0D0F] text-white border-t border-white/10 overflow-hidden select-none [font-family:'Host_Grotesk',sans-serif]"
      aria-label={`${service.title} technologies`}
    >
      {/* Editorial Top Heading */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16 mbs-reveal">
        <h2 className="text-3xl sm:text-4xl lg:text-[3rem] xl:text-[3.35rem] font-light tracking-[-0.03em] text-white leading-[1.08] max-w-3xl [font-family:'Host_Grotesk',sans-serif]">
          Technologies powering our {service.shortTitle.toLowerCase()} solutions.
        </h2>
      </div>

      {/* Infinite Right-to-Left Horizontal Logo Track */}
      <div className="w-full overflow-hidden">
        <div className="mbs-marquee-track-left">
          {[0, 1].map((half) => (
            <div
              key={half}
              className="flex items-center gap-4 sm:gap-5 lg:gap-6 pr-4 sm:pr-5 lg:pr-6 shrink-0"
              aria-hidden={half === 1}
            >
              {BI_TECH_STACK.map((tech) => (
                <div
                  key={`${half}-${tech.name}`}
                  className="w-[180px] sm:w-[220px] lg:w-[250px] h-[104px] sm:h-[124px] lg:h-[140px] rounded-2xl bg-[#16171B] border border-white/[0.06] flex items-center justify-center gap-3 px-6 shrink-0 text-white"
                >
                  <span className="text-white/95 shrink-0">{tech.icon}</span>
                  <span className="text-base sm:text-lg lg:text-xl font-medium tracking-tight text-white/95 whitespace-nowrap">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

