/* Busbar landing sections, laid out after voltagent.dev. Copy is unchanged from getbusbar.com. */
import type { ReactNode } from "react";
import { href } from "@/lib/site";
import { AiLogo } from "../landing/AiLogo";
import CardIcon from "../landing/CardIcon";
import { IsoModels, IsoRoute, IsoProvider, IsoHooks } from "../landing/IsoScenes";
import { faqs } from "../landing/Faq";
import PixelMark from "./PixelMark";
import AsciiRain from "./AsciiRain";

/* ---------- shared bits ---------- */
export function Label({ children }: { children: ReactNode }) {
  return <p className="label">{children}</p>;
}

/* Section head: label and title on the left, the description on the right. */
function Head({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="sh">
      <div>
        <Label>{label}</Label>
        <h2 className="h2">{title}</h2>
      </div>
      {children && <div className="sh-desc">{children}</div>}
    </div>
  );
}

function PanelBar({ title, kind, copy = false }: { title: string; kind?: string; copy?: boolean }) {
  return (
    <div className="panel-bar">
      <span>{title}</span>
      <span className="panel-bar-r">
        {kind && <span>{kind}</span>}
        {copy && <button type="button" className="copy-btn" data-copy>{"Copy"}</button>}
      </span>
    </div>
  );
}

function Enables({ children }: { children: ReactNode }) {
  return (
    <p className="enables">
      <span className="enables-k">{"Enables"}</span>
      <span className="enables-v">{children}</span>
    </p>
  );
}

/* ---------- Statement band: navy, a lime card with the numbers, the statement, the protocols ---------- */
const PROTOCOLS = ["OpenAI", "Anthropic", "Gemini", "Bedrock", "Cohere", "Responses"];

