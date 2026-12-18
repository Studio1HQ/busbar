/*
 * Hero streams: fine request lines that run in from the page edge, converge on the
 * diagram, and fan back out on the other side. Lime packets travel along some of them.
 * Pure SVG + CSS, server-rendered; motion is turned off under prefers-reduced-motion.
 */

const W = 600;
const H = 400;
const COUNT = 18;

// Deterministic spread so server and client render the same markup.
function lines(side: "in" | "out") {
  const out: { d: string; packet: boolean; dur: number; delay: number; dashed: boolean }[] = [];
  for (let i = 0; i < COUNT; i++) {
    const t = i / (COUNT - 1);
    const edgeY = 18 + t * (H - 36) + Math.sin(i * 2.3) * 6;
    const coreY = H * 0.36 + t * H * 0.28;
    const d =
      side === "in"
        ? `M0 ${edgeY.toFixed(1)} C ${W * 0.45} ${edgeY.toFixed(1)}, ${W * 0.55} ${coreY.toFixed(1)}, ${W} ${coreY.toFixed(1)}`
        : `M0 ${coreY.toFixed(1)} C ${W * 0.45} ${coreY.toFixed(1)}, ${W * 0.55} ${edgeY.toFixed(1)}, ${W} ${edgeY.toFixed(1)}`;
    out.push({
      d,
      packet: i % 3 === 1,
      dur: 2.6 + ((i * 7) % 5) * 0.45,
      delay: ((i * 11) % 9) * 0.38 + (side === "out" ? 1.1 : 0),
      dashed: i % 4 === 2,
    });
  }
  return out;
}

export default function HeroStreams({ side }: { side: "in" | "out" }) {
  return (
    <svg className={`hero-streams hero-streams-${side}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      {lines(side).map((l, i) => (
        <g key={i}>
          <path className={`hs-line${l.dashed ? " is-dashed" : ""}`} d={l.d} />
          {l.packet && (
            <path
              className="hs-packet"
              d={l.d}
              pathLength={100}
              style={{ animationDuration: `${l.dur}s`, animationDelay: `${l.delay}s` }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
