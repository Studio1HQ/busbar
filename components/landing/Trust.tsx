/* Production-review strip: four headline facts, then Busbar's published benchmark
 * (getbusbar.com/performance, measured on onthebench.ai, 2026-08-26). */
import { href } from "@/lib/site";

const facts = [
  { v: "One binary", k: ["No Python runtime"] },
  { v: "Hardened", k: ["SSRF guards", "constant-time auth"] },
  { v: "Cross-platform", k: ["Linux", "macOS (Intel + ARM)", "Windows"] },
  { v: "83 µs", k: ["Added latency", "verifiable per-request"] },
];

type Row = { name: string; value: number; label: string; us?: boolean };

const latency: Row[] = [
  { name: "Busbar", value: 83, label: "83 µs", us: true },
  { name: "LiteLLM · Rust", value: 106, label: "106 µs" },
  { name: "Bifrost", value: 1029, label: "1,029 µs" },
  { name: "Portkey", value: 3720, label: "3,720 µs" },
];

const memory: Row[] = [
  { name: "Busbar", value: 7.4, label: "7.4 MiB", us: true },
  { name: "Portkey", value: 123.8, label: "123.8 MiB" },
  { name: "Bifrost", value: 216.9, label: "216.9 MiB" },
  { name: "LiteLLM · Rust", value: 252.6, label: "252.6 MiB" },
];

function Chart({ title, rows, note }: { title: string; rows: Row[]; note: string }) {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <figure className="bench-card">
      <figcaption className="bench-title">{title}</figcaption>
      <dl className="bench-rows">
        {rows.map((r) => (
          <div key={r.name} className={`bench-row${r.us ? " is-us" : ""}`}>
            <dt>{r.name}</dt>
            <dd className="bench-track">
              <span className="bench-bar" style={{ width: `${Math.max(3, (r.value / max) * 100)}%` }} />
            </dd>
            <dd className="bench-val">{r.label}</dd>
          </div>
        ))}
      </dl>
      <p className="bench-note">{note}</p>
    </figure>
  );
}

export default function Trust() {
  return (
    <section className="trust">
      <div className="wrap">
        <p className="chapter" data-aux="peacock">{"Prove it"}</p>
        <h2 className="trust-title">{"Built to pass a production review"}</h2>
        <div className="stat-cards">
          {facts.map((f) => (
            <div key={f.v} className="stat-card">
              <div className="stat-v">{f.v}</div>
              <div className="stat-k">
                {f.k.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="bench-grid">
          <Chart
            title="Overhead the gateway adds, p99 (lower is better)"
            rows={latency}
            note="Gateway p99 minus direct-to-mock p99, end to end, one fresh identical box per gateway."
          />
          <Chart
            title="Memory at rest, idle RSS (lower is better)"
            rows={memory}
            note="Same benchmark run; resident memory with the gateway idle."
          />
        </div>
        <div className="bench-foot">
          <div className="bench-foot-text">
            <p>
              {"Measured on the neutral field at onthebench.ai, every gateway on its own identical box against the same mock upstream, so only the gateway’s own overhead is left. Measured 2026-08-26."}
            </p>
            <p className="trust-note">
              {"Using Busbar? We’d love to put your logo here. "}
              <a href="mailto:hello@getbusbar.com?subject=Featured%20logo%20on%20getbusbar.com">{"hello@getbusbar.com"}</a>
            </p>
          </div>
          <a className="bench-btn" href={href("/performance/")}>{"See the benchmark"}</a>
        </div>
      </div>
    </section>
  );
}
