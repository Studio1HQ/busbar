/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
import { href } from "@/lib/site";
import FlowPanel from "./FlowPanel";

export default function NoModelList() {
  return (
    <section className="core wrap">
      <div className="core-inner">
        <h2>{"No model list to be on."}</h2>
        <p>
          {" Busbar isn’t another proxy with a curated model catalog. You define a model name and the backends behind it. There’s no privileged protocol and no allowlist to wait for. Providers speak about six languages between them; Busbar speaks all six, so "}
          <strong>{"a new model works the day it ships, not the day we add it."}</strong>
          {" See for yourself: "}
          <a href={href("/build/")}>{"pick your models, get the config"}</a>
          {". "}
        </p>
      </div>
      <FlowPanel
        label="Any SDK in, through Busbar, to the model names and backends you define"
        leftLabel="Your SDK · any of six"
        left={[{ text: "OpenAI · Anthropic" }, { text: "Gemini · Bedrock" }, { text: "Cohere · Responses" }]}
        tags={["Translate", "Route"]}
        sub="no catalog · no allowlist"
        rightLabel="Your models"
        right={[{ text: "Model names you define" }, { text: "Backends behind them" }, { text: "+ new on day one", more: true }]}
      />
    </section>
  );
}
