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
    "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
  alternates: { canonical: siteUrl("/ai-solutions/ai-for-process") },
  openGraph: {
    title: "AI for Process - My Framer Site",
    description:
      "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
    url: siteUrl("/ai-solutions/ai-for-process"),
    images: [siteAssetUrl("https://framerusercontent.com/assets/LaGEDiVbTeEg75rIXlNKdeL8x4.png")],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI for Process - My Framer Site",
    description:
      "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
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
