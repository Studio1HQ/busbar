/* Closing call to action, after the FAQ. Copy drawn from the page's own claims. */
import { href } from "@/lib/site";

export default function Cta() {
  return (
    <section className="cta wrap" aria-labelledby="cta-title">
      <h2 id="cta-title">{"Your AI control plane, running in a minute."}</h2>
      <p>
        {"One static binary in your own infrastructure. Point the SDK you already use at it, and every provider is a config lane away, with failover, budgets, and per-request cost built in."}
      </p>
      <div className="cta-actions">
        <a className="cta-btn cta-primary" href={href("/docs/getting-started/")}>{"Get started"}</a>
        <a className="cta-btn cta-secondary" href="https://github.com/GetBusbar/busbar" target="_blank" rel="noopener">{"View on GitHub"}</a>
      </div>
    </section>
  );
}
