import type { Metadata } from "next";
import { BlogPredictiveAnalyticsStayingAheadOfMarketTrends } from "@/components/BlogPredictiveAnalyticsStayingAheadOfMarketTrends";
import { siteAssetUrl, siteJsonLd, siteUrl } from "@/config/site";
import { MotionRuntime } from "@/ui/MotionRuntime";
import {
  motionDefinitions,
  interactionDefinitions,
} from "@/components/BlogPredictiveAnalyticsStayingAheadOfMarketTrends/BlogPredictiveAnalyticsStayingAheadOfMarketTrends/BlogPredictiveAnalyticsStayingAheadOfMarketTrends.motion";

const structuredData = [];

export const metadata: Metadata = {
  title: "Predictive Analytics: Staying Ahead of Market Trends - My Framer Site",
  description:
    "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
  alternates: { canonical: siteUrl("/blog/predictive-analytics-staying-ahead-of-market-trends") },
  openGraph: {
    title: "Predictive Analytics: Staying Ahead of Market Trends - My Framer Site",
    description:
      "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
    url: siteUrl("/blog/predictive-analytics-staying-ahead-of-market-trends"),
    images: [
      siteAssetUrl(
        "https://framerusercontent.com/images/eoun6TSlzgiGrR2ymIUIMLB16I.png?width=1200&height=904",
      ),
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Predictive Analytics: Staying Ahead of Market Trends - My Framer Site",
    description:
      "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
    images: [
      siteAssetUrl(
        "https://framerusercontent.com/images/eoun6TSlzgiGrR2ymIUIMLB16I.png?width=1200&height=904",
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
      <BlogPredictiveAnalyticsStayingAheadOfMarketTrends />
      <MotionRuntime definitions={motionDefinitions} interactions={interactionDefinitions} />
    </>
  );
}
