"use client";
/* SVG wrapper that frames its drawing tightly: after layout (and again when fonts
 * load or the viewport crosses the mobile breakpoint) the viewBox is fitted to
 * the drawing's real bounds, labels included, with even padding on every side. */
import { useEffect, useRef, type ReactNode } from "react";

/* frame: a shared [width, height] so every figure renders at the same scale,
 * centred; without it the viewBox hugs the drawing with `pad` all round. */
export default function IsoSvg({ viewBox, label, pad = 14, frame, children }: { viewBox: string; label: string; pad?: number; frame?: [number, number]; children: ReactNode }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const mq = window.matchMedia("(max-width: 700px)");
    const fit = () => {
      const b = svg.getBBox();
      if (!b.width || !b.height) return;
      // Phones: hug the drawing so it uses the full width; desktop: shared frame.
      const fr = frame && !mq.matches ? frame : null;
      const w = Math.max(fr ? fr[0] : 0, b.width + pad * 2);
      const h = Math.max(fr ? fr[1] : 0, b.height + pad * 2);
      const x = b.x + b.width / 2 - w / 2;
      const y = b.y + b.height / 2 - h / 2;
      svg.setAttribute("viewBox", `${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
    };
    fit();
    document.fonts?.ready.then(fit);
    mq.addEventListener("change", fit);
    return () => mq.removeEventListener("change", fit);
  }, [pad, frame?.[0], frame?.[1]]);
  // First paint already uses the shared frame size, centred on the authored viewBox.
  let initial = viewBox;
  if (frame) {
    const [vx, vy, vw, vh] = viewBox.split(/\s+/).map(Number);
    initial = `${vx + vw / 2 - frame[0] / 2} ${vy + vh / 2 - frame[1] / 2} ${frame[0]} ${frame[1]}`;
  }
  return (
    <svg ref={ref} viewBox={initial} role="img" aria-label={label}>
      {children}
    </svg>
  );
}
