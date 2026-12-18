"use client";
/*
 * Ports of getbusbar.com's inline page scripts. The landing markup is static (server-rendered),
 * so these effects toggle classes on it exactly like the originals did.
 */
import { useEffect } from "react";

export default function Behaviors() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const cleanups: (() => void)[] = [];

    // Nav dropdowns: hover opens them on desktop (CSS); click/tap toggles, Escape or outside click closes.
    const dds = Array.from(document.querySelectorAll<HTMLElement>(".nav-dd"));
    const closeDds = (except?: HTMLElement) => dds.forEach((d) => {
      if (d === except) return;
      d.classList.remove("open");
      d.querySelector(".dd-btn")?.setAttribute("aria-expanded", "false");
    });
    const onDdClick = (e: Event) => {
      const t = e.target as Element;
      const b = t.closest(".dd-btn");
      if (b) {
        const d = b.closest<HTMLElement>(".nav-dd")!;
        const open = !d.classList.contains("open");
        closeDds(d);
        d.classList.toggle("open", open);
        b.setAttribute("aria-expanded", String(open));
      } else if (!t.closest(".dd-panel")) closeDds();
    };
    const onDdKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeDds(); };
    document.addEventListener("click", onDdClick);
    document.addEventListener("keydown", onDdKey);
    cleanups.push(() => { document.removeEventListener("click", onDdClick); document.removeEventListener("keydown", onDdKey); });

    // Mobile hamburger: toggle the nav dropdown; close on link tap or Escape.
    const btn = document.querySelector<HTMLButtonElement>(".nav-toggle");
    const links = document.getElementById("nav-links");
    if (btn && links) {
      const setOpen = (open: boolean) => {
        links.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", String(open));
      };
      const onBtn = () => setOpen(btn.getAttribute("aria-expanded") !== "true");
      const onLinks = (e: Event) => { if ((e.target as Element).closest("a")) setOpen(false); };
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
      btn.addEventListener("click", onBtn);
      links.addEventListener("click", onLinks);
      document.addEventListener("keydown", onKey);
      cleanups.push(() => {
        btn.removeEventListener("click", onBtn);
        links.removeEventListener("click", onLinks);
        document.removeEventListener("keydown", onKey);
      });
    }

    // GitHub star count (the live site uses a same-origin /api/stars worker).
    const star = document.querySelector(".star-link .star-count");
    if (star) {
      fetch("https://api.github.com/repos/GetBusbar/busbar")
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          const n = d?.stargazers_count;
          if (typeof n !== "number") return;
          const label = n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n);
          document.querySelectorAll(".star-link [data-star-count]").forEach((el) => (el.textContent = label));
          star.removeAttribute("hidden");
        })
        .catch(() => {});
    }

    // Hero stat rotator: metrics between each vs-claim, 4s per frame.
    const rot = document.getElementById("hs-rot");
    if (rot && !reduced.matches) {
      const frames = Array.from(rot.querySelectorAll(".hs-frame"));
      if (frames.length > 1) {
        const seq: Element[] = [];
        if (rot.dataset.seq === "cycle") seq.push(...frames);
        else for (let f = 1; f < frames.length; f++) seq.push(frames[0], frames[f]);
        let i = 0;
        const t = setInterval(() => {
          seq[i].classList.remove("on");
          i = (i + 1) % seq.length;
          seq[i].classList.add("on");
        }, 4000);
        cleanups.push(() => clearInterval(t));
      }
    }

    // Adopt carousel: random start, 15s per slide, pauses on hover/focus.
    const adopt = document.getElementById("adopt");
    const copy = Array.from(document.querySelectorAll("[data-adopt-copy]"));
    const code = Array.from(document.querySelectorAll("[data-adopt-code]"));
    if (adopt && copy.length) {
      let cur = 0;
      let timer: ReturnType<typeof setInterval> | null = null;
      const show = (n: number) => {
        cur = n;
        copy.forEach((el, d) => el.classList.toggle("is-active", d === n));
        code.forEach((el, d) => el.classList.toggle("is-active", d === n));
        adopt.querySelectorAll<HTMLButtonElement>("[data-adopt-dot]").forEach((el, d) => el.setAttribute("aria-current", String(d === n)));
      };
      const stop = () => { if (timer !== null) { clearInterval(timer); timer = null; } };
      const start = () => { if (!reduced.matches && timer === null) timer = setInterval(() => show((cur + 1) % copy.length), 15000); };
      const onOut = (e: FocusEvent) => { if (!adopt.contains(e.relatedTarget as Node)) start(); };
      const onDot = (e: Event) => {
        const b = (e.target as Element).closest<HTMLElement>("[data-adopt-dot]");
        if (b) show(Number(b.dataset.adoptDot));
      };
      adopt.addEventListener("mouseenter", stop);
      adopt.addEventListener("mouseleave", start);
      adopt.addEventListener("focusin", stop);
      adopt.addEventListener("focusout", onOut);
      adopt.addEventListener("click", onDot);
      show(Math.floor(Math.random() * copy.length));
      start();
      cleanups.push(() => {
        stop();
        adopt.removeEventListener("mouseenter", stop);
        adopt.removeEventListener("mouseleave", start);
        adopt.removeEventListener("focusin", stop);
        adopt.removeEventListener("focusout", onOut);
        adopt.removeEventListener("click", onDot);
      });
    }

    // Route diagram: light a random different lane every 2.5s.
    const outs = [0, 1, 2].map((i) => document.getElementById(`route-out-${i}`));
    const nodes = [0, 1, 2].map((i) => document.getElementById(`route-node-${i}`));
    if (outs[0] && nodes[0]) {
      let last = -1;
      const pick = () => {
        let e = Math.floor(Math.random() * 3);
        while (e === last) e = Math.floor(Math.random() * 3);
        outs.forEach((o, n) => o?.classList.toggle("is-active", n === e));
        nodes.forEach((o, n) => o?.classList.toggle("is-active", n === e));
        last = e;
      };
      pick();
      if (!reduced.matches) {
        const t = setInterval(pick, 2500);
        cleanups.push(() => clearInterval(t));
      }
    }

    // Copy buttons on code blocks (added by polish).
    const onCopy = (e: Event) => {
      const b = (e.target as Element).closest<HTMLButtonElement>("[data-copy]");
      if (!b) return;
      const pre = b.closest("[data-codebox], .code-card, .qs-block")?.querySelector("pre");
      if (!pre) return;
      const text = (pre.textContent || "")
        .split("\n")
        .filter((l) => !l.trimStart().startsWith("- "))
        .map((l) => l.replace(/^\+ ?/, "").replace(/^\$ /, ""))
        .join("\n")
        .trim();
      navigator.clipboard?.writeText(text);
      b.dataset.done = "";
      const icon = b.classList.contains("copy-ico");
      if (!icon) b.textContent = "Copied";
      setTimeout(() => { delete b.dataset.done; if (!icon) b.textContent = "Copy"; }, 1400);
    };
    document.addEventListener("click", onCopy);
    cleanups.push(() => document.removeEventListener("click", onCopy));

    return () => cleanups.forEach((c) => c());
  }, []);

  return null;
}
