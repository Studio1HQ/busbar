/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
import { href } from "@/lib/site";

export default function OneProvider() {
  return (
    <section className="core wrap">
      <div className="core-grid">
        <div className="core-inner">
          <h2>{"Already committed to one AI provider?"}</h2>
          <p>
            {" Busbar pays for itself before the second provider exists. Run it as a straight passthrough and your posture improves the same day: the provider key moves out of every app deployment, a runaway loop hits your cap instead of your bill, and every request shows up in your metrics. When the constraint moves, a new backend is a config lane, not a rewrite. "}
            <a href={href("/faq/#one-provider")}>{"Why add a control plane now"}</a>
            {" · "}
            <a href={href("/blog/valuable-before-the-second-provider/")}>{"the day it paid off"}</a>
          </p>
        </div>
        <div className="diagram diagram-mini" role="img" aria-label="Your applications call Busbar with one Busbar token. Busbar applies Governance, Security, Observability, and AI Middleware, then forwards to your single provider: one key, kept in one place.">
          <div className="col">
            <div className="col-label">{"Your apps"}</div>
            <div className="node">{"One Busbar token"}</div>
          </div>
          <div className="link-zone" aria-hidden="true">
            <svg viewBox="0 0 120 60" preserveAspectRatio="none">
              <path d="M0 30 H 120" />
            </svg>
          </div>
          <div className="col">
            <div className="busbar-box">
              <div className="bb-title">
                <img src="/brand/busbar-mark-dark.svg" alt="" width="22" height="22" />
                {" Busbar"}
              </div>
              <div className="bb-tags">
                <span>{"Governance"}</span>
                <span>{"Security"}</span>
                <span>{"Observability"}</span>
                <span>{"AI Middleware"}</span>
              </div>
              <div className="bb-sub">{"one endpoint · :8080"}</div>
            </div>
          </div>
          <div className="link-zone" aria-hidden="true">
            <svg viewBox="0 0 120 60" preserveAspectRatio="none">
              <path d="M0 30 H 120" />
            </svg>
          </div>
          <div className="col">
            <div className="col-label">{"Your provider"}</div>
            <div className="node">{"One key, one place"}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
