/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
/* Keeps each " · " segment of a description on one line; text is unchanged. */
function Segs({ text }: { text: string }) {
  const parts = text.split(" · ");
  return (
    <>
      {parts.map((p, i) => (
        <span key={p}>
          {i > 0 && <span className="seg-sep">{" · "}</span>}
          <span className="seg">{p}</span>
        </span>
      ))}
    </>
  );
}

export default function Trust() {
  return (
    <section className="trust">
      <div className="wrap trust-grid">
        <div className="trust-item">
          <div className="trust-k">{"One binary"}</div>
          <div className="trust-v"><Segs text={"No Python runtime"} /></div>
        </div>
        <div className="trust-item">
          <div className="trust-k">{"Hardened"}</div>
          <div className="trust-v"><Segs text={"SSRF guards · constant-time auth"} /></div>
        </div>
        <div className="trust-item">
          <div className="trust-k">{"Cross-platform"}</div>
          <div className="trust-v"><Segs text={"Linux · macOS (Intel + ARM) · Windows"} /></div>
        </div>
        <div className="trust-item">
          <div className="trust-k">{"Measured"}</div>
          <div className="trust-v"><Segs text={"83 µs added latency · verifiable per-request"} /></div>
        </div>
      </div>
      <div className="wrap logo-cta">
        <p>
          {" Using Busbar? We’d love to put your logo here. "}
          <a href="mailto:hello@getbusbar.com?subject=Featured%20logo%20on%20getbusbar.com">{"hello@getbusbar.com"}</a>
        </p>
      </div>
    </section>
  );
}
