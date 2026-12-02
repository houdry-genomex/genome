import type { Metadata } from "next";
import { BlogBreakingDownDataSilosUnlockingTrueBusinessPotential } from "@/components/BlogBreakingDownDataSilosUnlockingTrueBusinessPotential";
import { siteAssetUrl, siteJsonLd, siteUrl } from "@/config/site";
import { MotionRuntime } from "@/ui/MotionRuntime";
import {
  motionDefinitions,
  interactionDefinitions,
} from "@/components/BlogBreakingDownDataSilosUnlockingTrueBusinessPotential/BlogBreakingDownDataSilosUnlockingTrueBusinessPotential/BlogBreakingDownDataSilosUnlockingTrueBusinessPotential.motion";

const structuredData = [];

export const metadata: Metadata = {
  title: "Breaking Down Data Silos: Unlocking True Business Potential - My Framer Site",
  description:
    "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
  alternates: {
    canonical: siteUrl("/blog/breaking-down-data-silos-unlocking-true-business-potential"),
  },
  openGraph: {
    title: "Breaking Down Data Silos: Unlocking True Business Potential - My Framer Site",
    description:
      "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
    url: siteUrl("/blog/breaking-down-data-silos-unlocking-true-business-potential"),
    images: [
      siteAssetUrl(
        "https://framerusercontent.com/images/j5qTKLjJztSbNI7CNx1yBnVeTg.png?width=1200&height=678",
      ),
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Breaking Down Data Silos: Unlocking True Business Potential - My Framer Site",
    description:
      "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
    images: [
      siteAssetUrl(
        "https://framerusercontent.com/images/j5qTKLjJztSbNI7CNx1yBnVeTg.png?width=1200&height=678",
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
      <BlogBreakingDownDataSilosUnlockingTrueBusinessPotential />
      <MotionRuntime definitions={motionDefinitions} interactions={interactionDefinitions} />
    </>
  );
}
