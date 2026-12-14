/* FAQ: questions and answers from getbusbar.com/faq (Busbar's own content). */
import { href } from "@/lib/site";

const faqs: { q: string; a: string }[] = [
  {
    "q": "Which models does Busbar support?",
    "a": "<p> All of them, and here's why that isn't a boast. Models are built by providers: Anthropic, DeepSeek, Z.ai, Alibaba, Moonshot, xAI. Each provider speaks a language for reaching its models: a wire protocol, and there are only about six in the world (OpenAI-compatible, Anthropic, Gemini, Bedrock, Cohere, Responses). Busbar speaks all six. So it supports every provider, and therefore every model, out of the box. There is no model list to be on, because a model name in Busbar is a config value you define, pointed at whichever provider serves it. </p><p> In practice: GPT and o-series (OpenAI), Gemini (Google), Claude (Anthropic or Bedrock), Qwen (DashScope), DeepSeek, GLM (Z.ai), Mistral, Grok (xAI), Kimi (Moonshot), Command (Cohere), and Llama on Groq, Together, Fireworks, and friends, via the 114 verified providers in the shipped catalog. Community fine-tunes ride the hosts that serve them: DeepInfra, Novita, Featherless, and the other aggregators. And when a new model ships, there is nothing to wait for: it works the moment its provider serves it, because the model name is your config value, not our release note. If you want a hosted aggregator's entire menu, OpenRouter itself is a catalog entry, so anything it serves is one lane away, with Busbar's failover and budgets on top. The full maker-to-language lookup lives on the <a href=\"https://getbusbar.com/docs/providers/#who-speaks-what-the-model-landscape-as-a-lookup\">providers page</a>, or skip the reading: <a href=\"https://getbusbar.com/build/\">pick your models in the config builder</a> and copy the YAML. </p>"
  },
  {
    "q": "Provider X isn't in your catalog.",
    "a": "<p> The catalog is a convenience, not a boundary. Any provider that speaks one of the six protocols, including any OpenAI-compatible endpoint and local runtimes like Ollama or vLLM, is a few lines in your own <code>providers.yaml</code>: a name, a <code>base_url</code>, the env var holding its key. <a href=\"https://getbusbar.com/docs/providers/\">Adding a provider</a> walks through it, or <a href=\"https://getbusbar.com/build/\">build your config</a> interactively: cloud backends like Azure OpenAI and Oracle OCI come as fill-in templates. </p><p> The genuine gap is a provider whose wire format is none of the six. That needs new translator code, and it's the one case where you'd wait on us. </p>"
  },
  {
    "q": "Is Busbar a gateway or a control plane?",
    "a": "<p> A control plane, and the difference matters. A gateway forwards LLM traffic. A control plane decides: whose fault a failure was, whether the request is inside its budget and rate limit, which pool member should serve it, and whether to fail over mid-flight. Busbar is an AI control plane: it makes those decisions in your infrastructure, before the request is forwarded, at a cost of about 33 microseconds of its own compute (its <code>busbar;dur</code>; end-to-end, including the network hop, added latency is about 83 µs p99). And it covers more than LLMs: chat, embeddings, images, audio, moderations, and rerank, across every provider. </p><p> One test separates the two words from marketing: a control plane that lives in your data path had better cost nothing to pass through, and every one of its decisions had better work air-gapped. Busbar passes both. It is a single Rust binary, complete on its own: everything it does here works air-gapped, and that is permanent. Nothing in it phones home to us. </p>"
  },
  {
    "q": "Why not just use LiteLLM?",
    "a": "<p> If you want an in-process Python router library with a big preconfigured catalog, LiteLLM is the right call, and we say so. On coverage itself the counts mislead: LiteLLM lists providers, Busbar speaks protocols, and any provider on one of the six, including every OpenAI-compatible endpoint, is a minute of YAML in your own <code>providers.yaml</code>, or a couple of clicks in the <a href=\"https://getbusbar.com/build/\">config builder</a>. If this layer is production infrastructure carrying all of your AI traffic, the differences start to matter: no privileged protocol, a fault-attributed circuit breaker, and a runtime footprint measured in microseconds and megabytes. The full comparison, with their numbers cited to their docs, is at <a href=\"https://getbusbar.com/vs/litellm/\">Busbar vs LiteLLM</a>. </p>"
  },
  {
    "q": "Why not just use OpenRouter?",
    "a": "<p> Different side of a different line. OpenRouter is hosted: every prompt goes through their servers, and that's fine for many teams and disqualifying for others. Busbar runs in your infrastructure; the only external traffic is the provider calls you configure. The rest is at <a href=\"https://getbusbar.com/vs/openrouter/\">Busbar vs OpenRouter</a>. </p>"
  },
  {
    "q": "Why not just use Bifrost?",
    "a": "<p> Bifrost is a real, working Go gateway, so rather than argue from the outside we ran the <strong>identical benchmark on both</strong>: same box, same method, the same 2-to-16 core sweep, each request a unique body so every one is real proxy work. Both scale linearly with cores; where Bifrost is good, we say so. The difference is off the microbenchmark: a real model call takes 100&nbsp;ms to seconds, so any gateway's microseconds are noise, and the numbers that actually decide a deployment take over. Busbar sustains several times the throughput per core, and its memory stays flat where Bifrost's climbs: in our own extended soak testing we watched Bifrost's RSS climb unbounded until it OOM-killed the box, and it's not just us: onthebench's public harness measures the same leak at ~59&nbsp;MiB/min (still rising at the end of the run) while Busbar holds flat and recovers to idle when the load stops. Where its own published numbers didn't reproduce, we show our work. Add lossless translation across six wire protocols in and out and a fault-attributed breaker with in-flight failover. The honest head-to-head, run on their own benchmark, is at <a href=\"https://getbusbar.com/vs/bifrost/\">Busbar vs Bifrost</a>. </p>"
  },
  {
    "q": "We're locked to one provider for compliance reasons. Why add a control plane now?",
    "a": "<p> Because Busbar is valuable before the second provider exists. Say your data involves PHI and your BAA covers AWS, so everything runs through Bedrock. Point your Bedrock SDK's <code>endpoint_url</code> at Busbar today and change nothing else: same-protocol traffic passes through byte-for-byte, and since Busbar runs in your infrastructure, no new entity enters the data path. Your BAAs remain with your providers. </p><p> That bare passthrough is already a safer posture than calling the provider directly, before you enable a single feature. Your provider key moves out of every app deployment and into one process, so a leaked app credential is no longer a leaked provider account, and rotating the real key takes one restart. <code>max_concurrent</code> caps a runaway loop at your ceiling instead of your bill. Every request becomes visible in <code>/metrics</code> and <code>/stats</code> where direct SDK calls are invisible. And the request path is hardened: SSRF-guarded upstreams, constant-time token checks, body caps, secrets never logged. We run Busbar exactly this way ourselves: one provider, straight passthrough, no features enabled. </p><p> Turn on governance when you want more: per-team virtual keys with budget caps and rate limits, spend tracked per key and queryable, and a per-request audit webhook. Caps are enforced before a request is forwarded, atomically, so a runaway loop stops at the limit instead of showing up on the invoice. All of it on your one provider, today. </p><p> Then the constraint moves, as constraints do: you sign a direct BAA with Anthropic, or a cheaper model fits a workload, or a provider has a bad month. Adding that backend is a lane in <code>config.yaml</code>. Your application code, written against the Bedrock SDK, never changes and never learns which model answered. Without the control plane already in place, that same day starts with rewriting every AI integration you own. The endpoint swap is a one-line change; the future it buys is free. </p>"
  },
  {
    "q": "What happens if a provider fails mid-stream?",
    "a": "<p> Before the first byte reaches your client, Busbar reroutes to the next lane in the pool, even on a streaming request. That boundary covers most real failures: connection errors, timeouts, rate limits, and 5xx responses all arrive before any content does. </p><p> After the first byte, no gateway or control plane can save the request, and you should distrust any that claims otherwise: a stream is a stateful continuation, a byte sent cannot be unsent, and a different provider cannot resume another's generation. What Busbar does instead is record the fault against the lane and emit a clean, native-format error in your protocol, so your client library fails fast instead of hanging. The full boundary is documented at <a href=\"https://getbusbar.com/docs/failover/\">In-flight failover</a>. </p>"
  },
  {
    "q": "Do I need Valkey or a database?",
    "a": "<p> No. Breaker state, rate windows, and routing state live in the process, and governance, if you enable it, enforces from in-memory counters. There is nothing to provision, and \"deploy\" means copying one ~12 MB binary and a YAML file. </p><p> When you do want durability or state shared across a cluster, that's a plugin, not a dependency: as of 1.5.0 the SQLite, Postgres, Valkey, and MySQL governance stores are signed, drop-in plugins Busbar verifies and loads (see <a href=\"https://getbusbar.com/plugins/\">the plugin store</a>). A single node still needs none of them, and the binary without them stays lean. </p>"
  },
  {
    "q": "What does the Apache-2.0 license require from me?",
    "a": "<p> Almost nothing, and that's the point. Busbar is licensed under the Apache License 2.0: a permissive license with no copyleft. Use it commercially, run it as an internal or customer-facing service, modify it privately, embed it in your own products. You are never required to publish your changes, your configs, or the applications that call it. </p><p> What it does ask: keep the license and copyright notices with the code if you redistribute it, and note significant changes if you distribute a modified version. In return you also get an express patent grant from every contributor. If your legal team wants it in writing, that's <a href=\"https://github.com/GetBusbar/busbar/blob/main/LICENSE\">the license itself</a>, and this paragraph isn't legal advice. </p>"
  }
];

export default function Faq() {
  return (
    <section className="faq core wrap" id="faq">
      <div className="faq-head">
        <h2>{"Frequently asked questions"}</h2>
        <p>
          {"Straight answers on models, providers, failover, state, and licensing. "}
          <a href={href("/faq/")}>{"All questions"}</a>
          {" · "}
          <a href="https://github.com/GetBusbar/busbar/discussions" target="_blank" rel="noopener">{"Ask on GitHub"}</a>
        </p>
      </div>
      <div className="faq-list">
        {faqs.map((f, i) => (
          <details key={f.q} className="faq-item" open={i === 0}>
            <summary>
              <span className="faq-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="faq-q">{f.q}</span>
              <span className="faq-icon" aria-hidden="true" />
            </summary>
            <div className="faq-a" dangerouslySetInnerHTML={{ __html: f.a }} />
          </details>
        ))}
      </div>
    </section>
  );
}
