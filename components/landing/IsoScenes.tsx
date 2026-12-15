/* Section illustrations, all drawn with the isometric kit in ./Iso. */
import type { ReactNode } from "react";
import { Callout, Core, FlatLogo, IsoFigure, Slab, Stack, Wire } from "./Iso";
import IsoSvg from "./IsoSvg";

const lines = (w: number, rows: number[], x = 6) => (
  <g className="iso-detail">
    {rows.map((r, i) => (
      <line key={i} x1={x} y1={r} x2={w - x - (i % 2 ? 10 : 0)} y2={r} />
    ))}
  </g>
);

/* One endpoint: a request, Busbar, three provider lanes; the active lane cycles (Behaviors.tsx). */
export function IsoRoute() {
  const lanes = [
    { x: 236, y: -50, logo: "Anthropic" },
    { x: 322, y: 36, logo: "OpenAI" },
    { x: 408, y: 122, logo: "Gemini" },
  ];
  return (
    <IsoFigure viewBox="-112 -4 430 330" label="A request in any protocol enters Busbar, which picks the fastest of three provider lanes: Anthropic, OpenAI or Gemini.">
      <Wire pts={[[44, 92, 0], [94, 92, 0]]} live />
      {lanes.map((l, i) => (
        <Wire key={i} id={`route-out-${i}`} pts={[[170, 92, 0], [l.x - 18, 92, 0], [l.x - 18, l.y + 23, 0], [l.x, l.y + 23, 0]]} />
      ))}
      <Slab x={0} y={70} w={44} d={44} h={8} top={lines(44, [12, 19, 26, 33])} />
      <Core x={100} y={60} />
      {lanes.map((l, i) => (
        <Stack key={i} id={`route-node-${i}`} x={l.x} y={l.y} logo={l.logo} />
      ))}
      <Callout at={[22, 70, 8]} up={44} text="Request" sub="any of six protocols" align="end" />
      <Callout at={[132, 60, 45]} up={40} text="Busbar" sub="translate · route · failover" align="middle" accent />
      <Callout at={[282, -50, 44]} up={26} text="Provider lanes" sub="fastest picked per request" align="end" />
    </IsoFigure>
  );
}

/* No model list: six protocols in, Busbar, your own model names out. */
export function IsoModels() {
  const protos = ["OpenAI", "Anthropic", "Gemini", "Bedrock", "Cohere", "Responses"];
  return (
    <IsoFigure viewBox="-178 -32 490 280" label="Six wire protocols enter Busbar; out comes a config of model names you define, with new models working on day one.">
      {protos.map((_, i) => (
        <Wire key={i} pts={[[30, i * 30 + 12, 0], [70, i * 30 + 12, 0], [70, 96, 0], [104, 96, 0]]} live={i === 2} delay={i * 0.15} />
      ))}
      <Wire pts={[[180, 96, 0], [228, 96, 0]]} live />
      {protos.map((p, i) => (
        <Slab key={p} x={0} y={i * 30} w={30} d={24} h={4} top={<FlatLogo name={p} w={30} d={24} size={12} />} />
      ))}
      <Core x={110} y={64} />
      <Slab x={228} y={40} w={118} d={96} h={5} />
      {[
        { y: 52, logo: "Anthropic" },
        { y: 74, logo: "Gemini" },
        { y: 96, logo: "OpenAI" },
      ].map((r) => (
        <Slab key={r.y} x={240} y={r.y} z={5} w={94} d={14} h={3} top={<g><FlatLogo name={r.logo} w={20} d={14} size={9} /><line className="iso-row" x1={24} y1={7} x2={78} y2={7} /></g>} />
      ))}
      <Slab x={240} y={118} z={5} w={94} d={14} h={3} tone="ghost" />
      <Callout at={[15, 0, 4]} up={34} text="Six protocols" sub="every provider speaks one" align="end" />
      <Callout at={[142, 64, 45]} up={34} text="Busbar" sub="no catalog · no allowlist" align="middle" accent />
      <Callout at={[334, 52, 8]} up={48} text="Your model names" sub="a config value you define" align="end" />
      <Callout at={[334, 125, 8]} up={-26} text="New on day one" sub="works the day it ships" accent />
    </IsoFigure>
  );
}

