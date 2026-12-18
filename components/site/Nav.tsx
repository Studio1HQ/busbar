import { href } from "@/lib/site";

/* Star count rendered on the server (refreshed hourly), so it shows even when the
   browser hits GitHub's anonymous rate limit. */
const STAR_FALLBACK = 242;
async function getStars(): Promise<number> {
  try {
    const r = await fetch("https://api.github.com/repos/GetBusbar/busbar", { next: { revalidate: 3600 } });
    if (!r.ok) return STAR_FALLBACK;
    const d = await r.json();
    return typeof d?.stargazers_count === "number" ? d.stargazers_count : STAR_FALLBACK;
  } catch {
    return STAR_FALLBACK;
  }
}
const fmt = (n: number) => (n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n));

const DISCORD = "M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.211.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.183 0-2.157-1.086-2.157-2.42 0-1.333.956-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.334-.956 2.42-2.157 2.42zm7.975 0c-1.183 0-2.157-1.086-2.157-2.42 0-1.333.955-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.334-.946 2.42-2.157 2.42z";
const GITHUB = "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z";
const STAR = "M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z";


/* Dropdown menus, built from the pages on getbusbar.com. Icons are 24px strokes. */
type Item = { t: string; d: string; u: string; i: string; soon?: boolean };
type Group = { label: string; items: Item[] };
type Menu = { name: string; groups: Group[] };
const I = {
  route: "M4 6h6l4 12h6M14 6h6M17 3l3 3-3 3M17 15l3 3-3 3",
  shield: "M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6l8-3z",
  swap: "M4 8h14l-3-3M20 16H6l3 3",
  pulse: "M3 12h4l3-7 4 14 3-7h4",
  cloud: "M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7z",
  plug: "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v4",
  sliders: "M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4",
  book: "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4zM5 17a3 3 0 0 1 3-3h11",
  play: "M7 5l12 7-12 7V5z",
  code: "M9 8l-4 4 4 4M15 8l4 4-4 4",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  arrows: "M4 12h16M14 6l6 6-6 6",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5",
  list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
  down: "M12 4v12M6 11l6 6 6-6M5 20h14",
  help: "M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6V15M12 18h.01",
  info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 8h.01",
  spark: "M12 3v6M12 15v6M3 12h6M15 12h6",
};
const MENUS: Menu[] = [
  { name: "Product", groups: [
    { label: "Gateway", items: [
      { t: "Routing", d: "Send each request to the right model", u: "/docs/routing/", i: I.route },
      { t: "Reliability", d: "In-flight failover across providers", u: "/docs/reliability/", i: I.pulse },
      { t: "Protocols", d: "OpenAI, Anthropic, Gemini and more", u: "/docs/protocols/", i: I.swap },
      { t: "Security", d: "Budgets, keys and access control", u: "/security/", i: I.shield },
    ] },
    { label: "Extend", items: [
      { t: "Plugins", d: "AI middleware on the request path", u: "/plugins/", i: I.plug },
      { t: "Config builder", d: "Pick your models, get the config", u: "/build/", i: I.sliders },
      { t: "Providers", d: "Every provider Busbar speaks to", u: "/docs/providers/", i: I.cloud },
    ] },
  ] },
  { name: "Docs", groups: [
    { label: "Start", items: [
      { t: "Why Busbar", d: "What it is and where it fits", u: "/docs/why-busbar/", i: I.book },
      { t: "Getting started", d: "Running in a minute", u: "/docs/getting-started/", i: I.play },
      { t: "Migrate from LiteLLM", d: "Move over without rewrites", u: "/migrate/litellm/", i: I.arrows },
    ] },
    { label: "Reference", items: [
      { t: "Configuration", d: "Every setting, explained", u: "/docs/configuration/", i: I.doc },
      { t: "API reference", d: "Endpoints and payloads", u: "/docs/api/", i: I.code },
      { t: "SDKs", d: "Use the clients you already have", u: "/docs/sdks/", i: I.spark },
      { t: "Deploy", d: "Docker, Kubernetes, bare metal", u: "/docs/deploy/", i: I.server },
    ] },
  ] },
  { name: "Resources", groups: [
    { label: "Project", items: [
      { t: "Download", d: "Binaries for every platform", u: "/download/", i: I.down },
      { t: "Changelog", d: "What shipped, release by release", u: "/docs/changelog/", i: I.list },
      { t: "Blog", d: "Notes from the team", u: "/blog/", i: I.doc },
    ] },
    { label: "Company", items: [
      { t: "FAQ", d: "Common questions, answered", u: "/faq/", i: I.help },
      { t: "About", d: "Who builds Busbar", u: "/about/", i: I.info },
      { t: "Brand assets", d: "Logos and colours", u: "/brand/", i: I.spark },
    ] },
  ] },
];

const Chev = () => (
  <svg className="dd-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
);

function Dropdown({ m }: { m: Menu }) {
  const id = "dd-" + m.name.toLowerCase();
  return (
    <div className="nav-dd">
      <button type="button" className="nav-link dd-btn" aria-expanded="false" aria-controls={id}>{m.name}<Chev /></button>
      <div className="dd-panel" id={id}>
        {m.groups.map((g) => (
          <div className="dd-col" key={g.label}>
            <p className="dd-label">{g.label}</p>
            {g.items.map((it) => (
              <a className="dd-item" key={it.t} href={href(it.u)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={it.i} /></svg>
                <span><b>{it.t}</b><small>{it.d}</small></span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Actions({ stars }: { stars: string }) {
  return (
    <>
      <a href="https://github.com/GetBusbar/busbar" className="nav-cell star-link" target="_blank" rel="noopener" aria-label="Busbar on GitHub">
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={GITHUB} /></svg>
        <span className="star-count"><span data-star-count>{stars}</span><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={STAR} /></svg></span>
      </a>
      <a href="https://discord.gg/nnK5evXERp" className="nav-cell nav-icon" target="_blank" rel="noopener noreferrer" aria-label="Discord">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={DISCORD} /></svg>
      </a>
      <a href={href("/contact/")} className="nav-cell nav-icon" aria-label="Contact">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="1" />
          <path d="m2 7 10 6 10-6" />
        </svg>
      </a>
      <a href={href("/docs/getting-started/")} className="nav-cell nav-cta">{"Get started"}</a>
    </>
  );
}

export default async function Nav() {
  const stars = fmt(await getStars());
  return (
    <header className="nav">
      <a href="/" className="nav-cell nav-brand" aria-label="Busbar home">
        <img src="/brand/busbar-lockup-dark.svg" alt="Busbar" width="104" height="33" />
      </a>
      <nav className="nav-links" id="nav-links">
        <Dropdown m={MENUS[0]} />
        <a className="nav-link" href={href("/performance/")}>{"Performance"}</a>
        <a className="nav-link" href={href("/plugins/")}>{"Plugins"}</a>
        <Dropdown m={MENUS[1]} />
        <Dropdown m={MENUS[2]} />
      </nav>
      <div className="nav-right"><Actions stars={stars} /></div>
      <button className="nav-cell nav-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav-links">
        <svg className="ico-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <line x1="3" y1="7" x2="21" y2="7" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="17" x2="21" y2="17" />
        </svg>
        <svg className="ico-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      </button>
    </header>
  );
}
