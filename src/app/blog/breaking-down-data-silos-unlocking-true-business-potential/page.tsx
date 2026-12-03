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
    "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
  alternates: {
    canonical: siteUrl("/blog/breaking-down-data-silos-unlocking-true-business-potential"),
  },
  openGraph: {
    title: "Breaking Down Data Silos: Unlocking True Business Potential - My Framer Site",
    description:
      "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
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
      "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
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
