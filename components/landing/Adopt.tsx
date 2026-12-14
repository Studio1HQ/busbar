/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
import { AiLogo } from "./AiLogo";

export default function Adopt() {
  return (
    <section className="adopt wrap" id="adopt">
      <div className="adopt-grid">
        <div className="adopt-copy">
          <h2>{"Adopting it is a two-line swap."}</h2>
          <p className="adopt-slide is-active" data-adopt-copy="0">
            {"Already speak "}
            <strong className="adopt-proto">{"OpenAI"}</strong>
            {"? Point the SDK at busbar and pick a pool by name. The request, left as OpenAI, may have been served by Anthropic and came back as OpenAI, translated both ways."}
          </p>
          <p className="adopt-slide" data-adopt-copy="1">
            {"Already speak "}
            <strong className="adopt-proto">{"Anthropic"}</strong>
            {"? Point the Anthropic SDK at busbar and pick a pool by name. The request, left as Anthropic, may have been served by OpenAI and came back as Anthropic, translated both ways."}
          </p>
          <p className="adopt-slide" data-adopt-copy="2">
            {"Already speak "}
            <strong className="adopt-proto">{"Gemini"}</strong>
            {"? Point the google-genai SDK at busbar and pick a pool by name. The request, left as Gemini, may have been served by Bedrock and came back as Gemini, translated both ways."}
          </p>
          <p className="adopt-slide" data-adopt-copy="3">
            {"Already speak "}
            <strong className="adopt-proto">{"Amazon Bedrock"}</strong>
            {"? Point boto3 at busbar and pick a pool by name. The request, left as Bedrock, may have been served by Anthropic and came back as Bedrock, translated both ways."}
          </p>
          <p className="adopt-slide" data-adopt-copy="4">
            {"Already speak "}
            <strong className="adopt-proto">{"Cohere"}</strong>
            {"? Point the Cohere SDK at busbar and pick a pool by name. The request, left as Cohere, may have been served by Gemini and came back as Cohere, translated both ways."}
          </p>
          <p className="adopt-slide" data-adopt-copy="5">
            {"On the "}
            <strong className="adopt-proto">{"OpenAI Responses"}</strong>
            {" API? Same SDK, same two lines. The request, left as a Responses call, may have been served by Cohere and came back as Responses, translated both ways."}
          </p>
          <p className="adopt-kicker">
            <strong>{"The model name is a config value, not a code dependency."}</strong>
          </p>
          <div className="adopt-dots" aria-label="Choose an SDK">
            <button type="button" data-adopt-dot="0" aria-current="true"><AiLogo name="OpenAI" />OpenAI</button>
            <button type="button" data-adopt-dot="1" aria-current="false"><AiLogo name="Anthropic" />Anthropic</button>
            <button type="button" data-adopt-dot="2" aria-current="false"><AiLogo name="Gemini" />Gemini</button>
            <button type="button" data-adopt-dot="3" aria-current="false"><AiLogo name="Bedrock" />Bedrock</button>
            <button type="button" data-adopt-dot="4" aria-current="false"><AiLogo name="Cohere" />Cohere</button>
            <button type="button" data-adopt-dot="5" aria-current="false"><AiLogo name="Responses" />Responses</button>
          </div>
        </div>
        <div className="hero-demo">
          <div className="code-card adopt-slide is-active" data-adopt-code="0">
            <div className="code-head">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
              {" "}
              <span className="code-file">{"app.py"}</span>
              <button type="button" className="copy-btn" data-copy>{"Copy"}</button>
            </div>
            <pre><code><span className="cm">{"# Already speak OpenAI? Just swap the base URL."}</span>{"\n"}<span className="del">{"- client = OpenAI(api_key=OPENAI_KEY)"}</span>{"\n"}<span className="add">{"+ client = OpenAI("}</span>{"\n"}<span className="add">{"+     api_key=BUSBAR_TOKEN,"}</span>{"\n"}<span className="add">{"+     base_url="}<span className="str">{"\"http://busbar:8080\""}</span>{","}</span>{"\n"}<span className="add">{"+ )"}</span>{"\n\n"}<span className="cm">{"  # \"fast\" = a pool you define in config:"}</span>{"\n"}<span className="cm">{"  # 80% Claude / 20% GPT-4o, Gemini on failover."}</span>{"\n  client.chat.completions.create(\n      model="}<span className="str">{"\"fast\""}</span>{",\n      messages=[{"}<span className="str">{"\"role\""}</span>{": "}<span className="str">{"\"user\""}</span>{", "}<span className="str">{"\"content\""}</span>{": "}<span className="str">{"\"Hi!\""}</span>{"}],\n  )"}</code></pre>
          </div>
          <div className="code-card adopt-slide" data-adopt-code="1">
            <div className="code-head">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
              {" "}
              <span className="code-file">{"app.py"}</span>
              <button type="button" className="copy-btn" data-copy>{"Copy"}</button>
            </div>
            <pre><code><span className="cm">{"# Already speak Anthropic? Just swap the base URL."}</span>{"\n"}<span className="del">{"- client = Anthropic(api_key=ANTHROPIC_KEY)"}</span>{"\n"}<span className="add">{"+ client = Anthropic("}</span>{"\n"}<span className="add">{"+     api_key=BUSBAR_TOKEN,"}</span>{"\n"}<span className="add">{"+     base_url="}<span className="str">{"\"http://busbar:8080\""}</span>{","}</span>{"\n"}<span className="add">{"+ )"}</span>{"\n\n"}<span className="cm">{"  # \"fast\" = a pool you define in config:"}</span>{"\n"}<span className="cm">{"  # 80% Claude / 20% GPT-4o, Gemini on failover."}</span>{"\n  client.messages.create(\n      model="}<span className="str">{"\"fast\""}</span>{", max_tokens=1024,\n      messages=[{"}<span className="str">{"\"role\""}</span>{": "}<span className="str">{"\"user\""}</span>{", "}<span className="str">{"\"content\""}</span>{": "}<span className="str">{"\"Hi!\""}</span>{"}],\n  )"}</code></pre>
          </div>
          <div className="code-card adopt-slide" data-adopt-code="2">
            <div className="code-head">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
              {" "}
              <span className="code-file">{"app.py"}</span>
              <button type="button" className="copy-btn" data-copy>{"Copy"}</button>
            </div>
            <pre><code><span className="cm">{"# Already speak Gemini? Just swap the base URL."}</span>{"\n"}<span className="del">{"- client = genai.Client(api_key=GEMINI_KEY)"}</span>{"\n"}<span className="add">{"+ client = genai.Client("}</span>{"\n"}<span className="add">{"+     api_key=BUSBAR_TOKEN,"}</span>{"\n"}<span className="add">{"+     http_options={"}<span className="str">{"\"base_url\""}</span>{": "}<span className="str">{"\"http://busbar:8080\""}</span>{"},"}</span>{"\n"}<span className="add">{"+ )"}</span>{"\n\n"}<span className="cm">{"  # \"fast\" = a pool you define in config:"}</span>{"\n"}<span className="cm">{"  # 80% Claude / 20% GPT-4o, Gemini on failover."}</span>{"\n  client.models.generate_content(\n      model="}<span className="str">{"\"fast\""}</span>{",\n      contents="}<span className="str">{"\"Hi!\""}</span>{",\n  )"}</code></pre>
          </div>
          <div className="code-card adopt-slide" data-adopt-code="3">
            <div className="code-head">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
              {" "}
              <span className="code-file">{"app.py"}</span>
              <button type="button" className="copy-btn" data-copy>{"Copy"}</button>
            </div>
            <pre><code><span className="cm">{"# Already speak Bedrock? Just swap the endpoint."}</span>{"\n"}<span className="del">{"- bedrock = boto3.client("}<span className="str">{"\"bedrock-runtime\""}</span>{")"}</span>{"\n"}<span className="add">{"+ bedrock = boto3.client("}</span>{"\n"}<span className="add">{"+     "}<span className="str">{"\"bedrock-runtime\""}</span>{","}</span>{"\n"}<span className="add">{"+     endpoint_url="}<span className="str">{"\"http://busbar:8080\""}</span>{","}</span>{"\n"}<span className="add">{"+ )"}</span>{"\n\n"}<span className="cm">{"  # \"fast\" = a pool you define in config:"}</span>{"\n"}<span className="cm">{"  # 80% Claude / 20% GPT-4o, Gemini on failover."}</span>{"\n  bedrock.converse(\n      modelId="}<span className="str">{"\"fast\""}</span>{",\n      messages=[{"}<span className="str">{"\"role\""}</span>{": "}<span className="str">{"\"user\""}</span>{", "}<span className="str">{"\"content\""}</span>{": [{"}<span className="str">{"\"text\""}</span>{": "}<span className="str">{"\"Hi!\""}</span>{"}]}],\n  )"}</code></pre>
          </div>
          <div className="code-card adopt-slide" data-adopt-code="4">
            <div className="code-head">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
              {" "}
              <span className="code-file">{"app.py"}</span>
              <button type="button" className="copy-btn" data-copy>{"Copy"}</button>
            </div>
            <pre><code><span className="cm">{"# Already speak Cohere? Just swap the base URL."}</span>{"\n"}<span className="del">{"- co = cohere.ClientV2(api_key=COHERE_KEY)"}</span>{"\n"}<span className="add">{"+ co = cohere.ClientV2("}</span>{"\n"}<span className="add">{"+     api_key=BUSBAR_TOKEN,"}</span>{"\n"}<span className="add">{"+     base_url="}<span className="str">{"\"http://busbar:8080\""}</span>{","}</span>{"\n"}<span className="add">{"+ )"}</span>{"\n\n"}<span className="cm">{"  # \"fast\" = a pool you define in config:"}</span>{"\n"}<span className="cm">{"  # 80% Claude / 20% GPT-4o, Gemini on failover."}</span>{"\n  co.chat(\n      model="}<span className="str">{"\"fast\""}</span>{",\n      messages=[{"}<span className="str">{"\"role\""}</span>{": "}<span className="str">{"\"user\""}</span>{", "}<span className="str">{"\"content\""}</span>{": "}<span className="str">{"\"Hi!\""}</span>{"}],\n  )"}</code></pre>
          </div>
          <div className="code-card adopt-slide" data-adopt-code="5">
            <div className="code-head">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
              {" "}
              <span className="code-file">{"app.py"}</span>
              <button type="button" className="copy-btn" data-copy>{"Copy"}</button>
            </div>
            <pre><code><span className="cm">{"# The Responses API? Same swap, same client."}</span>{"\n"}<span className="del">{"- client = OpenAI(api_key=OPENAI_KEY)"}</span>{"\n"}<span className="add">{"+ client = OpenAI("}</span>{"\n"}<span className="add">{"+     api_key=BUSBAR_TOKEN,"}</span>{"\n"}<span className="add">{"+     base_url="}<span className="str">{"\"http://busbar:8080\""}</span>{","}</span>{"\n"}<span className="add">{"+ )"}</span>{"\n\n"}<span className="cm">{"  # \"fast\" = a pool you define in config:"}</span>{"\n"}<span className="cm">{"  # 80% Claude / 20% GPT-4o, Gemini on failover."}</span>{"\n  client.responses.create(\n      model="}<span className="str">{"\"fast\""}</span>{",\n      input="}<span className="str">{"\"Hi!\""}</span>{",\n  )"}</code></pre>
          </div>
        </div>
      </div>
    </section>
  );
}