/* One provider: apps with one Busbar token, Busbar, one provider key. */
export function IsoProvider() {
  return (
    <IsoFigure viewBox="-70 -40 380 230" label="Your applications call Busbar with one Busbar token; Busbar forwards to your single provider, whose key lives in one place.">
      <Wire pts={[[50, 60, 0], [94, 60, 0]]} live />
      <Wire pts={[[168, 60, 0], [226, 60, 0]]} live delay={0.5} />
      {[0, 10, 20].map((z) => (
        <Slab key={z} x={0} y={40} z={z} w={50} d={40} h={4} top={z === 20 ? lines(50, [10, 17, 24, 31]) : undefined} />
      ))}
      <Core x={100} y={28} w={62} d={62} />
      <Stack x={226} y={37} accentTop />
      <Callout at={[25, 40, 24]} up={36} text="Your apps" sub="one Busbar token" align="end" />
      <Callout at={[131, 28, 45]} up={36} text="Busbar" sub="governance · security · observability" align="middle" accent />
      <Callout at={[272, 37, 44]} up={30} text="Your provider" sub="one key, one place" />
    </IsoFigure>
  );
}

/* Hooks: the request path across Busbar, a tap that watches and a gate that decides. */
export function IsoHooks() {
  const outs = [{ x: 330, y: -20, logo: "Anthropic" }, { x: 330, y: 110, logo: "OpenAI" }];
  return (
    <IsoFigure viewBox="-98 -28 476 308" label="Requests from your apps cross Busbar's normalized path, past a tap that observes and a gate that can reject, restrict, route or rewrite, then on to every provider.">
      <Wire pts={[[40, 80, 0], [80, 80, 0]]} live />
      {outs.map((o, i) => (
        <Wire key={i} pts={[[280, 80, 0], [304, 80, 0], [304, o.y + 23, 0], [o.x, o.y + 23, 0]]} live={i === 0} delay={0.4} />
      ))}
      <Slab x={0} y={60} w={40} d={40} h={8} top={lines(40, [11, 18, 25])} />
      <Slab x={80} y={40} w={200} d={80} h={6} top={<line className="iso-path" x1={0} y1={40} x2={200} y2={40} />} />
      <Slab
        x={112} y={58} z={6} w={38} d={44} h={14}
        top={
          <g className="iso-ring">
            <circle cx={19} cy={22} r={11} />
            <circle cx={19} cy={22} r={5} />
          </g>
        }
      />
      <Slab x={210} y={46} z={6} w={7} d={7} h={34} />
      <Slab x={210} y={107} z={6} w={7} d={7} h={34} />
      <Slab x={210} y={46} z={40} w={7} d={68} h={6} tone="accent" />
      {outs.map((o) => (
        <Stack key={o.logo} x={o.x} y={o.y} logo={o.logo} />
      ))}
      <Callout at={[20, 60, 8]} up={36} text="Your apps" sub="any protocol" align="end" />
      <Callout at={[131, 58, 20]} up={44} text="Tap" sub="observes, never blocks" align="middle" />
      <Callout at={[213, 46, 46]} up={30} text="Gate" sub="reject · restrict · route · rewrite" align="middle" accent />
      <Callout at={[353, -20, 44]} up={30} text="Every provider" sub="failover underneath" align="middle" />
    </IsoFigure>
  );
}

/* ---------- Small card vignettes ---------- */
function Mini({ viewBox, label, children }: { viewBox: string; label: string; children: ReactNode }) {
  return (
    <div className="feature-art">
      <IsoSvg viewBox={viewBox} label={label} pad={8}>{children}</IsoSvg>
    </div>
  );
}

