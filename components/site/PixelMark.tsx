"use client";
/* The Busbar symbol sampled onto a grid of squares, in the manner of voltagent.dev's
   closing panel. The mark glows lime, a brightness wave rolls through it, and the
   pixels around it catch the light. */
import { useEffect, useRef } from "react";

const CELL = 10;
const GAP = 2;

export default function PixelMark() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mask: Float32Array = new Float32Array(0);
    let cols = 0;
    let rows = 0;
    let frame = 0;
    let visible = false;

    const glyph = new Image();
    glyph.src = "/brand/busbar-symbol-dark.svg";

    const build = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.floor(w / CELL);
      rows = Math.floor(h / CELL);
      // Rasterise the symbol at one pixel per cell, centred, about 70% of the short side.
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const o = off.getContext("2d");
      mask = new Float32Array(cols * rows);
      if (!o || !glyph.complete) return;
      const size = Math.min(cols, rows) * 1.05;
      o.drawImage(glyph, (cols - size) / 2, (rows - size) / 2, size, size);
      const px = o.getImageData(0, 0, cols, rows).data;
      for (let i = 0; i < cols * rows; i++) mask[i] = px[i * 4 + 3] / 255;
    };

    // Halo: cells next to the mark, so the glow reads as light spilling from it.
    const near = (x: number, y: number) => {
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        const xx = x + dx, yy = y + dy;
        if (xx >= 0 && yy >= 0 && xx < cols && yy < rows && mask[yy * cols + xx] > 0.35) return 1 - Math.hypot(dx, dy) / 3;
      }
      return 0;
    };
    const hash = (x: number, y: number) => {
      const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return v - Math.floor(v);
    };

    const draw = (t: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const ox = (w - cols * CELL) / 2;
      const oy = (h - rows * CELL) / 2;
      const s = t / 1000;
      const breathe = 0.5 + 0.5 * Math.sin(s * 1.6);
      // 1. the grid
      ctx.shadowBlur = 0;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (mask[y * cols + x] > 0.35) continue;
          const halo = near(x, y);
          const twinkle = halo > 0 && hash(x, y) > 0.82 ? Math.max(0, Math.sin(s * 2.2 + hash(y, x) * 12)) : 0;
          ctx.fillStyle = halo > 0
            ? `rgba(163,230,53,${0.05 + halo * (0.1 + 0.08 * breathe) + twinkle * 0.35})`
            : "rgba(148,163,184,0.07)";
          ctx.fillRect(ox + x * CELL, oy + y * CELL, CELL - GAP, CELL - GAP);
        }
      }
      // 2. the mark: lime pixels, a brightness wave rolling through, glowing
      ctx.shadowColor = "rgba(163,230,53,0.85)";
      ctx.shadowBlur = 10 + 8 * breathe;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (mask[y * cols + x] <= 0.35) continue;
          const wave = 0.5 + 0.5 * Math.sin(x * 0.45 - y * 0.25 - s * 3);
          const a = 0.62 + 0.38 * wave;
          ctx.fillStyle = `rgba(${Math.round(163 + 60 * wave)},${Math.round(230 + 20 * wave)},${Math.round(53 + 120 * wave)},${a})`;
          ctx.fillRect(ox + x * CELL, oy + y * CELL, CELL - GAP, CELL - GAP);
        }
      }
      ctx.shadowBlur = 0;
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const start = () => { build(); draw(1800); };

    glyph.onload = start;
    const sizer = new ResizeObserver(start);
    sizer.observe(canvas);
    const seen = new IntersectionObserver(([e]) => {
      if (still || e.isIntersecting === visible) return;
      visible = e.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(loop);
    });
    seen.observe(canvas);
    return () => { cancelAnimationFrame(frame); sizer.disconnect(); seen.disconnect(); };
  }, []);

  return <canvas ref={ref} className="pixel" aria-hidden="true" />;
}
