import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { siteAssetUrl, siteJsonLd, siteUrl } from "@/config/site";
import { MotionRuntime } from "@/ui/MotionRuntime";
import {
  motionDefinitions,
  interactionDefinitions,
} from "@/components/Contact/Contact/Contact.motion";

const structuredData = [];

export const metadata: Metadata = {
  title: "Genome — Technology for Problems That Matter",
  description:
    "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
  alternates: { canonical: siteUrl("/contact") },
  openGraph: {
    title: "Genome — Technology for Problems That Matter",
    description:
      "Genome builds software, infrastructure, and intelligent systems across AI, developer tools, scientific computing, and healthcare technology.",
    url: siteUrl("/contact"),
    images: [siteAssetUrl("https://framerusercontent.com/assets/LaGEDiVbTeEg75rIXlNKdeL8x4.png")],
  },
  twitter: {
    card: "summary_large_image",
    title: "Genome — Technology for Problems That Matter",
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
      <Contact />
      <MotionRuntime definitions={motionDefinitions} interactions={interactionDefinitions} />
    </>
  );
}
