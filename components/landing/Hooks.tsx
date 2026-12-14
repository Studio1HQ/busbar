/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
import FlowPanel from "./FlowPanel";

export default function Hooks() {
  return (
    <section className="hooks" id="hooks">
      <div className="core wrap">
        <div className="core-inner">
          <h2>{"Program the path."}</h2>
          <p>
            {" Reliability earns Busbar a spot between your app and your models. "}
            <strong>{"Hooks are what that spot becomes"}</strong>
            {": a "}
            <strong>{"tap"}</strong>
            {" that watches, or a "}
            <strong>{"gate"}</strong>
            {" that decides: reject, restrict, route, or rewrite. Because hooks fire on Busbar’s normalized IR, you write one once and it runs against all six protocols and every provider, with failover and circuit breaking underneath it, in one hop. "}
            <strong>{"Busbar is where your AI middleware runs."}</strong>
          </p>
        </div>
        <FlowPanel
          label="Requests pass through Busbar hooks, taps and gates, on the way to every provider"
          leftLabel="Your apps · any protocol"
          left={[{ text: "OpenAI · Anthropic" }, { text: "Gemini · Bedrock" }, { text: "Cohere · Responses" }]}
          tags={["Tap", "Gate"]}
          tags2={["Reject", "Restrict", "Route", "Rewrite"]}
          sub="normalized IR · one hop"
          rightLabel="Every provider"
          right={[{ text: "Anthropic · OpenAI" }, { text: "Gemini · Bedrock" }, { text: "+ more", more: true }]}
        />
      </div>
      <div className="features wrap">
        <div className="feature-grid feature-grid-3">
          <article className="feature">
            <h3>{"Tap: watch every request"}</h3>
            <p>
              {"Fire-and-forget observers on the path. A tap sees the full request and response and never blocks the hop: feed a SIEM, a compliance archive, custom alerting, and more. It runs alongside the request, so nothing waits on it."}
            </p>
            <p className="enables">
              <span>{"Enables"}</span>
              {" "}
              <span>
                {"A SIEM feed or compliance archive that sees every call, across every provider, from one place."}
              </span>
            </p>
          </article>
          <article className="feature">
            <h3>{"Gate: decide on the path"}</h3>
            <p>
              {"Fire-and-wait deciders that run before the request leaves. A gate can reject a call, restrict it to certain models, re-order or route it, or "}
              <strong>{"rewrite the request body outright"}</strong>
              {": a PII-redaction guard, a cost-and-latency router, or Headroom compressing context before it ships."}
            </p>
            <p className="enables">
              <span>{"Enables"}</span>
              {" "}
              <span>{"Your policy enforced before the request runs, not reconstructed from logs after."}</span>
            </p>
          </article>
          <article className="feature">
            <h3>{"Write once, run anywhere"}</h3>
            <p>
              {"Hooks fire on Busbar’s normalized IR, the one internal representation every protocol is translated into, losslessly. Write a hook once and it runs against all six wire protocols and every provider, "}
              <strong>{"with failover and circuit-breaking underneath it, in one hop."}</strong>
            </p>
            <p className="enables">
              <span>{"Enables"}</span>
              {" "}
              <span>
                {"One hook covers OpenAI, Anthropic, Gemini, Bedrock, Cohere, and Responses at once, with no per-provider plumbing to maintain."}
              </span>
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
