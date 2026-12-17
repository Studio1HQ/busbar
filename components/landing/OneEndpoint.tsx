/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
import { IsoRoute } from "./IsoScenes";

export default function OneEndpoint() {
  return (
    <section className="core wrap tinted">
      <div className="iso-split">
        <IsoRoute />
        <div className="core-inner">
          <p className="chapter" data-aux="peacock">{"Route"}</p>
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
