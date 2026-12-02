"use client";

import { useState } from "react";
import styles from "./GenomeFaq.module.css";

const faqs = [
  ["What is Genome?", "Genome is a technology company building software products and exploring research across AI, infrastructure, developer tools, and healthcare."],
  ["What is Genome's long-term mission?", "We want to contribute to solving cancer through technology. Our current work builds technical expertise, software products, and computational capabilities that can support that ambition."],
  ["What products has Genome built?", "Our work includes Houdry, a private AI infrastructure platform, alongside KindlyDeploy, WHIF IDE, and UNBUILT."],
  ["What is Houdry?", "Houdry helps teams deploy and operate AI models with greater privacy, control, and infrastructure flexibility."],
  ["Does Genome only work in AI?", "No. AI is one part of a broader practice spanning cloud infrastructure, developer tools, scientific computing, and healthcare technology."],
  ["Can I collaborate with Genome?", "Yes. We welcome thoughtful conversations with builders, researchers, and organizations working on difficult, meaningful problems."],
  ["Is Genome open to research partnerships?", "We are interested in long-term scientific and technical partnerships where our software and infrastructure capabilities can be useful."],
  ["How can I get in touch?", "Use the contact page to share your project, research idea, or collaboration proposal with the Genome team."],
] as const;

export function GenomeFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className={styles.wrap}>
      <p className={styles.eyebrow}>FAQ</p>
      <h2 className={styles.title}>Curious about Genome?</h2>
      <p className={styles.intro}>A few things about what we&apos;re building, why we&apos;re building it, and where we&apos;re headed.</p>
      <div className={styles.list}>
        {faqs.map(([question, answer], index) => {
          const isOpen = open === index;
          return (
            <div className={`${styles.item} ${isOpen ? styles.open : ""}`} key={question}>
              <button className={styles.question} type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : index)}>
                <span>{question}</span><span className={styles.icon} aria-hidden="true">+</span>
              </button>
              <div className={styles.answer}><div className={styles.answerInner}><p>{answer}</p></div></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
