import type { Metadata } from "next";
import { BlogSmarterDecisionsWithAutomatedDataInsights } from "@/components/BlogSmarterDecisionsWithAutomatedDataInsights";
import { siteAssetUrl, siteJsonLd, siteUrl } from "@/config/site";
import { MotionRuntime } from "@/ui/MotionRuntime";
import {
  motionDefinitions,
  interactionDefinitions,
} from "@/components/BlogSmarterDecisionsWithAutomatedDataInsights/BlogSmarterDecisionsWithAutomatedDataInsights/BlogSmarterDecisionsWithAutomatedDataInsights.motion";

const structuredData = [];

export const metadata: Metadata = {
  title: "Smarter Decisions with Automated Data Insights - My Framer Site",
  description:
    "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
  alternates: { canonical: siteUrl("/blog/smarter-decisions-with-automated-data-insights") },
  openGraph: {
    title: "Smarter Decisions with Automated Data Insights - My Framer Site",
    description:
      "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
    url: siteUrl("/blog/smarter-decisions-with-automated-data-insights"),
    images: [
      siteAssetUrl(
        "https://framerusercontent.com/images/VtSULQ70AOr8JCh1UG0dIza7qM.png?width=1200&height=600",
      ),
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Smarter Decisions with Automated Data Insights - My Framer Site",
    description:
      "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
    images: [
      siteAssetUrl(
        "https://framerusercontent.com/images/VtSULQ70AOr8JCh1UG0dIza7qM.png?width=1200&height=600",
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
      <BlogSmarterDecisionsWithAutomatedDataInsights />
      <MotionRuntime definitions={motionDefinitions} interactions={interactionDefinitions} />
    </>
  );
}
