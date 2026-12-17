/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
import CardIcon from "./CardIcon";

export default function ReliabilityFirst() {
  return (
    <section className="features wrap tinted">
      <p className="chapter" data-aux="rani">{"Stay up"}</p>
      <h2 className="section-title">{"Built reliability-first"}</h2>
      <div className="feature-grid feature-grid-3">
        <article className="feature">
          <h3><CardIcon name="branch" />{"Route: a programmable request path"}</h3>
          <p>
            {"Routing is the first hook. Pick a built-in policy (weighted, cheapest, fastest, least_busy, usage) or bring your own policy: a signed in-process plugin (Rust), or any language at all via the first-party Webrequest hook plugin. Policies see each member’s cost, latency, live concurrency, budget, and rate headroom. A slow or broken hook falls back; it never blocks a request."}
          </p>
          <p className="enables">
            <span>{"Enables"}</span>
            {" "}
            <span>
              {"The same fail-safe machinery is built to carry PII-steering, audit, and guardrails: your own logic on the request path, in any language."}
            </span>
          </p>
        </article>
        <article className="feature">
          <h3><CardIcon name="lock" />{"Security: native TLS & mutual TLS"}</h3>
          <p>
            {"Busbar terminates TLS itself (cert and key in config, no reverse proxy required). Turn on mTLS and a client must present a certificate signed by your CA; anyone without one is rejected at the handshake, before any bearer-token check is reached."}
          </p>
          <p className="enables">
            <span>{"Enables"}</span>
            {" "}
            <span>{"Zero-trust ingress without standing up a service mesh."}</span>
          </p>
        </article>
        <article className="feature">
          <h3><CardIcon name="chip" />{"A single Rust binary you own"}</h3>
          <p>
            {"One static binary with no runtime, no sidecar, and no interpreter in the request path. It ships for Linux and macOS (Intel and ARM) and Windows (Intel)."}
          </p>
          <p className="enables">
            <span>{"Enables"}</span>
            {" "}
            <span>{"Your infrastructure, your data path. Nothing else to deploy or patch."}</span>
          </p>
        </article>
      </div>
    </section>
  );
}
