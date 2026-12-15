/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */

const items = [
  { k: "One binary", v: "No Python runtime" },
  { k: "Hardened", v: "SSRF guards · constant-time auth" },
  { k: "Cross-platform", v: "Linux · macOS (Intel + ARM) · Windows" },
  { k: "Measured", v: "83 µs added latency · verifiable per-request" },
];

const Check = () => (
  <span className="trust-check" aria-hidden="true">
    <svg viewBox="0 0 16 16"><path d="M4 8.5l2.5 2.5L12 5.5" /></svg>
  </span>
);

export default function Trust() {
  return (
    <section className="trust">
      <div className="wrap">
        <h2 className="trust-title">{"Built to pass a production review"}</h2>
        <div className="trust-cards">
          {items.map((it) => (
            <div key={it.k} className="trust-card">
              <div className="trust-k">{it.k}<Check /></div>
              <ul className="trust-lines">
                {it.v.split(" · ").map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="trust-note">
          {"Using Busbar? We’d love to put your logo here. "}
          <a href="mailto:hello@getbusbar.com?subject=Featured%20logo%20on%20getbusbar.com">{"hello@getbusbar.com"}</a>
        </p>
      </div>
    </section>
  );
}
