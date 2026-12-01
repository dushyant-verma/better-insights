import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Sparkles, Layers, Cpu, TrendingUp, RefreshCw, Globe } from "lucide-react";
import { getAllServices } from "@/lib/data/services";
import { BlobButton } from "@/components/ui/BlobButton";

interface ServicesOverviewProps {
  id?: string;
}

const SERVICE_ICONS: Record<string, React.ElementType> = {
  "website-development": Globe,
  "crm-integrations": Layers,
  "ai-automation": Sparkles,
  "digital-growth": TrendingUp,
  "digital-transformation": RefreshCw,
  "technology-engineering": Cpu,
};

export function ServicesOverview({ id = "services-overview" }: ServicesOverviewProps) {
  const services = getAllServices();

  return (
    <section
      id={id}
      className="py-24 sm:py-32 bg-[#1A1B1E] text-white border-t border-white/10 select-none scroll-mt-20 [font-family:'Host_Grotesk',sans-serif]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-[#0F0F10] text-neutral-200">
              <span className="w-2 h-2 rounded-full bg-[#CBFC6B]" />
              Core capabilities
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold sm:font-bold tracking-[-0.03em] text-white leading-tight [font-family:'Host_Grotesk',sans-serif]">
            Comprehensive digital capabilities built for scale.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-400 font-light leading-relaxed">
            Each offering is engineered to solve specific operational friction, accelerate customer acquisition,
            and build durable digital infrastructure.
          </p>
        </div>

        {/* Editorial Stacked / Alternating Grid */}
        <div className="space-y-12 sm:space-y-16">
          {services.map((service, index) => {
            const Icon = SERVICE_ICONS[service.slug] || Sparkles;
            const isReversed = index % 2 === 1;

            return (
              <div
                key={service.id}
                className="bg-[#0F0F10] rounded-[1.75rem] p-6 sm:p-10 lg:p-12 transition-colors"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    isReversed ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content Column */}
                  <div className={`lg:col-span-7 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-xl bg-[#CBFC6B] text-[#111113] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-neutral-400">
                        {service.eyebrow}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white mb-4 [font-family:'Host_Grotesk',sans-serif]">
                      <Link
                        href={`/services/${service.slug}`}
                        className="hover:text-[#CBFC6B] transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h3>

                    <p className="text-sm sm:text-base text-neutral-400 leading-relaxed font-light mb-6 max-w-2xl">
                      {service.shortDesc}
                    </p>

                    {/* Capabilities Quick Highlights */}
                    <div className="mb-8 pt-6 border-t border-white/10">
                      <h4 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mb-3">
                        Key capabilities included:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {service.capabilities.slice(0, 4).map((cap) => (
                          <div key={cap.number} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-300">
                            <CheckCircle2 className="w-4 h-4 text-[#CBFC6B] shrink-0 mt-0.5" />
                            <span>{cap.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-wrap items-center gap-4">
                      <BlobButton
                        href={`/services/${service.slug}`}
                        size="sm"
                        variant="primary"
                        icon="arrow-up-right"
                      >
                        Explore service
                      </BlobButton>

                      <BlobButton
                        href={`/contact?service=${encodeURIComponent(service.contactServiceValue)}`}
                        size="sm"
                        variant="dark"
                        icon="arrow-up-right"
                      >
                        Request consultation
                      </BlobButton>
                    </div>
                  </div>

                  {/* Visual Asset Column */}
                  <div className={`lg:col-span-5 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="block group service-card-image-wrap rounded-2xl overflow-hidden bg-[#1A1B1E] aspect-4/3 sm:aspect-16/10 relative"
                    >
                      <Image
                        src={service.cardImage}
                        alt={`${service.title} architectural visualization`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-70 group-hover:opacity-45 transition-opacity" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                        <span className="text-xs font-medium uppercase tracking-wider bg-[#0F0F10]/85 backdrop-blur-md px-3 py-1 rounded-full text-neutral-200">
                          {service.categoryTag}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-[#CBFC6B] text-[#111113] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
