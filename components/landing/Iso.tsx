/* Isometric line-art kit: slabs, server stacks, wires and callouts drawn in one
 * projection so every illustration on the page shares the same look.
 * World axes: x runs right-down, y runs left-down, z runs up. */
import type { ReactNode } from "react";
import { logoPaths } from "./AiLogo";
import IsoSvg from "./IsoSvg";

const C = 0.8660254;
const S = 0.5;
type P3 = [number, number, number];

export const pt = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) * S - z];
const f = (n: number) => +n.toFixed(2);
const poly = (ps: P3[]) => ps.map((p) => pt(...p).map(f).join(",")).join(" ");

/* Matrices that map flat local drawing (u, v) onto a face. */
const topM = (x: number, y: number, z: number) => `matrix(${C} ${S} ${-C} ${S} ${f((x - y) * C)} ${f((x + y) * S - z)})`;
const frontM = (x: number, yFace: number, zTop: number) => `matrix(${C} ${S} 0 1 ${f((x - yFace) * C)} ${f((x + yFace) * S - zTop)})`;
const sideM = (xFace: number, y: number, d: number, zTop: number) =>
  `matrix(${C} ${-S} 0 1 ${f((xFace - y - d) * C)} ${f((xFace + y + d) * S - zTop)})`;

type Tone = "base" | "accent" | "core" | "ghost";

export function Slab({
  x, y, z = 0, w, d, h, tone = "base", id, className = "", top, front, side,
}: {
  x: number; y: number; z?: number; w: number; d: number; h: number; tone?: Tone; id?: string; className?: string;
  top?: ReactNode; front?: ReactNode; side?: ReactNode;
}) {
  const zt = z + h;
  return (
    <g className={`iso-slab iso-${tone} ${className}`} id={id}>
      <polygon className="f-l" points={poly([[x, y + d, zt], [x + w, y + d, zt], [x + w, y + d, z], [x, y + d, z]])} />
      <polygon className="f-r" points={poly([[x + w, y, zt], [x + w, y + d, zt], [x + w, y + d, z], [x + w, y, z]])} />
      <polygon className="f-t" points={poly([[x, y, zt], [x + w, y, zt], [x + w, y + d, zt], [x, y + d, zt]])} />
      {front && <g transform={frontM(x, y + d, zt)}>{front}</g>}
      {side && <g transform={sideM(x + w, y, d, zt)}>{side}</g>}
      {top && <g transform={topM(x, y, zt)}>{top}</g>}
    </g>
  );
}

/* A provider/model logo laid flat on a top face, centred in a w×d area. */
export function FlatLogo({ name, w, d, size = 18 }: { name: string; w: number; d: number; size?: number }) {
  const p = logoPaths[name];
  const k = size / 24;
  if (!p) return <circle className="iso-logo" data-p={name} cx={w / 2} cy={d / 2} r={size / 5} />;
  return <path className="iso-logo" data-p={name} d={p} transform={`translate(${f(w / 2 - size / 2)} ${f(d / 2 - size / 2)}) scale(${f(k)})`} />;
}

/* Server rack: stacked units with vent lines on the front, logo on top. */
export function Stack({
  x, y, w = 46, d = 46, units = 3, uh = 12, gap = 4, logo, id, accentTop = false,
}: { x: number; y: number; w?: number; d?: number; units?: number; uh?: number; gap?: number; logo?: string; id?: string; accentTop?: boolean }) {
  const vents = (
    <g className="iso-detail">
      <line x1={7} y1={uh / 2} x2={19} y2={uh / 2} />
      <line x1={23} y1={uh / 2} x2={29} y2={uh / 2} />
      <circle cx={w - 7} cy={uh / 2} r={1.6} />
    </g>
  );
  return (
    <g className="iso-stack" id={id}>
      {Array.from({ length: units }, (_, i) => {
        const last = i === units - 1;
        return (
          <Slab
            key={i} x={x} y={y} z={i * (uh + gap)} w={w} d={d} h={uh}
            tone={last && accentTop ? "accent" : "base"} className={last ? "iso-top-unit" : ""}
            front={vents}
            top={last && logo ? <FlatLogo name={logo} w={w} d={d} /> : undefined}
          />
        );
      })}
    </g>
  );
}