export function ArtObservability() {
  const hs = [14, 24, 18, 36, 26];
  return (
    <Mini viewBox="-50 -40 160 120" label="Bar chart of per-team usage">
      <Slab x={0} y={0} w={110} d={44} h={4} />
      {hs.map((h, i) => (
        <Slab key={i} x={10 + i * 20} y={16} z={4} w={11} d={11} h={h} tone={i === 3 ? "accent" : "base"} />
      ))}
    </Mini>
  );
}

export function ArtGovernance() {
  return (
    <Mini viewBox="-92 -20 184 120" label="Nested budgets: org, team, key">
      <Slab x={0} y={0} w={96} d={96} h={5} />
      <Slab x={20} y={20} z={5} w={56} d={56} h={5} />
      <Slab x={36} y={36} z={10} w={24} d={24} h={10} tone="accent" />
    </Mini>
  );
}

export function ArtCredentials() {
  return (
    <Mini viewBox="-70 -30 170 118" label="App tokens wired to one vaulted provider key">
      {[0, 30, 60].map((y) => (
        <Wire key={y} pts={[[26, y + 10, 0], [60, y + 10, 0], [60, 45, 0], [78, 45, 0]]} />
      ))}
      {[0, 30, 60].map((y) => (
        <Slab key={y} x={0} y={y} w={26} d={20} h={3} tone="ghost" />
      ))}
      <Slab x={78} y={20} w={50} d={50} h={24} front={<g className="iso-detail"><rect x={21} y={8} width={8} height={9} rx={1} /><path d="M22.5 8 v-3 a2.5 2.5 0 0 1 5 0 v3" /></g>} />
      <Slab x={90} y={32} z={24} w={26} d={26} h={4} tone="accent" />
    </Mini>
  );
}

export function ArtReliability() {
  const st = [{ x: 96, y: -10 }, { x: 140, y: 34 }, { x: 184, y: 78 }];
  const lane = (i: number) => [[30, 55, 0], [st[i].x - 12, 55, 0], [st[i].x - 12, st[i].y + 13, 0], [st[i].x, st[i].y + 13, 0]] as [number, number, number][];
  return (
    <Mini viewBox="-66 8 186 156" label="Three provider lanes: one tripped, traffic rerouted to another">
      <Wire pts={lane(0)} />
      <g className="iso-broken"><Wire pts={lane(1)} /></g>
      <Wire pts={lane(2)} live />
      <Slab x={0} y={40} w={30} d={30} h={6} />
      {st.map((p, i) => (
        <g key={i} className={i === 1 ? "iso-tripped" : ""}>
          <Stack x={p.x} y={p.y} w={26} d={26} units={2} uh={8} gap={3} accentTop={i === 2} />
        </g>
      ))}
    </Mini>
  );
}

export function ArtUniversal() {
  return (
    <Mini viewBox="-64 -62 148 140" label="Six protocol layers resolved into one internal format">
      <Slab x={0} y={0} w={74} d={56} h={8} tone="accent" />
      <g className="iso-guides">
        {([[0, 56], [74, 56], [74, 0]] as const).map(([x, y], i) => (
          <Wire key={i} pts={[[x, y, 8], [x, y, 26]]} />
        ))}
      </g>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Slab key={i} x={0} y={0} z={24 + i * 9} w={74} d={56} h={1.5} tone="ghost" />
      ))}
    </Mini>
  );
}

/* Quickstart: one binary on your own infrastructure. A single object, no flow;
   labels sit symmetrically so the drawing stays centred at every width. */
export function IsoQuickstart() {
  return (
    <IsoFigure fit viewBox="-130 -80 260 270" label="One Busbar binary running on your own infrastructure: no sudo, no runtime, serving on port 8080.">
      <Slab x={0} y={0} w={130} d={130} h={5} />
      <Slab x={12} y={12} z={5} w={106} d={106} h={2} tone="ghost" />
      <Core x={33} y={33} w={64} d={64} h={40} />
      <Callout at={[33, 33, 47]} up={30} text="One binary" sub="no sudo · no runtime · serving on :8080" align="middle" accent />
      <Callout at={[130, 130, 0]} up={-16} text="Your infrastructure" sub="Linux · macOS · Windows" align="middle" />
    </IsoFigure>
  );
}
