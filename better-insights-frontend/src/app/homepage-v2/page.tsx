import React from "react";
import type { Metadata } from "next";
import { getPosts } from "@/lib/wordpress/api";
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

export const revalidate = 60;

export default async function HomepageV2Page() {
  const { posts } = await getPosts({ perPage: 3 });
  return <HomepageV2 posts={posts} />;
}
