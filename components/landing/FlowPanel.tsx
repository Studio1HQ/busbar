/*
 * Flow panel in the hero diagram's exact visual language (same markup and classes:
 * .diagram.hero-diagram, .col, .col-label, .node, .busbar-box, .bb-tags, .link-zone),
 * so every flow chart on the page reads as one system.
 */
import { Labeled } from "./AiLogo";

type Node = { text: string; more?: boolean; id?: string };

/* Node centres in the 0..220 connector viewBox for 1, 2 or 3 stacked nodes. */
const ys: Record<number, number[]> = { 1: [110], 2: [70, 150], 3: [30, 110, 190] };

function inPath(y: number) {
  return y === 110 ? "M0 110 H 120" : `M0 ${y} C 70 ${y}, 50 110, 120 110`;
}
function outPath(y: number) {
  return y === 110 ? "M0 110 H 120" : `M0 110 C 70 110, 50 ${y}, 120 ${y}`;
}

export default function FlowPanel({
  label,
  leftLabel,
  left,
  tls,
  tags,
  tags2,
  sub,
  rightLabel,
  right,
  hook,
  outIds,
  className = "",
}: {
  label: string;
  leftLabel: string;
  left: Node[];
  tls?: string;
  tags: string[];
  tags2?: string[];
  sub: string;
  rightLabel: string;
  right: Node[];
  hook?: { text: string; href: string };
  outIds?: string[];
  className?: string;
}) {
  const ly = ys[left.length] ?? ys[3];
  const ry = ys[right.length] ?? ys[3];
  return (
    <div className={`diagram hero-diagram flow ${hook ? "flow-hook" : ""} ${className}`} role="img" aria-label={label}>
      <div className="col col-clients">
        <div className="col-label">{leftLabel}</div>
        {left.map((n) => (
          <div key={n.text} id={n.id} className={`node${n.more ? " node-more" : ""}`}><Labeled text={n.text} /></div>
        ))}
      </div>
      <div className="link-zone" aria-hidden="true">
        {tls && <span className="hop-tls">{tls}</span>}
        <svg viewBox="0 0 120 220" preserveAspectRatio="none">
          {ly.map((y) => <path key={y} d={inPath(y)} />)}
        </svg>
      </div>
      <div className="col col-busbar">
        <div className="busbar-box">
          <div className="bb-title">
            <img src="/brand/busbar-mark-dark.svg" alt="" width="26" height="26" />
            {" Busbar"}
          </div>
          <div className="bb-tags">{tags.map((t) => <span key={t}>{t}</span>)}</div>
          {tags2 && <div className="bb-tags">{tags2.map((t) => <span key={t}>{t}</span>)}</div>}
          <div className="bb-sub">{sub}</div>
        </div>
        {hook && (
          <>
            <svg className="hook-line" viewBox="0 0 2 34" preserveAspectRatio="none" aria-hidden="true">
              <line x1="1" y1="0" x2="1" y2="34" />
            </svg>
            <a className="hook-out" href={hook.href}>{hook.text}</a>
          </>
        )}
      </div>
      <div className="link-zone" aria-hidden="true">
        <svg viewBox="0 0 120 220" preserveAspectRatio="none">
          {ry.map((y, i) => <path key={y} id={outIds?.[i]} d={outPath(y)} />)}
        </svg>
      </div>
      <div className="col col-providers">
        <div className="col-label">{rightLabel}</div>
        {right.map((n) => (
          <div key={n.text} id={n.id} className={`node${n.more ? " node-more" : ""}`}><Labeled text={n.text} /></div>
        ))}
      </div>
    </div>
  );
}
