import type { Metadata } from "next";
import { BlogRealTimeDataTrackingDrivingImmediateBusinessImpact } from "@/components/BlogRealTimeDataTrackingDrivingImmediateBusinessImpact";
import { siteAssetUrl, siteJsonLd, siteUrl } from "@/config/site";
import { MotionRuntime } from "@/ui/MotionRuntime";
import {
  motionDefinitions,
  interactionDefinitions,
} from "@/components/BlogRealTimeDataTrackingDrivingImmediateBusinessImpact/BlogRealTimeDataTrackingDrivingImmediateBusinessImpact/BlogRealTimeDataTrackingDrivingImmediateBusinessImpact.motion";

const structuredData = [];

export const metadata: Metadata = {
  title: "Real-Time Data Tracking: Driving Immediate Business Impact - My Framer Site",
  description:
    "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
  alternates: {
    canonical: siteUrl("/blog/real-time-data-tracking-driving-immediate-business-impact"),
  },
  openGraph: {
    title: "Real-Time Data Tracking: Driving Immediate Business Impact - My Framer Site",
    description:
      "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
    url: siteUrl("/blog/real-time-data-tracking-driving-immediate-business-impact"),
    images: [
      siteAssetUrl(
        "https://framerusercontent.com/images/8zl7vpvsE1HJX4aUQrkqc4Uong.png?width=1200&height=552",
      ),
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real-Time Data Tracking: Driving Immediate Business Impact - My Framer Site",
    description:
      "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
    images: [
      siteAssetUrl(
        "https://framerusercontent.com/images/8zl7vpvsE1HJX4aUQrkqc4Uong.png?width=1200&height=552",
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
      <BlogRealTimeDataTrackingDrivingImmediateBusinessImpact />
      <MotionRuntime definitions={motionDefinitions} interactions={interactionDefinitions} />
    </>
  );
}
