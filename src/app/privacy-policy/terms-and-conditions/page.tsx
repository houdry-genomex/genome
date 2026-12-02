import type { Metadata } from "next";
import { PrivacyPolicyTermsAndConditions } from "@/components/PrivacyPolicyTermsAndConditions";
import { siteAssetUrl, siteJsonLd, siteUrl } from "@/config/site";
import { MotionRuntime } from "@/ui/MotionRuntime";
import {
  motionDefinitions,
  interactionDefinitions,
} from "@/components/PrivacyPolicyTermsAndConditions/PrivacyPolicyTermsAndConditions/PrivacyPolicyTermsAndConditions.motion";

const structuredData = [];

export const metadata: Metadata = {
  title: "COSMOQ - Automation and AI Agent Template",
  description:
    "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
  alternates: { canonical: siteUrl("/privacy-policy/terms-and-conditions") },
  openGraph: {
    title: "COSMOQ - Automation and AI Agent Template",
    description:
      "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
    url: siteUrl("/privacy-policy/terms-and-conditions"),
    images: [siteAssetUrl("https://framerusercontent.com/assets/LaGEDiVbTeEg75rIXlNKdeL8x4.png")],
  },
  twitter: {
    card: "summary_large_image",
    title: "COSMOQ - Automation and AI Agent Template",
    description:
      "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
    images: [siteAssetUrl("https://framerusercontent.com/assets/LaGEDiVbTeEg75rIXlNKdeL8x4.png")],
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
      <PrivacyPolicyTermsAndConditions />
      <MotionRuntime definitions={motionDefinitions} interactions={interactionDefinitions} />
    </>
  );
}
