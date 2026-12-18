import { href } from "@/lib/site";
import { AiLogo, Labeled } from "../landing/AiLogo";

/* Centred hero, after the original getbusbar.com layout: eyebrow, title, rotating stats,
   capabilities, the request-flow diagram, then the protocol row. */
const VS: [string, string][] = [
  ["411×", "the throughput of LiteLLM"],
  ["45×", "less latency than Portkey"],
  ["54×", "less memory than Kong"],
  ["4.5×", "the throughput of Helicone"],
  ["12×", "less latency than Bifrost"],
  ["34×", "less memory than LiteLLM Rust"],
];
/* Capabilities, each with a 24px stroke icon. */
const CAPS: [string, string][] = [
  ["Chat", "M4 5h16v11H9l-5 4V5z"],
  ["Embeddings", "M5 5h4v4H5zM15 5h4v4h-4zM5 15h4v4H5zM15 15h4v4h-4zM9 7h6M7 9v6M17 9v6M9 17h6"],
  ["Images", "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01"],
  ["Audio", "M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"],
  ["Moderations", "M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6l8-3zM9 12l2 2 4-4"],
  ["Rerank", "M7 4v16M4 7l3-3 3 3M17 20V4M14 17l3 3 3-3"],
];
const PROTOS = ["OpenAI", "Anthropic", "Gemini", "Bedrock", "Cohere", "Responses"];

/* Node rows are 44px tall with 12px gaps: centres at 22, 78 and 134 of a 156px column. */
const IN = ["M0 22 C 60 22, 60 78, 120 78", "M0 78 H 120", "M0 134 C 60 134, 60 78, 120 78"];
const OUT = ["M0 78 C 60 78, 60 22, 120 22", "M0 78 H 120", "M0 78 C 60 78, 60 134, 120 134"];

function Links({ paths, start }: { paths: string[]; start: number }) {
  return (
    <svg viewBox="0 0 120 156" preserveAspectRatio="none" aria-hidden="true">
      {paths.map((d) => <path key={d} className="hx-base" d={d} />)}
      {paths.map((d, i) => (
        <path key={"p" + d} className="hx-pkt" style={{ animationDelay: `${start + i * 0.9}s` }} pathLength={100} d={d} />
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hx">
      <div className="hx-in">
        <div className="hx-lead">
          <a className="hx-eyebrow" href={href("/performance/")} aria-label="See the performance benchmark vs the field">
            <span className="hx-eb-main">{"Highest throughput, lowest memory"}</span>
            <span className="hx-eb-sub hs-rot" id="hs-rot" data-seq="cycle">
              {VS.map(([n, t], i) => (
                <span className={"hs-frame" + (i === 0 ? " on" : "")} key={t}><strong>{n}</strong>{" " + t}</span>
              ))}
            </span>
          </a>
          <h1 className="hx-title">{"Your "}<span>{"AI Control Plane"}</span></h1>
          <p className="hx-lede">{"A single self-hosted Rust binary between your applications and every AI provider: routing, lossless translation, and in-flight failover."}</p>
          <div className="hx-cta">
            <a className="btn btn-lime" href={href("/docs/getting-started/")}>{"Get started"}</a>
            <a className="btn btn-line" href="https://github.com/GetBusbar/busbar" target="_blank" rel="noopener">{"View on GitHub"}</a>
          </div>
        </div>

        <div className="hx-board">
          <div className="hx-caps" aria-label="Supported capabilities">
            {CAPS.map(([c, d]) => (
              <span key={c}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
                {c}
              </span>
            ))}
          </div>
          <div className="hx-dia">
            <p className="hx-label">{"Any client · 6 protocols"}</p>
            <p className="hx-label is-right">{"Backends · any provider"}</p>
            <div className="hx-col">
              <div className="hx-node"><Labeled text="OpenAI · Anthropic" /></div>
              <div className="hx-node"><Labeled text="Gemini · Bedrock" /></div>
              <div className="hx-node"><Labeled text="Cohere · Responses" /></div>
            </div>
            <div className="hx-link is-in">
              <span className="hx-tls">{"TLS · mTLS"}</span>
              <Links paths={IN} start={0} />
            </div>
            <div className="hx-core-col">
              <div className="hx-core">
                <img src="/brand/busbar-lockup-dark.svg" alt="Busbar" width="102" height="32" />
                <div className="hx-tags is-key"><span>{"Translate"}</span><span>{"Route"}</span><span>{"Failover"}</span></div>
                <div className="hx-tags"><span>{"Governance"}</span><span>{"Security"}</span><span>{"Observability"}</span><span>{"AI Middleware"}</span></div>
                <p className="hx-port">{"one endpoint · :8080"}</p>
              </div>
              <a className="hx-hook" href="#hooks">{"Hooks: AI middleware on the path"}</a>
            </div>
            <div className="hx-link is-out"><Links paths={OUT} start={1.25} /></div>
            <div className="hx-col">
              <div className="hx-node is-stack"><Labeled text="Anthropic · OpenAI" /></div>
              <div className="hx-node is-stack"><Labeled text="Gemini · Bedrock" /></div>
              <div className="hx-node is-more">{"+ more"}</div>
            </div>
          </div>
          <div className="hx-protos" aria-label="Supported protocols">
            {PROTOS.map((p) => <span key={p} data-p={p}><AiLogo name={p} />{p}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
