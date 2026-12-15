/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
import { ArtCredentials, ArtGovernance, ArtObservability, ArtReliability, ArtUniversal } from "./IsoScenes";

export default function WhatItDoes() {
  return (
    <section className="features wrap">
      <h2 className="section-title">{"What Busbar does for you"}</h2>
      <div className="feature-grid feature-grid-5">
        <article className="feature">
          <ArtObservability />
            <h3>{"Observability"}</h3>
          <p>
            {"Every request lands in Prometheus counters and latency histograms broken out by pool, protocol, and outcome. Label a key "}
            <code>{"team: growth"}</code>
            {" at mint and its token and spend gauges carry that label straight into your dashboards. A live "}
            <code>{"/stats"}</code>
            {" snapshot shows every model lane’s health, budget, and in-flight load, and OTLP traces or a request-log webhook plug into whatever you already run."}
          </p>
          <p className="enables">
            <span>{"Enables"}</span>
            {" "}
            <span>
              {"See usage, cost, tokens, and latency by team or project without wiring your own metering."}
            </span>
          </p>
        </article>
        <article className="feature">
          <ArtGovernance />
            <h3>{"Governance"}</h3>
          <p>
            {"Every virtual key binds to a budget group, and groups nest: a person under a team, a team under the org. A request is admitted only if every limit in that chain (request rate, token rate, concurrency, dollar budget) is under cap, checked and charged as one atomic step before the call is forwarded. Mint a key scoped to a group, watch its spend live, revoke it instantly."}
          </p>
          <p className="enables">
            <span>{"Enables"}</span>
            {" "}
            <span>{"Budgets enforced before a request runs, not discovered on next month’s invoice."}</span>
          </p>
        </article>
        <article className="feature">
          <ArtCredentials />
            <h3>{"Credential scoping"}</h3>
          <p>
            {"Every app gets a Busbar token, never your provider’s raw API key. By default Busbar holds the real credential and signs each upstream call itself, so a leaked app token can spend against its budget but can’t walk off with your OpenAI or Anthropic secret. Rotating a vendor key is one restart in one place, not a deploy sweep across every service that embedded it."}
          </p>
          <p className="enables">
            <span>{"Enables"}</span>
            {" "}
            <span>{"Provider keys move out of your apps and into one place you control."}</span>
          </p>
        </article>
        <article className="feature">
          <ArtReliability />
            <h3>{"Operational reliability"}</h3>
          <p>
            {"Every provider lane carries its own circuit breaker, and every failure is attributed to a cause, not just counted: a client error, a transient upstream failure or rate limit, a hard-down (auth or billing), and a context-length overflow are each handled differently instead of retried into a wall. A failed attempt reroutes to another lane before the first byte reaches your client."}
          </p>
          <p className="enables">
            <span>{"Enables"}</span>
            {" "}
            <span>
              {"A flaky provider gets pulled and probed back gently; one outage doesn’t stall your pipeline."}
            </span>
          </p>
        </article>
        <article className="feature">
          <ArtUniversal />
            <h3>{"Universal API"}</h3>
          <p>
            {"Busbar speaks six wire protocols natively on both sides (OpenAI, Anthropic, Gemini, Bedrock, Cohere, and the Responses API), bridged through one internal format that carries the features the protocols share. System prompts, tool calls, structured-output schemas, and Bedrock’s own tool-use blocks survive the hop losslessly, in either direction."}
          </p>
          <p className="enables">
            <span>{"Enables"}</span>
            {" "}
            <span>
              {"Point whichever SDK your code already speaks at one URL and reach every model through it."}
            </span>
          </p>
        </article>
      </div>
    </section>
  );
}
