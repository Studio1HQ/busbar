"use client";

/* "What Busbar does for you": the five capabilities as a stepper (Vartalap pattern).
   Left: numbered capabilities; the open one shows its full copy (unchanged from
   getbusbar.com). Right: one example request, shown as text, at that step. */
import { useEffect, useState, type ReactNode } from "react";

type Line = { who: string; text: string };

export const STEPS: { title: string; label: string; status: string; body: ReactNode; enables: string; lines: Line[] }[] = [
  {
    title: "Observability",
    label: "Observe",
    status: "Metered",
    body: (
      <>
        {"Every request lands in Prometheus counters and latency histograms broken out by pool, protocol, and outcome. Label a key "}
        <code>{"team: growth"}</code>
        {" at mint and its token and spend gauges carry that label straight into your dashboards. A live "}
        <code>{"/stats"}</code>
        {" snapshot shows every model lane’s health, budget, and in-flight load, and OTLP traces or a request-log webhook plug into whatever you already run."}
      </>
    ),
    enables: "See usage, cost, tokens, and latency by team or project without wiring your own metering.",
    lines: [
      { who: "Request", text: "Counted by pool, protocol, and outcome" },
      { who: "Key label", text: "team: growth, carried into token and spend gauges" },
      { who: "/stats", text: "Lane health, budget, and in-flight load, live" },
      { who: "Export", text: "OTLP traces or a request-log webhook" },
    ],
  },
  {
    title: "Governance",
    label: "Govern",
    status: "Admitted",
    body: "Every virtual key binds to a budget group, and groups nest: a person under a team, a team under the org. A request is admitted only if every limit in that chain (request rate, token rate, concurrency, dollar budget) is under cap, checked and charged as one atomic step before the call is forwarded. Mint a key scoped to a group, watch its spend live, revoke it instantly.",
    enables: "Budgets enforced before a request runs, not discovered on next month’s invoice.",
    lines: [
      { who: "Key", text: "Bound to a budget group" },
      { who: "Chain", text: "Person → team → org" },
      { who: "Check", text: "Request rate, token rate, concurrency, dollar budget" },
      { who: "Result", text: "Under cap: checked and charged in one atomic step" },
    ],
  },
  {
    title: "Credential scoping",
    label: "Secure",
    status: "Signed by Busbar",
    body: "Every app gets a Busbar token, never your provider’s raw API key. By default Busbar holds the real credential and signs each upstream call itself, so a leaked app token can spend against its budget but can’t walk off with your OpenAI or Anthropic secret. Rotating a vendor key is one restart in one place, not a deploy sweep across every service that embedded it.",
    enables: "Provider keys move out of your apps and into one place you control.",
    lines: [
      { who: "App", text: "Sends its Busbar token" },
      { who: "Busbar", text: "Holds the real provider credential" },
      { who: "Upstream", text: "Call signed by Busbar itself" },
      { who: "Rotation", text: "One restart, in one place" },
    ],
  },
  {
    title: "Operational reliability",
    label: "Recover",
    status: "Rerouted",
    body: "Every provider lane carries its own circuit breaker, and every failure is attributed to a cause, not just counted: a client error, a transient upstream failure or rate limit, a hard-down (auth or billing), and a context-length overflow are each handled differently instead of retried into a wall. A failed attempt reroutes to another lane before the first byte reaches your client.",
    enables: "A flaky provider gets pulled and probed back gently; one outage doesn’t stall your pipeline.",
    lines: [
      { who: "Lane A", text: "Transient upstream failure, attributed to its cause" },
      { who: "Breaker", text: "Lane pulled, probed back gently" },
      { who: "Lane B", text: "Attempt rerouted to another lane" },
      { who: "Client", text: "Before the first byte reaches you" },
    ],
  },
  {
    title: "Universal API",
    label: "Translate",
    status: "Translated",
    body: "Busbar speaks six wire protocols natively on both sides (OpenAI, Anthropic, Gemini, Bedrock, Cohere, and the Responses API), bridged through one internal format that carries the features the protocols share. System prompts, tool calls, structured-output schemas, and Bedrock’s own tool-use blocks survive the hop losslessly, in either direction.",
    enables: "Point whichever SDK your code already speaks at one URL and reach every model through it.",
    lines: [
      { who: "In", text: "Any of six wire protocols" },
      { who: "Bridge", text: "One internal format" },
      { who: "Kept", text: "System prompts, tool calls, structured-output schemas" },
      { who: "Out", text: "Any of six wire protocols, losslessly" },
    ],
  },
];

export const FIELDS = [
  ["Metered", "By pool, protocol, outcome", 0],
  ["Admitted", "Every limit under cap", 1],
  ["Credential", "Held by Busbar", 2],
  ["Lane", "Healthy, failover ready", 3],
  ["Protocol", "Translated losslessly", 4],
] as const;

export default function WhatItDoes() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((s) => (s + 1) % STEPS.length), 7000);
    return () => clearInterval(t);
  }, [auto]);

  const step = STEPS[active];

  return (
    <section className="features wrap does">
      <p className="chapter" data-aux="saffron">{"Control"}</p>
      <h2 className="section-title">{"What Busbar does for you"}</h2>
      <div className="does-grid">
        <ol className="does-steps">
          {STEPS.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.title} className={on ? "is-on" : undefined}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setActive(i);
                    setAuto(false);
                  }}
                >
                  <span className="does-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="does-text">
                    <span className="does-label">{s.label}</span>
                    <span className="does-title">{s.title}</span>
                    {on && (
                      <span className="does-body rise">
                        <span className="does-copy">{s.body}</span>
                        <span className="does-enables">
                          <span className="does-enables-k">{"Enables"}</span>
                          <span className="does-enables-v">{s.enables}</span>
                        </span>
                      </span>
                    )}
                  </span>
                </button>
                {on && <span key={`${active}-${auto}`} data-auto={auto} className="does-progress" />}
              </li>
            );
          })}
        </ol>

        <div className="does-panel-wrap">
          <div className="does-panel">
            <div className="does-panel-head">
              <span className="does-dot" />
              <span className="does-head-t">{"Example request"}</span>
              <span className="does-segs" aria-hidden="true">
                {STEPS.map((x, i) => (
                  <span key={x.title} className={i <= active ? "is-on" : undefined} />
                ))}
              </span>
              <span className="does-step">{`${active + 1} / ${STEPS.length}`}</span>
            </div>
            <div className="does-panel-body">
              <div className="does-panel-title">
                <h3>{step.title}</h3>
                <span className="does-status">{step.status}</span>
              </div>
              <p className="does-panel-sub">{"What Busbar does with one request at this step, shown as text."}</p>
              <ol key={active} className="does-lines">
                {step.lines.map((l, i) => (
                  <li key={l.text} className="rise" style={{ animationDelay: `${i * 0.1}s` }}>
                    <span className="does-line-k">{l.who}</span>
                    <span className="does-line-v">{l.text}</span>
                  </li>
                ))}
              </ol>
              <div className="does-state">
                <p className="does-state-t">{"Request state"}</p>
                <dl className="does-fields">
                  {FIELDS.map(([k, v, from]) => (
                    <div key={k} className={active >= from ? "is-set" : undefined}>
                      <dt>{k}</dt>
                      <dd>{active >= from ? v : "Pending"}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
