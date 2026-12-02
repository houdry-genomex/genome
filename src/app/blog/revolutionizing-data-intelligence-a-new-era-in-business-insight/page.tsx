import type { Metadata } from "next";
import { BlogRevolutionizingDataIntelligenceANewEraInBusinessInsight } from "@/components/BlogRevolutionizingDataIntelligenceANewEraInBusinessInsight";
import { siteAssetUrl, siteJsonLd, siteUrl } from "@/config/site";
import { MotionRuntime } from "@/ui/MotionRuntime";
import {
  motionDefinitions,
  interactionDefinitions,
} from "@/components/BlogRevolutionizingDataIntelligenceANewEraInBusinessInsight/BlogRevolutionizingDataIntelligenceANewEraInBusinessInsight/BlogRevolutionizingDataIntelligenceANewEraInBusinessInsight.motion";

const structuredData = [];

export const metadata: Metadata = {
  title: "Revolutionizing Data Intelligence: A New Era in Business Insight - My Framer Site",
  description:
    "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
  alternates: {
    canonical: siteUrl("/blog/revolutionizing-data-intelligence-a-new-era-in-business-insight"),
  },
  openGraph: {
    title: "Revolutionizing Data Intelligence: A New Era in Business Insight - My Framer Site",
    description:
      "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
    url: siteUrl("/blog/revolutionizing-data-intelligence-a-new-era-in-business-insight"),
    images: [
      siteAssetUrl(
        "https://framerusercontent.com/images/QomjkXg3gg6rKy2NPac6PJaPdgI.png?width=1200&height=904",
      ),
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Revolutionizing Data Intelligence: A New Era in Business Insight - My Framer Site",
    description:
      "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
    images: [
      siteAssetUrl(
        "https://framerusercontent.com/images/QomjkXg3gg6rKy2NPac6PJaPdgI.png?width=1200&height=904",
      ),
    ],
  },
};

export default function Page() {
  return (
    <>
      {structuredData.map((value, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: siteJsonLd(value) }}
        />
      ))}
      <BlogRevolutionizingDataIntelligenceANewEraInBusinessInsight />
      <MotionRuntime definitions={motionDefinitions} interactions={interactionDefinitions} />
    </>
  );
}
