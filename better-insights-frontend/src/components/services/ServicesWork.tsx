import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/lib/data/portfolio";
import { ServicesWorkCarousel } from "@/components/services/ServicesWorkCarousel";
import { BlobCornerCutout } from "@/components/services/BlobCornerCutout";

interface ServicesWorkProps {
  projectSlugs?: string[];
  title?: string;
  subtitle?: string;
  theme?: "light" | "dark";
}

export function ServicesWork({
  projectSlugs,
  title = "Proven Solutions in the Field.",
  subtitle = "Explore verified case studies highlighting how our architectural engineering and digital strategies solve mission-critical challenges.",
  theme = "light",
}: ServicesWorkProps) {
  const isDark = theme === "dark";
  // If specific slugs provided, filter to those; otherwise pick premier representative projects
  const defaultSlugs = [
    "sanction-store",
    "the-ly",
    "course-proxy",
    "pooja-hospital-telehealth",
    "gt-diagnostics",
    "khare-legal-chambers",
  ];

  const targetSlugs = projectSlugs && projectSlugs.length > 0 ? projectSlugs : defaultSlugs;
  const projects = PORTFOLIO_PROJECTS.filter((p) => targetSlugs.includes(p.slug));

  if (projects.length === 0) {
    return null;
  }

  if (isDark) {
    return <ServicesWorkCarousel projects={projects} title={title} />;
  }

  return (
    <section
      className={`py-24 sm:py-32 select-none ${
        isDark
          ? "bg-[#0E0F10] text-white border-t border-white/10"
          : "bg-[#FAF5F0] border-b border-black/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border ${
                  isDark
                    ? "bg-white/5 border-white/10 text-white"
                    : "bg-white border-black/10 text-[#1B1411]"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#CBFC6B]" />
                Verified impact
              </span>
            </div>
            <h2
              className={`text-3xl sm:text-5xl font-semibold sm:font-bold tracking-[-0.03em] leading-tight [font-family:'Host_Grotesk',sans-serif] ${
                isDark ? "text-white" : "text-[#1B1411]"
              }`}
            >
              {title}
            </h2>
            <p
              className={`mt-4 text-base sm:text-lg font-normal leading-relaxed ${
                isDark ? "text-neutral-300" : "text-[#1B1411]/70"
              }`}
            >
              {subtitle}
            </p>
          </div>

          <Link
            href="/work"
            className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all shrink-0 self-start md:self-auto group ${
              isDark
                ? "bg-[#141518] text-white border border-white/15 hover:bg-white/10"
                : "bg-[#1B1411] text-white"
            }`}
          >
            <span>View all case studies</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`rounded-2xl lg:rounded-3xl border overflow-hidden flex flex-col justify-between transition-all hover:shadow-xl group ${
                isDark
                  ? "bg-[#141518] border-white/10 hover:border-white/20"
                  : "bg-white border-black/10"
              }`}
            >
              <div>
                <Link
                  href={`/work/${project.slug}`}
                  className={`block relative aspect-16/10 overflow-hidden ${
                    isDark ? "bg-[#0D0D0F]" : "bg-black/5"
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  {isDark ? (
                    <BlobCornerCutout
                      position="top-left"
                      bgColorClass="text-[#141518]"
                      surfaceClass="bg-[#141518]"
                      className="!pb-2.5 !pr-3.5 lg:!pb-3 lg:!pr-4"
                    >
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#CBFC6B]" />
                        {project.category}
                      </span>
                    </BlobCornerCutout>
                  ) : (
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-black/70 text-white backdrop-blur-md border border-white/20">
                        {project.category}
                      </span>
                    </div>
                  )}
                </Link>

                <div className="p-6 sm:p-8">
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.15em] block mb-2 ${
                      isDark ? "text-neutral-400" : "text-[#1B1411]/50"
                    }`}
                  >
                    {project.clientName}
                  </span>
                  <h3
                    className={`text-xl font-semibold tracking-tight mb-3 transition-colors leading-snug [font-family:'Host_Grotesk',sans-serif] ${
                      isDark ? "text-white" : "text-[#1B1411]"
                    }`}
                  >
                    <Link href={`/work/${project.slug}`}>
                      {project.title.split(":")[0]}
                    </Link>
                  </h3>
                  <p
                    className={`text-xs sm:text-sm font-normal leading-relaxed mb-6 line-clamp-3 ${
                      isDark ? "text-neutral-300" : "text-[#1B1411]/70"
                    }`}
                  >
                    {project.cardOverview}
                  </p>
                </div>
              </div>

              {/* Metrics Bar */}
              <div
                className={`px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t flex items-center justify-between ${
                  isDark
                    ? "border-white/10 bg-[#0E0F10]/60"
                    : "border-black/5 bg-[#FAF5F0]"
                }`}
              >
                <div>
                  <span
                    className={`text-xl font-bold tracking-tight block ${
                      isDark ? "text-[#CBFC6B]" : "text-[#1B1411]"
                    }`}
                  >
                    {project.metrics[0]?.value}
                  </span>
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider block ${
                      isDark ? "text-neutral-400" : "text-[#1B1411]/50"
                    }`}
                  >
                    {project.metrics[0]?.label}
                  </span>
                </div>

                <Link
                  href={`/work/${project.slug}`}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    isDark ? "text-white" : "text-[#1B1411]"
                  }`}
                >
                  <span>Case study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
