"use client";

import { useEffect } from "react";

/**
 * Fades sections in as they scroll into view. Content is fully visible in the
 * server-rendered HTML; only elements below the fold are hidden once JS runs,
 * so nothing flashes and nothing is lost without JavaScript.
 */
export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const fold = window.innerHeight * 0.92;
    targets.forEach((element) => {
      if (element.getBoundingClientRect().top < fold) element.classList.add("is-visible");
    });
    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    targets.filter((element) => !element.classList.contains("is-visible")).forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
