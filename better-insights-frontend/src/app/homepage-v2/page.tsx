import React from "react";
import type { Metadata } from "next";
import { HomepageV2 } from "@/components/home/HomepageV2";

export const metadata: Metadata = {
  title: "Better Insights — Better Marketing, Better ROI (v2)",
  description:
    "Better Insights delivers measurable business growth and high ROI through search engine optimization, paid advertising, web design, and digital consulting in Pune, India.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function HomepageV2Page() {
  return <HomepageV2 />;
}

