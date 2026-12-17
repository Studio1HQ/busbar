/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
import { href } from "@/lib/site";
import { IsoModels } from "./IsoScenes";

export default function NoModelList() {
  return (
    <section className="core wrap">
      <div className="iso-split">
      <div className="core-inner">
        <p className="chapter" data-aux="marigold">{"Any model"}</p>
        <h2>{"No model list to be on."}</h2>
        <p>
          {" Busbar isn’t another proxy with a curated model catalog. You define a model name and the backends behind it. There’s no privileged protocol and no allowlist to wait for. Providers speak about six languages between them; Busbar speaks all six, so "}
          <strong>{"a new model works the day it ships, not the day we add it."}</strong>
          {" See for yourself: "}
          <a href={href("/build/")}>{"pick your models, get the config"}</a>
          {". "}
        </p>
      </div>
      <IsoModels />
      </div>
    </section>
  );
}
