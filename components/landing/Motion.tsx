"use client";
/*
 * Page motion: scroll reveal ([data-reveal]), pointer tilt ([data-tilt]) and a cursor
 * spotlight on cards (.card). State lives in data attributes, not classes, so React
 * re-renders never wipe it. Does nothing under reduced motion.
 */
import { useEffect } from "react";

export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups: (() => void)[] = [];

    // Scroll reveal, staggered among siblings that reveal together.
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const vh = innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.92) return; // already on screen
      const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => (c as HTMLElement).dataset.reveal !== undefined) : [];
      el.style.setProperty("--rv-i", String(Math.max(0, sibs.indexOf(el))));
      el.dataset.reveal = "out";
    });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.reveal = "in";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );
    els.filter((el) => el.dataset.reveal === "out").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      // Pointer tilt: a few degrees of 3D toward the cursor.
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const max = el.classList.contains("stage") ? 4 : 6;
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          el.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
          el.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
          el.dataset.tilt = "on";
        };
        const leave = () => {
          el.style.setProperty("--ry", "0deg");
          el.style.setProperty("--rx", "0deg");
          el.dataset.tilt = "off";
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });

      // Cursor spotlight on cards.
      document.querySelectorAll<HTMLElement>(".card").forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${e.clientX - r.left}px`);
          el.style.setProperty("--my", `${e.clientY - r.top}px`);
        };
        el.addEventListener("pointermove", move);
        cleanups.push(() => el.removeEventListener("pointermove", move));
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);
  return null;
}