export function StatementEndpoint() {
  return (
    <section className="sec">
      <div className="frame">
        <div className="band">
          <AsciiRain />
          <div className="band-grid">
            <dl className="band-card">
              <div><dd>{"13k req/s"}</dd><dt>{"per core"}</dt></div>
              <div><dd>{"83 µs"}</dd><dt>{"added latency"}</dt></div>
              <div><dd>{"7.4 MiB"}</dd><dt>{"idle"}</dt></div>
            </dl>
            <p className="band-text">
              {"Busbar is a "}
              <strong>{"single binary"}</strong>
              {" you run in "}
              <strong>{"your own infrastructure"}</strong>
              {", sitting between your applications and every AI provider. One endpoint to route and fail over chat, embeddings, images, audio, and rerank across providers, enforce hard budget caps, provision or revoke access, and see every request’s cost, latency, and traffic."}
            </p>
          </div>
          <div className="band-foot">
            <p>{"Any client · 6 protocols · 6 capabilities"}</p>
            <div className="band-logos">
              {PROTOCOLS.map((p) => <span key={p} data-p={p}><AiLogo name={p} />{p}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Two-column statement ---------- */
export function StatementSovereignty() {
  return (
    <section className="sec">
      <div className="frame">
        <div className="duo">
          <div className="duo-cell">
            <span className="duo-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 7l10 10M17 7L7 17" /></svg>
            </span>
            <p>{"A control plane you rent is still someone else’s."}</p>
          </div>
          <div className="duo-cell">
            <span className="duo-ico is-on" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            </span>
            <p>{"Busbar is one static binary in your infrastructure: "}<strong>{"inspect it, pin it, run it air-gapped."}</strong>{" Nothing has to leave your network."}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Adopt: protocol tabs over a navy panel ---------- */
const ADOPT = [
  {
    name: "OpenAI",
    proto: "OpenAI",
    copy: <>{"Already speak "}<strong className="adopt-proto">{"OpenAI"}</strong>{"? Point the SDK at busbar and pick a pool by name. The request, left as OpenAI, may have been served by Anthropic and came back as OpenAI, translated both ways."}</>,
    code: <><span className="cm">{"# Already speak OpenAI? Just swap the base URL."}</span>{"\n"}<span className="del">{"- client = OpenAI(api_key=OPENAI_KEY)"}</span>{"\n"}<span className="add">{"+ client = OpenAI("}</span>{"\n"}<span className="add">{"+     api_key=BUSBAR_TOKEN,"}</span>{"\n"}<span className="add">{"+     base_url="}<span className="str">{"\"http://busbar:8080\""}</span>{","}</span>{"\n"}<span className="add">{"+ )"}</span>{"\n\n"}<span className="cm">{"  # \"fast\" = a pool you define in config:"}</span>{"\n"}<span className="cm">{"  # 80% Claude / 20% GPT-4o, Gemini on failover."}</span>{"\n  client.chat.completions.create(\n      model="}<span className="str">{"\"fast\""}</span>{",\n      messages=[{"}<span className="str">{"\"role\""}</span>{": "}<span className="str">{"\"user\""}</span>{", "}<span className="str">{"\"content\""}</span>{": "}<span className="str">{"\"Hi!\""}</span>{"}],\n  )"}</>,
  },
  {
    name: "Anthropic",
    proto: "Anthropic",
    copy: <>{"Already speak "}<strong className="adopt-proto">{"Anthropic"}</strong>{"? Point the Anthropic SDK at busbar and pick a pool by name. The request, left as Anthropic, may have been served by OpenAI and came back as Anthropic, translated both ways."}</>,
    code: <><span className="cm">{"# Already speak Anthropic? Just swap the base URL."}</span>{"\n"}<span className="del">{"- client = Anthropic(api_key=ANTHROPIC_KEY)"}</span>{"\n"}<span className="add">{"+ client = Anthropic("}</span>{"\n"}<span className="add">{"+     api_key=BUSBAR_TOKEN,"}</span>{"\n"}<span className="add">{"+     base_url="}<span className="str">{"\"http://busbar:8080\""}</span>{","}</span>{"\n"}<span className="add">{"+ )"}</span>{"\n\n"}<span className="cm">{"  # \"fast\" = a pool you define in config:"}</span>{"\n"}<span className="cm">{"  # 80% Claude / 20% GPT-4o, Gemini on failover."}</span>{"\n  client.messages.create(\n      model="}<span className="str">{"\"fast\""}</span>{", max_tokens=1024,\n      messages=[{"}<span className="str">{"\"role\""}</span>{": "}<span className="str">{"\"user\""}</span>{", "}<span className="str">{"\"content\""}</span>{": "}<span className="str">{"\"Hi!\""}</span>{"}],\n  )"}</>,
  },
  {
    name: "Gemini",
    proto: "Gemini",
    copy: <>{"Already speak "}<strong className="adopt-proto">{"Gemini"}</strong>{"? Point the google-genai SDK at busbar and pick a pool by name. The request, left as Gemini, may have been served by Bedrock and came back as Gemini, translated both ways."}</>,
    code: <><span className="cm">{"# Already speak Gemini? Just swap the base URL."}</span>{"\n"}<span className="del">{"- client = genai.Client(api_key=GEMINI_KEY)"}</span>{"\n"}<span className="add">{"+ client = genai.Client("}</span>{"\n"}<span className="add">{"+     api_key=BUSBAR_TOKEN,"}</span>{"\n"}<span className="add">{"+     http_options={"}<span className="str">{"\"base_url\""}</span>{": "}<span className="str">{"\"http://busbar:8080\""}</span>{"},"}</span>{"\n"}<span className="add">{"+ )"}</span>{"\n\n"}<span className="cm">{"  # \"fast\" = a pool you define in config:"}</span>{"\n"}<span className="cm">{"  # 80% Claude / 20% GPT-4o, Gemini on failover."}</span>{"\n  client.models.generate_content(\n      model="}<span className="str">{"\"fast\""}</span>{",\n      contents="}<span className="str">{"\"Hi!\""}</span>{",\n  )"}</>,
  },
  {
    name: "Bedrock",
    proto: "Amazon Bedrock",
    copy: <>{"Already speak "}<strong className="adopt-proto">{"Amazon Bedrock"}</strong>{"? Point boto3 at busbar and pick a pool by name. The request, left as Bedrock, may have been served by Anthropic and came back as Bedrock, translated both ways."}</>,
    code: <><span className="cm">{"# Already speak Bedrock? Just swap the endpoint."}</span>{"\n"}<span className="del">{"- bedrock = boto3.client("}<span className="str">{"\"bedrock-runtime\""}</span>{")"}</span>{"\n"}<span className="add">{"+ bedrock = boto3.client("}</span>{"\n"}<span className="add">{"+     "}<span className="str">{"\"bedrock-runtime\""}</span>{","}</span>{"\n"}<span className="add">{"+     endpoint_url="}<span className="str">{"\"http://busbar:8080\""}</span>{","}</span>{"\n"}<span className="add">{"+ )"}</span>{"\n\n"}<span className="cm">{"  # \"fast\" = a pool you define in config:"}</span>{"\n"}<span className="cm">{"  # 80% Claude / 20% GPT-4o, Gemini on failover."}</span>{"\n  bedrock.converse(\n      modelId="}<span className="str">{"\"fast\""}</span>{",\n      messages=[{"}<span className="str">{"\"role\""}</span>{": "}<span className="str">{"\"user\""}</span>{", "}<span className="str">{"\"content\""}</span>{": [{"}<span className="str">{"\"text\""}</span>{": "}<span className="str">{"\"Hi!\""}</span>{"}]}],\n  )"}</>,
  },
  {
    name: "Cohere",
    proto: "Cohere",
    copy: <>{"Already speak "}<strong className="adopt-proto">{"Cohere"}</strong>{"? Point the Cohere SDK at busbar and pick a pool by name. The request, left as Cohere, may have been served by Gemini and came back as Cohere, translated both ways."}</>,
    code: <><span className="cm">{"# Already speak Cohere? Just swap the base URL."}</span>{"\n"}<span className="del">{"- co = cohere.ClientV2(api_key=COHERE_KEY)"}</span>{"\n"}<span className="add">{"+ co = cohere.ClientV2("}</span>{"\n"}<span className="add">{"+     api_key=BUSBAR_TOKEN,"}</span>{"\n"}<span className="add">{"+     base_url="}<span className="str">{"\"http://busbar:8080\""}</span>{","}</span>{"\n"}<span className="add">{"+ )"}</span>{"\n\n"}<span className="cm">{"  # \"fast\" = a pool you define in config:"}</span>{"\n"}<span className="cm">{"  # 80% Claude / 20% GPT-4o, Gemini on failover."}</span>{"\n  co.chat(\n      model="}<span className="str">{"\"fast\""}</span>{",\n      messages=[{"}<span className="str">{"\"role\""}</span>{": "}<span className="str">{"\"user\""}</span>{", "}<span className="str">{"\"content\""}</span>{": "}<span className="str">{"\"Hi!\""}</span>{"}],\n  )"}</>,
  },
  {
    name: "Responses",
    proto: "OpenAI Responses",
    copy: <>{"On the "}<strong className="adopt-proto">{"OpenAI Responses"}</strong>{" API? Same SDK, same two lines. The request, left as a Responses call, may have been served by Cohere and came back as Responses, translated both ways."}</>,
    code: <><span className="cm">{"# The Responses API? Same swap, same client."}</span>{"\n"}<span className="del">{"- client = OpenAI(api_key=OPENAI_KEY)"}</span>{"\n"}<span className="add">{"+ client = OpenAI("}</span>{"\n"}<span className="add">{"+     api_key=BUSBAR_TOKEN,"}</span>{"\n"}<span className="add">{"+     base_url="}<span className="str">{"\"http://busbar:8080\""}</span>{","}</span>{"\n"}<span className="add">{"+ )"}</span>{"\n\n"}<span className="cm">{"  # \"fast\" = a pool you define in config:"}</span>{"\n"}<span className="cm">{"  # 80% Claude / 20% GPT-4o, Gemini on failover."}</span>{"\n  client.responses.create(\n      model="}<span className="str">{"\"fast\""}</span>{",\n      input="}<span className="str">{"\"Hi!\""}</span>{",\n  )"}</>,
  },
];

export function Adopt() {
  return (
    <section className="sec" id="adopt">
      <div className="frame">
        <Head label="Adopt" title="Adopting it is a two-line swap." />
        <div className="tabs" aria-label="Choose an SDK">
          {ADOPT.map((a, i) => (
            <button key={a.name} type="button" className="tab" data-adopt-dot={i} aria-current={i === 0 ? "true" : "false"} data-p={a.name}>
              <AiLogo name={a.name} />{a.name}
            </button>
          ))}
        </div>
        <div className="adopt">
          <div className="adopt-copy">
            <p className="panel-kicker">{"Two lines"}</p>
            {ADOPT.map((a, i) => (
              <p key={a.name} className={`adopt-slide${i === 0 ? " is-active" : ""}`} data-adopt-copy={i}>{a.copy}</p>
            ))}
            <a className="btn btn-line-light" href={href("/docs/sdks/")}>{"SDKs"}</a>
          </div>
          <div className="adopt-code">
            {ADOPT.map((a, i) => (
              <div key={a.name} className={`code adopt-slide${i === 0 ? " is-active" : ""}`} data-adopt-code={i} data-codebox>
                <PanelBar title="app.py" kind="python" copy />
                <pre><code>{a.code}</code></pre>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Story sections: writing on one side, the illustration on the other, alternating ---------- */
function Split({ label, title, flip = false, art, children }: { label: string; title: ReactNode; flip?: boolean; art: ReactNode; children: ReactNode }) {
  return (
    <div className={`split${flip ? " flip" : ""}`}>
      <div className="split-copy">
        <Label>{label}</Label>
        <h2 className="h2">{title}</h2>
        <div className="split-desc">{children}</div>
      </div>
      <div className="split-art">{art}</div>
    </div>
  );
}

function Story({ label, title, flip = false, art, children }: { label: string; title: ReactNode; flip?: boolean; art: ReactNode; children: ReactNode }) {
  return (
    <section className="sec">
      <div className="frame">
        <Split label={label} title={title} flip={flip} art={art}><p>{children}</p></Split>
      </div>
    </section>
  );
}

export function NoModelList() {
  return (
    <Story label="Any model" title="No model list to be on." art={<IsoModels />}>
      {"Busbar isn’t another proxy with a curated model catalog. You define a model name and the backends behind it. There’s no privileged protocol and no allowlist to wait for. Providers speak about six languages between them; Busbar speaks all six, so "}
      <strong>{"a new model works the day it ships, not the day we add it."}</strong>
      {" See for yourself: "}
      <a href={href("/build/")}>{"pick your models, get the config"}</a>
      {"."}
    </Story>
  );
}

export function OneEndpoint() {
  return (
    <Story label="Route" flip title={<>{"One endpoint."}<br />{"No fast-lane to opt into."}</>} art={<IsoRoute />}>
      {"Point your SDK at Busbar in whatever language your code already speaks, and Busbar translates to any upstream and picks the most performant path for each request itself. There’s no separate “passthrough” route to learn and no provider to hard-code in your URL: same-protocol calls forward without translation automatically, and your cross-provider routing and failover stay in the path either way. "}
      <strong>{"Choosing the fastest route is the control plane’s job, not something we push into your client code."}</strong>
    </Story>
  );
}

export function OneProvider() {
  return (
    <Story label="Start small" title="Already committed to one AI provider?" art={<IsoProvider />}>
      {"Busbar pays for itself before the second provider exists. Run it as a straight passthrough and your posture improves the same day: the provider key moves out of every app deployment, a runaway loop hits your cap instead of your bill, and every request shows up in your metrics. When the constraint moves, a new backend is a config lane, not a rewrite. "}
      <a href={href("/faq/#one-provider")}>{"Why add a control plane now"}</a>
      {" · "}
      <a href={href("/blog/valuable-before-the-second-provider/")}>{"the day it paid off"}</a>
    </Story>
  );
}

/* ---------- Feature cells ---------- */
type CardT = { icon: string; title: string; body: ReactNode; enables: string };

function Cards({ items }: { items: CardT[] }) {
  return (
    <div className="cells">
      {items.map((c) => (
        <article key={c.title} className="cell">
          <CardIcon name={c.icon as never} />
          <h3>{c.title}</h3>
          <p>{c.body}</p>
          <Enables>{c.enables}</Enables>
        </article>
      ))}
    </div>
  );
}

export function Reliability() {
  return (
    <section className="sec">
      <div className="frame">
        <Head label="Stay up" title="Built reliability-first" />
        <Cards
          items={[
            {
              icon: "branch",
              title: "Route: a programmable request path",
              body: "Routing is the first hook. Pick a built-in policy (weighted, cheapest, fastest, least_busy, usage) or bring your own policy: a signed in-process plugin (Rust), or any language at all via the first-party Webrequest hook plugin. Policies see each member’s cost, latency, live concurrency, budget, and rate headroom. A slow or broken hook falls back; it never blocks a request.",
              enables: "The same fail-safe machinery is built to carry PII-steering, audit, and guardrails: your own logic on the request path, in any language.",
            },
            {
              icon: "lock",
              title: "Security: native TLS & mutual TLS",
              body: "Busbar terminates TLS itself (cert and key in config, no reverse proxy required). Turn on mTLS and a client must present a certificate signed by your CA; anyone without one is rejected at the handshake, before any bearer-token check is reached.",
              enables: "Zero-trust ingress without standing up a service mesh.",
            },
            {
              icon: "chip",
              title: "A single Rust binary you own",
              body: "One static binary with no runtime, no sidecar, and no interpreter in the request path. It ships for Linux and macOS (Intel and ARM) and Windows (Intel).",
              enables: "Your infrastructure, your data path. Nothing else to deploy or patch.",
            },
          ]}
        />
      </div>
    </section>
  );
}

export function Hooks() {
  return (
    <section className="sec" id="hooks">
      <div className="frame">
        <Split label="Extend" title="Program the path." flip art={<IsoHooks />}>
          <p>
            {"Reliability earns Busbar a spot between your app and your models. "}
            <strong>{"Hooks are what that spot becomes"}</strong>
            {": a "}<strong>{"tap"}</strong>{" that watches, or a "}<strong>{"gate"}</strong>
            {" that decides: reject, restrict, route, or rewrite. Because hooks fire on Busbar’s normalized IR, you write one once and it runs against all six protocols and every provider, with failover and circuit breaking underneath it, in one hop. "}
            <strong>{"Busbar is where your AI middleware runs."}</strong>
          </p>
        </Split>
        <Cards
          items={[
            {
              icon: "eye",
              title: "Tap: watch every request",
              body: "Fire-and-forget observers on the path. A tap sees the full request and response and never blocks the hop: feed a SIEM, a compliance archive, custom alerting, and more. It runs alongside the request, so nothing waits on it.",
              enables: "A SIEM feed or compliance archive that sees every call, across every provider, from one place.",
            },
            {
              icon: "gate",
              title: "Gate: decide on the path",
              body: <>{"Fire-and-wait deciders that run before the request leaves. A gate can reject a call, restrict it to certain models, re-order or route it, or "}<strong>{"rewrite the request body outright"}</strong>{": a PII-redaction guard, a cost-and-latency router, or Headroom compressing context before it ships."}</>,
              enables: "Your policy enforced before the request runs, not reconstructed from logs after.",
            },
            {
              icon: "code",
              title: "Write once, run anywhere",
              body: <>{"Hooks fire on Busbar’s normalized IR, the one internal representation every protocol is translated into, losslessly. Write a hook once and it runs against all six wire protocols and every provider, "}<strong>{"with failover and circuit-breaking underneath it, in one hop."}</strong></>,
              enables: "One hook covers OpenAI, Anthropic, Gemini, Bedrock, Cohere, and Responses at once, with no per-provider plumbing to maintain.",
            },
          ]}
        />
      </div>
    </section>
  );
}

/* ---------- Quickstart: four steps in one navy terminal ---------- */
const QS: { t: string; code: ReactNode }[] = [
  { t: "install", code: "curl -fsSL https://getbusbar.com/install.sh | sh" },
  { t: "config.yaml", code: "providers:\n  anthropic:\n    api_key: { env: ANTHROPIC_KEY }\n\nmodels:\n  claude-sonnet:\n    provider: anthropic\n    max_concurrent: 10" },
  { t: "run", code: <>{"export ANTHROPIC_KEY=sk-ant-...\nBUSBAR_PROVIDERS=./providers.yaml \\\nBUSBAR_CONFIG=./config.yaml busbar   "}<span className="cm">{"# serving on :8080"}</span></> },
  { t: "request", code: "curl localhost:8080/v1/chat/completions \\\n  -d '{\"model\":\"claude-sonnet\",\n       \"messages\":[{\"role\":\"user\",\"content\":\"hi\"}]}'" },
];

export function Quickstart() {
  return (
    <section className="sec">
      <div className="frame">
        <Head label="Run it" title="Running in 60 seconds">
          <p>{"One command pulls the binary and the provider catalog. Write a minimal config, point an SDK at it, and you’re serving. No sudo, no runtime, no virtualenv."}</p>
          <a href={href("/docs/getting-started/")} className="btn btn-line">{"Full walkthrough"}</a>
        </Head>
        <div className="term">
          {QS.map((s, i) => (
            <div key={s.t} className="term-step" data-codebox>
              <PanelBar title={`${String(i + 1).padStart(2, "0")}  ${s.t}`} copy />
              <pre><code>{s.code}</code></pre>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Trust: numbered cells beside a lime block, then the benchmark ---------- */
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
            <dd className="bench-track"><span className="bench-bar" style={{ width: `${Math.max(3, (r.value / max) * 100)}%` }} /></dd>
            <dd className="bench-val">{r.label}</dd>
          </div>
        ))}
      </dl>
      <p className="bench-note">{note}</p>
    </figure>
  );
}

export function Trust() {
  return (
    <section className="sec">
      <div className="frame">
        <div className="sh sh-solo"><Label>{"Prove it"}</Label></div>
        <div className="proof">
          <div className="proof-grid">
            {facts.map((f, i) => (
              <div key={f.v} className="proof-cell">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.v}</h3>
                <p>{f.k.join(" · ")}</p>
              </div>
            ))}
          </div>
          <div className="proof-lime">
            <h2 className="h2">{"Built to pass a production review"}</h2>
            <div className="btn-pair">
              <a className="btn btn-navy" href={href("/docs/getting-started/")}>{"Get started"}</a>
              <a className="btn btn-line" href={href("/performance/")}>{"See the benchmark"}</a>
            </div>
          </div>
        </div>
        <div className="bench">
          <Chart title="Overhead the gateway adds, p99 (lower is better)" rows={latency} note="Gateway p99 minus direct-to-mock p99, end to end, one fresh identical box per gateway." />
          <Chart title="Memory at rest, idle RSS (lower is better)" rows={memory} note="Same benchmark run; resident memory with the gateway idle." />
        </div>
        <div className="bench-foot">
          <p>{"Measured on the neutral field at onthebench.ai, every gateway on its own identical box against the same mock upstream, so only the gateway’s own overhead is left. Measured 2026-08-26."}</p>
          <p>
            {"Using Busbar? We’d love to put your logo here. "}
            <a href="mailto:hello@getbusbar.com?subject=Featured%20logo%20on%20getbusbar.com">{"hello@getbusbar.com"}</a>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export function Faq() {
  return (
    <section className="sec" id="faq">
      <div className="frame">
        <Head label="Ask" title="Frequently asked questions">
          <p>
            {"Straight answers on models, providers, failover, state, and licensing. "}
            <a href={href("/faq/")}>{"All questions"}</a>
            {" · "}
            <a href="https://github.com/GetBusbar/busbar/discussions" target="_blank" rel="noopener">{"Ask on GitHub"}</a>
          </p>
        </Head>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details key={f.q} className="faq-item">
              <summary>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <span className="faq-q">{f.q}</span>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <div className="faq-a" dangerouslySetInnerHTML={{ __html: f.a }} />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA: pixel mark on a ruled panel, lime block ---------- */
export function Cta() {
  return (
    <section className="sec" aria-labelledby="cta-title">
      <div className="frame">
        <div className="cta">
          <div className="cta-art"><PixelMark /></div>
          <div className="cta-lime">
            <h2 id="cta-title" className="h2">{"Your AI control plane, running in a minute."}</h2>
            <p>{"One static binary in your own infrastructure. Point the SDK you already use at it, and every provider is a config lane away, with failover, budgets, and per-request cost built in."}</p>
            <div className="btn-pair">
              <a className="btn btn-navy" href={href("/docs/getting-started/")}>{"Get started"}</a>
              <a className="btn btn-line" href="https://github.com/GetBusbar/busbar" target="_blank" rel="noopener">{"View on GitHub"}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
const COLS: { label: string; links: [string, string][] }[] = [
  { label: "Docs", links: [["Why Busbar", "/docs/why-busbar/"], ["Getting Started", "/docs/getting-started/"], ["Migrate from LiteLLM", "/migrate/litellm/"], ["Performance", "/performance/"], ["Routing", "/docs/routing/"], ["Reliability", "/docs/reliability/"], ["FAQ", "/faq/"]] },
  { label: "Reference", links: [["Config builder", "/build/"], ["Configuration", "/docs/configuration/"], ["Providers", "/docs/providers/"], ["Protocols", "/docs/protocols/"], ["API reference", "/docs/api/"], ["SDKs", "/docs/sdks/"], ["Deploy", "/docs/deploy/"], ["Security", "/security/"]] },
  { label: "Project", links: [["Download", "/download/"], ["GitHub", "https://github.com/GetBusbar/busbar"], ["Changelog", "/docs/changelog/"], ["Blog", "/blog/"], ["Apache-2.0", "https://github.com/GetBusbar/busbar/blob/main/LICENSE"], ["llms.txt", "/llms.txt"]] },
  { label: "Company", links: [["About", "/about/"], ["Contact", "/contact/"], ["Investors", "/investors/"], ["Brand assets", "/brand/"], ["Privacy Policy", "/legal/privacy/"], ["Terms of Service", "/legal/terms/"], ["Legal", "/legal/"]] },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="frame">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/brand/busbar-lockup-dark.svg" alt="Busbar" width="104" height="33" />
            <p className="footer-tag">{"Your AI Control Plane."}</p>
            <p className="footer-desc">{"A single self-hosted Rust binary between your applications and every AI provider: routing, lossless translation, and in-flight failover."}</p>
            <p className="footer-meta"><span>{"Open source"}</span><span>{"Apache-2.0"}</span><span>{"Self-hosted"}</span></p>
            <a href="mailto:hello@getbusbar.com">{"hello@getbusbar.com"}</a>
          </div>
          <nav className="footer-cols">
            {COLS.map((c) => (
              <div key={c.label}>
                <p className="footer-col-label">{c.label}</p>
                {c.links.map(([t, u]) => <a key={t} href={u.startsWith("http") ? u : href(u)}>{t}</a>)}
              </div>
            ))}
          </nav>
        </div>
        <div className="footer-base">
          <span>{"© 2026 Busbar, Inc."}</span>
          <span>{"One endpoint. Every protocol, every capability. Losslessly."}</span>
        </div>
      </div>
    </footer>
  );
}
