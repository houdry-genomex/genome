import type { Metadata } from "next";
import { AiSolutionsAiForProcess } from "@/components/AiSolutionsAiForProcess";
import { siteAssetUrl, siteJsonLd, siteUrl } from "@/config/site";
import { MotionRuntime } from "@/ui/MotionRuntime";
import {
  motionDefinitions,
  interactionDefinitions,
} from "@/components/AiSolutionsAiForProcess/AiSolutionsAiForProcess/AiSolutionsAiForProcess.motion";

const structuredData = [];

export const metadata: Metadata = {
  title: "AI for Process - My Framer Site",
  description:
    "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
  alternates: { canonical: siteUrl("/ai-solutions/ai-for-process") },
  openGraph: {
    title: "AI for Process - My Framer Site",
    description:
      "COSMOQ is a modern Framer template built for AI startups and enterprises. Launch fast, scale easily, and showcase your AI products, workflows, and services with clarity, style, and impact—all in one powerful, responsive design.",
    url: siteUrl("/ai-solutions/ai-for-process"),
    images: [siteAssetUrl("https://framerusercontent.com/assets/LaGEDiVbTeEg75rIXlNKdeL8x4.png")],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI for Process - My Framer Site",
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
      <AiSolutionsAiForProcess />
      <MotionRuntime definitions={motionDefinitions} interactions={interactionDefinitions} />
    </>
  );
}
