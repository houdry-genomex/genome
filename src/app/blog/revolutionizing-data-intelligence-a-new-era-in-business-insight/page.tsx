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
    "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
  alternates: {
    canonical: siteUrl("/blog/revolutionizing-data-intelligence-a-new-era-in-business-insight"),
  },
  openGraph: {
    title: "Revolutionizing Data Intelligence: A New Era in Business Insight - My Framer Site",
    description:
      "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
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
      "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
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
