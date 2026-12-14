/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
import FlowPanel from "./FlowPanel";

export default function OneEndpoint() {
  return (
    <section className="core wrap">
      <div className="core-grid route-grid">
        <FlowPanel
          label="One request in any protocol; Busbar picks the fastest provider lane"
          leftLabel="Your SDK"
          left={[{ text: "request · any protocol" }]}
          tags={["Translate", "Route", "Failover"]}
          sub="fastest path · automatic"
          rightLabel="Backends"
          right={[{ text: "Anthropic", id: "route-node-0" }, { text: "OpenAI", id: "route-node-1" }, { text: "Gemini", id: "route-node-2" }]}
          outIds={["route-out-0", "route-out-1", "route-out-2"]}
        />
        <div className="core-inner">
          <h2>
            {"One endpoint."}
            <br />
            {"No fast-lane to opt into."}
          </h2>
          <p>
            {" Point your SDK at Busbar in whatever language your code already speaks, and Busbar translates to any upstream and picks the most performant path for each request itself. There’s no separate “passthrough” route to learn and no provider to hard-code in your URL: same-protocol calls forward without translation automatically, and your cross-provider routing and failover stay in the path either way. "}
            <strong>
              {"Choosing the fastest route is the control plane’s job, not something we push into your client code."}
            </strong>
          </p>
        </div>
      </div>
    </section>
  );
}
