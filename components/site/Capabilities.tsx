"use client";
/* "What Busbar does for you": a numbered list on the left (the open one in navy) and the
   capability with one example request inspected on the right. Copy is from getbusbar.com. */
import { useEffect, useState } from "react";
import { STEPS, FIELDS } from "../landing/WhatItDoes";

export default function Capabilities() {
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
    <section className="sec">
      <div className="frame">
        <div className="sh">
          <div>
            <p className="label">{"Control"}</p>
            <h2 className="h2">{"What Busbar does for you"}</h2>
          </div>
        </div>
        <div className="cap">
          <div className="cap-list" role="tablist" aria-label="What Busbar does">
            {STEPS.map((s, i) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={`cap-row${i === active ? " is-on" : ""}`}
                onClick={() => { setActive(i); setAuto(false); }}
              >
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <span className="t">{s.title}</span>
                <span className="d">{s.label}{" · "}{s.status}</span>
                <span className="bar" aria-hidden="true">{i === active && <i key={`${active}-${auto}`} data-auto={String(auto)} />}</span>
              </button>
            ))}
          </div>
          <div className="cap-panel" role="tabpanel">
            <div className="panel-bar">
              <span>{step.label.toLowerCase()}{".request"}</span>
              <span>{active + 1}{" / "}{STEPS.length}</span>
            </div>
            <div className="cap-body rise" key={`l${active}`}>
              <p className="cap-copy">{step.body}</p>
              <p className="enables">
                <span className="enables-k">{"Enables"}</span>
                <span className="enables-v">{step.enables}</span>
              </p>
            </div>
            <div className="insp">
              <div className="insp-head">
                <span className="live" aria-hidden="true" />
                <span>{"Example request"}</span>
                <span className="insp-segs" aria-hidden="true">
                  {STEPS.map((s, i) => <i key={s.title} className={i <= active ? "on" : ""} />)}
                </span>
              </div>
              <div className="insp-main rise" key={`r${active}`}>
                <div className="insp-title">
                  <h4>{step.title}</h4>
                  <span className="status">{step.status}</span>
                </div>
                <ol className="insp-lines">
                  {step.lines.map((l) => (
                    <li key={l.who}><span className="k">{l.who}</span><span className="v">{l.text}</span></li>
                  ))}
                </ol>
              </div>
              <dl className="insp-state">
                {FIELDS.map(([k, v, i]) => (
                  <div key={k} className={active >= i ? "done" : ""}>
                    <dt>{k}</dt>
                    <dd>{active >= i ? v : "Pending"}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
