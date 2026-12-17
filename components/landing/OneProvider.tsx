/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
import { href } from "@/lib/site";
import { IsoProvider } from "./IsoScenes";

export default function OneProvider() {
  return (
    <section className="core wrap">
      <div className="iso-split">
        <div className="core-inner">
          <p className="chapter" data-aux="indigo">{"Start small"}</p>
          <h2>{"Already committed to one AI provider?"}</h2>
          <p>
            {" Busbar pays for itself before the second provider exists. Run it as a straight passthrough and your posture improves the same day: the provider key moves out of every app deployment, a runaway loop hits your cap instead of your bill, and every request shows up in your metrics. When the constraint moves, a new backend is a config lane, not a rewrite. "}
            <a href={href("/faq/#one-provider")}>{"Why add a control plane now"}</a>
            {" · "}
            <a href={href("/blog/valuable-before-the-second-provider/")}>{"the day it paid off"}</a>
          </p>
        </div>
        <IsoProvider />
      </div>
    </section>
  );
}