/* The Busbar core: lime block with fins and the mark on top. */
export function Core({ x, y, w = 64, d = 64, h = 40 }: { x: number; y: number; w?: number; d?: number; h?: number }) {
  const fins = (len: number) => (
    <g className="iso-fins">
      {Array.from({ length: Math.floor((len - 8) / 6) }, (_, i) => (
        <line key={i} x1={7 + i * 6} y1={6} x2={7 + i * 6} y2={h - 6} />
      ))}
    </g>
  );
  const m = 30;
  return (
    <g className="iso-core">
      <Slab x={x - 6} y={y - 6} z={0} w={w + 12} d={d + 12} h={5} tone="base" />
      <Slab
        x={x} y={y} z={5} w={w} d={d} h={h} tone="core" front={fins(w)} side={fins(d)}
        top={<image href="/brand/busbar-mark-dark.svg" x={w / 2 - m / 2} y={d / 2 - m / 2} width={m} height={m} />}
      />
    </g>
  );
}

/* Orthogonal wire on a plane, with ports at both ends. */
export function Wire({ pts, id, live = false, delay = 0 }: { pts: P3[]; id?: string; live?: boolean; delay?: number }) {
  const s = pts.map((p) => pt(...p).map(f));
  const dPath = s.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
  const a = s[0];
  const b = s[s.length - 1];
  return (
    <g className={`iso-wire${live ? " is-live" : ""}`} id={id}>
      <path className="w-base" d={dPath} />
      <path className="w-flow" d={dPath} style={{ animationDelay: `${delay}s` }} />
      <circle className="w-port" cx={a[0]} cy={a[1]} r={2.4} />
      <circle className="w-port" cx={b[0]} cy={b[1]} r={2.4} />
    </g>
  );
}

/* Leader-line label: square tick at the anchor, rule up, caption on top. */
export function Callout({
  at, up = 34, text, sub, align = "start", accent = false,
}: { at: P3; up?: number; text: string; sub?: string; align?: "start" | "end" | "middle"; accent?: boolean }) {
  const [ax, ay] = pt(...at);
  const ty = ay - up;
  return (
    <g className={`iso-callout${accent ? " is-accent" : ""}`}>
      <rect x={f(ax - 2)} y={f(ay - 2)} width={4} height={4} />
      {up >= 0 ? (
        <>
          <line x1={f(ax)} y1={f(ay - 2)} x2={f(ax)} y2={f(ty + 3)} />
          <text x={f(ax)} y={f(ty - (sub ? 9 : 0))} textAnchor={align}>{text}</text>
          {sub && <text className="sub" x={f(ax)} y={f(ty)} textAnchor={align}>{sub}</text>}
        </>
      ) : (
        /* Downward label: the leader stops above the text instead of running through it. */
        <>
          <line x1={f(ax)} y1={f(ay + 2)} x2={f(ax)} y2={f(ty - 3)} />
          <text x={f(ax)} y={f(ty + 8)} textAnchor={align}>{text}</text>
          {sub && <text className="sub" x={f(ax)} y={f(ty + 17)} textAnchor={align}>{sub}</text>}
        </>
      )}
    </g>
  );
}

export function IsoFigure({ viewBox, label, children, className = "", fit = false }: { viewBox: string; label: string; children: ReactNode; className?: string; fit?: boolean }) {
  return (
    <figure className={`iso-figure ${className}`}>
      <IsoSvg viewBox={viewBox} label={label} frame={fit ? undefined : [484, 364]} pad={fit ? 18 : undefined}>{children}</IsoSvg>
    </figure>
  );
}
