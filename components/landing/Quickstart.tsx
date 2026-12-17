/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
import { href } from "@/lib/site";
import { IsoQuickstart } from "./IsoScenes";

export default function Quickstart() {
  return (
    <section className="quickstart">
      <div className="wrap qs-grid">
        <div className="qs-copy">
          <p className="chapter" data-aux="marigold">{"Run it"}</p>
          <h2>{"Running in 60 seconds"}</h2>
          <p>
            {" One command pulls the binary and the provider catalog. Write a minimal config, point an SDK at it, and you’re serving. No sudo, no runtime, no virtualenv. "}
          </p>
          {" "}
          <a href={href("/docs/getting-started/")} className="btn">{"Full walkthrough"}</a>
          <div className="qs-art">
            <IsoQuickstart />
          </div>
        </div>
        <div className="qs-steps">
          <div className="qs-block">
            <span className="qs-tag">{"install"}</span>
            <button type="button" className="copy-btn" data-copy>{"Copy"}</button>
            {" "}
            <pre><code>{"curl -fsSL https://getbusbar.com/install.sh | sh"}</code></pre>
          </div>
          <div className="qs-block">
            <span className="qs-tag">{"config.yaml"}</span>
            <button type="button" className="copy-btn" data-copy>{"Copy"}</button>
            {" "}
            <pre><code>{"providers:\n  anthropic:\n    api_key: { env: ANTHROPIC_KEY }\n\nmodels:\n  claude-sonnet:\n    provider: anthropic\n    max_concurrent: 10"}</code></pre>
          </div>
          <div className="qs-block">
            <span className="qs-tag">{"run"}</span>
            <button type="button" className="copy-btn" data-copy>{"Copy"}</button>
            {" "}
            <pre><code>{"export ANTHROPIC_KEY=sk-ant-...\nBUSBAR_PROVIDERS=./providers.yaml \\\nBUSBAR_CONFIG=./config.yaml busbar   "}<span className="cm">{"# serving on :8080"}</span></code></pre>
          </div>
          <div className="qs-block">
            <span className="qs-tag">{"request"}</span>
            <button type="button" className="copy-btn" data-copy>{"Copy"}</button>
            {" "}
            <pre><code>{"curl localhost:8080/v1/chat/completions \\\n  -d '{\"model\":\"claude-sonnet\",\n       \"messages\":[{\"role\":\"user\",\"content\":\"hi\"}]}'"}</code></pre>
          </div>
        </div>
      </div>
    </section>
  );
}
