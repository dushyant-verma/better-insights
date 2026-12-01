"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, CheckCircle2 } from "lucide-react";
import { 
  CLIENTELE_RECORDS, 
  CLIENT_INDUSTRIES, 
  ClientRecord, 
  ClientIndustryFilter 
} from "@/lib/data/clientele";

export function ClienteleDirectory() {
  const [selectedFilter, setSelectedFilter] = useState<ClientIndustryFilter>("All Sectors");

  const filteredClients = useMemo(() => {
    if (selectedFilter === "All Sectors") {
      return CLIENTELE_RECORDS;
    }
    const filterMap: Record<string, "Healthcare" | "Education" | "E-Commerce" | "Enterprise"> = {
      "Healthcare & Medical": "Healthcare",
      "Education & EdTech": "Education",
      "E-Commerce & Retail": "E-Commerce",
      "Enterprise & B2B": "Enterprise",
    };
    const target = filterMap[selectedFilter];
    return CLIENTELE_RECORDS.filter((c) => c.industry === target);
  }, [selectedFilter]);

  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = {
      "All Sectors": CLIENTELE_RECORDS.length,
      "Healthcare & Medical": CLIENTELE_RECORDS.filter((c) => c.industry === "Healthcare").length,
      "Education & EdTech": CLIENTELE_RECORDS.filter((c) => c.industry === "Education").length,
      "E-Commerce & Retail": CLIENTELE_RECORDS.filter((c) => c.industry === "E-Commerce").length,
      "Enterprise & B2B": CLIENTELE_RECORDS.filter((c) => c.industry === "Enterprise").length,
    };
    return counts;
  }, []);

  return (
    <section id="clientele-directory" className="py-20 sm:py-28 bg-[#0F0F10] text-white select-none scroll-mt-20 [font-family:'Host_Grotesk',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-[#1A1B1E] text-neutral-200">
                <span className="w-2 h-2 rounded-full bg-[#CBFC6B]" />
                Directory &amp; ecosystem
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white leading-tight [font-family:'Host_Grotesk',sans-serif]">
              Organizations we partner with
            </h2>
          </div>

          <div className="text-xs font-semibold text-neutral-300 bg-[#1A1B1E] px-4 py-2 rounded-full self-start md:self-auto">
            Displaying {filteredClients.length} verified partners
          </div>
        </div>

        {/* Industry Filter Tabs */}
        <div 
          className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-12 scrollbar-none"
          role="tablist"
          aria-label="Filter clients by industry sector"
        >
          {CLIENT_INDUSTRIES.map((industry) => {
            const isActive = selectedFilter === industry;
            const count = filterCounts[industry] || 0;

            return (
              <button
                key={industry}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedFilter(industry)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#CBFC6B] text-[#111113]"
                    : "bg-[#1A1B1E] text-neutral-300 hover:text-white hover:bg-[#232529]"
                }`}
              >
                <span>{industry}</span>
                <span className={`ml-2 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                  isActive ? "bg-[#111113]/15 text-[#111113]" : "bg-[#0F0F10] text-neutral-400"
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Client Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {filteredClients.map((client) => {
            return (
              <div
                key={client.name}
                className="bg-[#1A1B1E] rounded-[1.5rem] p-6 flex flex-col justify-between transition-colors group"
              >
                <div>
                  {/* Logo Container */}
                  <div className="h-20 w-full relative mb-5 flex items-center justify-center p-2 rounded-xl bg-[#0F0F10]">
                    <div className="relative w-full h-12 opacity-80 group-hover:opacity-100 transition-opacity">
                      <Image
                        src={client.logo}
                        alt={`${client.name} Logo`}
                        fill
                        className="object-contain brightness-0 invert"
                        sizes="(max-width: 640px) 100vw, 240px"
                      />
                    </div>
                  </div>

                  {/* Header info */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                      {client.industry}
                    </span>
                    {client.caseStudySlug && (
                      <span className="px-2 py-0.5 rounded-full bg-[#CBFC6B]/15 text-[#CBFC6B] text-[9px] font-bold uppercase tracking-wider">
                        Case study
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-semibold tracking-tight text-white transition-colors [font-family:'Host_Grotesk',sans-serif]">
                    {client.name}
                  </h3>

                  {client.description && (
                    <p className="mt-2 text-xs text-neutral-400 leading-relaxed font-light line-clamp-2">
                      {client.description}
                    </p>
                  )}
                </div>

                {/* Card Action Link */}
                <div className="mt-5 pt-3 border-t border-white/10">
                  {client.caseStudySlug ? (
                    <Link
                      href={`/work/${client.caseStudySlug}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#CBFC6B] hover:text-white transition-colors"
                    >
                      <span>Read case study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : (
                    <span className="text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
                      Collaborative partner
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
