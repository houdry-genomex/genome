"use client";

import { useEffect } from "react";

export function GenomeEnhancements() {
  useEffect(() => {
    let cleanup = () => {};

    void (async () => {
      const [{ gsap }, { ScrollTrigger }, { ScrollSmoother }, { SplitText }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/ScrollSmoother"),
        import("gsap/SplitText"),
      ]);

      gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const context = gsap.context(() => {
        if (!reduceMotion) {
          gsap.to("[data-genome-logo]", {
            x: 24,
            duration: 1.8,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        }
      });

      const copy = document.querySelector<HTMLElement>(".genome-scroll-copy");
      const split = copy ? new SplitText(copy, { type: "lines", linesClass: "genome-copy-line" }) : null;

      if (split && !reduceMotion) {
        split.lines.forEach((line) => {
          gsap.fromTo(
            line,
            { color: "#686868" },
            {
              color: "#ffffff",
              ease: "none",
              scrollTrigger: {
                trigger: line,
                scrub: 1,
                start: "top 72%",
                end: "bottom 42%",
              },
            },
          );
        });
      }

      const smoother = reduceMotion
        ? null
        : ScrollSmoother.create({
            wrapper: "#smooth-wrapper",
            content: "#smooth-content",
            smooth: 2,
            effects: true,
            normalizeScroll: true,
          });

      ScrollTrigger.refresh();
      cleanup = () => {
        smoother?.kill();
        split?.revert();
        context.revert();
      };
    })();

    return () => cleanup();
  }, []);

  return null;
}
