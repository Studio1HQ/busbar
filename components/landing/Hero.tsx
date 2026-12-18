/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
import { href } from "@/lib/site";
import { AiLogo, Labeled } from "./AiLogo";
import HeroStreams from "./HeroStreams";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-glow hero-glow-a" aria-hidden="true" />
      <div className="hero-glow hero-glow-b" aria-hidden="true" />
      <div className="wrap hero-lead">
        <div className="eyebrow">
          <span className="eyebrow-main">{"Highest throughput, lowest memory of any AI Control Plane"}</span>
          <span className="eyebrow-sep" aria-hidden="true" />
          <span className="eyebrow-sub">{"100% Rust · Every provider & capability"}</span>
        </div>
        <h1>
          {"Your "}
          <span className="accent">{"AI Control Plane"}</span>
        </h1>
        {" "}
        {" "}
        <a className="hero-stats" href={href("/performance/")} aria-label="See the performance benchmark vs the field">
          <span className="hs-rot" id="hs-rot">
            <span className="hs-frame hs-metrics on">
              <span>
                <strong>{"13k req/s"}</strong>
                {" per core"}
              </span>
              {" "}
              <span className="hs-dot">{"·"}</span>
              {" "}
              <span>
                <strong>{"83 µs"}</strong>
                {" added latency"}
              </span>
              {" "}
              <span className="hs-dot">{"·"}</span>
              {" "}
              <span>
                <strong>{"7.4 MiB"}</strong>
                {" idle"}
              </span>
            </span>
            {" "}
            <span className="hs-frame hs-vs" data-hs="0">
              <strong>{"411×"}</strong>
              {" the throughput of LiteLLM "}
            </span>
            <span className="hs-frame hs-vs" data-hs="1">
              <strong>{"45×"}</strong>
              {" less latency than Portkey "}
            </span>
            <span className="hs-frame hs-vs" data-hs="2">
              <strong>{"54×"}</strong>
              {" less memory than Kong "}
            </span>
            <span className="hs-frame hs-vs" data-hs="3">
              <strong>{"4.5×"}</strong>
              {" the throughput of Helicone "}
            </span>
            <span className="hs-frame hs-vs" data-hs="4">
              <strong>{"12×"}</strong>
              {" less latency than Bifrost "}
            </span>
            <span className="hs-frame hs-vs" data-hs="5">
              <strong>{"34×"}</strong>
              {" less memory than LiteLLM Rust "}
            </span>
          </span>
          {" "}
        </a>
      </div>
      <div className="wrap">
        <div className="cap-row" aria-label="Supported capabilities">
          <span className="cap">{"Chat"}</span>
          <span className="cap">{"Embeddings"}</span>
          <span className="cap">{"Images"}</span>
          <span className="cap">{"Audio"}</span>
          <span className="cap">{"Moderations"}</span>
          <span className="cap">{"Rerank"}</span>
        </div>
        <div className="diagram hero-diagram">
          <HeroStreams side="in" />
          <HeroStreams side="out" />
          <div className="col col-clients">
            <div className="col-label">{"Any client · 6 protocols · 6 capabilities"}</div>
            <div className="node"><Labeled text="OpenAI · Anthropic" /></div>
            <div className="node"><Labeled text="Gemini · Bedrock" /></div>
            <div className="node"><Labeled text="Cohere · Responses" /></div>
          </div>
          <div className="link-zone">
            <span className="hop-tls">{"TLS · mTLS"}</span>
            {" "}
            <svg viewBox="0 0 120 220" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 30 C 70 30, 50 110, 120 110" />
              {" "}
              <path d="M0 110 H 120" />
              {" "}
              <path d="M0 190 C 70 190, 50 110, 120 110" />
              <path className="pkt pkt-in" style={{ animationDelay: "0.00s" }} pathLength={100} d="M0 30 C 70 30, 50 110, 120 110" />
              <path className="pkt pkt-in" style={{ animationDelay: "0.35s" }} pathLength={100} d="M0 110 H 120" />
              <path className="pkt pkt-in" style={{ animationDelay: "0.70s" }} pathLength={100} d="M0 190 C 70 190, 50 110, 120 110" />
            </svg>
          </div>
          <div className="col col-busbar">
            <div className="busbar-box">
              <div className="bb-title">
                <img className="bb-lockup" src="/brand/busbar-lockup-dark.svg" alt="Busbar" width="102" height="32" />
              </div>
              <div className="bb-tags">
                <span>{"Translate"}</span>
                <span>{"Route"}</span>
                <span>{"Failover"}</span>
              </div>
              <div className="bb-tags">
                <span>{"Governance"}</span>
                <span>{"Security"}</span>
                <span>{"Observability"}</span>
                <span>{"AI Middleware"}</span>
              </div>
              <div className="bb-sub">{"one endpoint · :8080"}</div>
            </div>
            {" "}
            <svg className="hook-line" viewBox="0 0 2 34" preserveAspectRatio="none" aria-hidden="true">
              <line x1="1" y1="0" x2="1" y2="34" />
            </svg>
            {" "}
            <a className="hook-out" href="#hooks">{"Hooks: AI middleware on the path"}</a>
          </div>
          <div className="link-zone" aria-hidden="true">
            <svg viewBox="0 0 120 220" preserveAspectRatio="none">
              <path d="M0 110 C 70 110, 50 30, 120 30" />
              {" "}
              <path d="M0 110 H 120" />
              {" "}
              <path d="M0 110 C 70 110, 50 190, 120 190" />
              <path className="pkt pkt-out" style={{ animationDelay: "1.25s" }} pathLength={100} d="M0 110 C 70 110, 50 30, 120 30" />
              <path className="pkt pkt-out" style={{ animationDelay: "1.60s" }} pathLength={100} d="M0 110 H 120" />
              <path className="pkt pkt-out" style={{ animationDelay: "1.95s" }} pathLength={100} d="M0 110 C 70 110, 50 190, 120 190" />
            </svg>
          </div>
          <div className="col col-providers">
            <div className="col-label">{"Backends · any provider"}</div>
            <div className="node"><Labeled text="Anthropic · OpenAI" /></div>
            <div className="node"><Labeled text="Gemini · Bedrock" /></div>
            <div className="node node-more">{"+ more"}</div>
          </div>
        </div>
        <div className="proto-row" aria-label="Supported protocols">
          <span className="proto"><AiLogo name="OpenAI" />{"OpenAI"}</span>
          <span className="proto"><AiLogo name="Anthropic" />{"Anthropic"}</span>
          <span className="proto"><AiLogo name="Gemini" />{"Gemini"}</span>
          <span className="proto"><AiLogo name="Bedrock" />{"Bedrock"}</span>
          <span className="proto"><AiLogo name="Cohere" />{"Cohere"}</span>
          <span className="proto"><AiLogo name="Responses" />{"Responses"}</span>
        </div>
      </div>
    </section>
  );
}
