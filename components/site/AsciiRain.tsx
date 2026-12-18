"use client";
/* Slow falling-character field behind the "single binary" band. A fixed character grid;
   each column carries one faint trail moving down. Every frame clears the whole bitmap and
   draws on whole pixels, so nothing smears. Pauses off screen and for reduced motion. */
import { useEffect, useRef } from "react";

const GLYPHS = "#%3>+=*:-.";
const CELL = 22;

export default function AsciiRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(Math.round(window.devicePixelRatio || 1), 2);
    const pick = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

    type Trail = { head: number; speed: number; len: number; lime: boolean };
    let w = 0, h = 0, cols = 0, rows = 0;
    let grid: string[][] = [];
    let trails: Trail[] = [];
    let raf = 0, running = false, last = 0;

    const reset = (t: Trail, fromTop: boolean) => {
      t.len = 4 + ((Math.random() * 8) | 0);
      t.speed = 0.6 + Math.random() * 1.1; // rows per second
      t.head = fromTop ? -Math.random() * rows * 0.8 : Math.random() * (rows + t.len);
      t.lime = Math.random() < 0.07;
    };

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const nw = Math.round(r.width), nh = Math.round(r.height);
      if (nw === w && nh === h) return false;
      w = nw; h = nh;
      canvas.width = w * dpr; canvas.height = h * dpr;
      cols = Math.ceil(w / CELL); rows = Math.ceil(h / CELL);
      grid = Array.from({ length: cols }, () => Array.from({ length: rows }, pick));
      trails = Array.from({ length: cols }, () => { const t = { head: 0, speed: 0, len: 0, lime: false }; reset(t, false); return t; });
      return true;
    };

    const draw = (dt: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = "12px 'IBM Plex Mono', ui-monospace, monospace";
      ctx.textBaseline = "top";
      for (let c = 0; c < cols; c++) {
        const t = trails[c];
        t.head += t.speed * dt;
        if (t.head - t.len > rows) reset(t, true);
        const top = Math.floor(t.head);
        for (let k = 0; k < t.len; k++) {
          const r = top - k;
          if (r < 0 || r >= rows) continue;
          if (Math.random() < 0.004) grid[c][r] = pick();
          const a = (1 - k / t.len) * (t.lime ? 0.6 : 0.3);
          ctx.fillStyle = t.lime ? `rgba(163,230,53,${a.toFixed(3)})` : `rgba(148,163,184,${a.toFixed(3)})`;
          ctx.fillText(grid[c][r], c * CELL + 6, r * CELL + 4);
        }
      }
    };

    const loop = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      draw(dt);
      if (running) raf = requestAnimationFrame(loop);
    };
    const start = () => { if (running || reduced) return; running = true; last = 0; raf = requestAnimationFrame(loop); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    size();
    draw(0);
    const ro = new ResizeObserver(() => { if (size()) draw(0); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(canvas);
    return () => { stop(); ro.disconnect(); io.disconnect(); };
  }, []);

  return <canvas ref={ref} className="ascii-rain" aria-hidden="true" />;
}
