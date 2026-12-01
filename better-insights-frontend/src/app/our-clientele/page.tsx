import React from "react";
import { ClienteleHero } from "@/components/clientele/ClienteleHero";
import { ClienteleMarquee } from "@/components/clientele/ClienteleMarquee";
import { ClienteleDirectory } from "@/components/clientele/ClienteleDirectory";
import { ClienteleStories } from "@/components/clientele/ClienteleStories";
import { ClienteleApproach } from "@/components/clientele/ClienteleApproach";
import { ClienteleCTA } from "@/components/clientele/ClienteleCTA";
import "@/styles/clientele.css";

export default function OurClientelePage() {
  return (
    <main className="min-h-screen bg-[#0F0F10] text-white [font-family:'Host_Grotesk',sans-serif]">
      {/* 1. Hero Section */}
      <ClienteleHero />

      {/* 2. Client Logo Marquee Strip */}
      <ClienteleMarquee />

      {/* 3. Industry Directory with Interactive Filtering */}
      <ClienteleDirectory />

      {/* 4. Selected Client Stories & Case Study Links */}
      <ClienteleStories />

      {/* 5. Our Approach to Client Partnerships */}
      <ClienteleApproach />

      {/* 6. Closing Call to Action */}
      <ClienteleCTA />
    </main>
  );
}
