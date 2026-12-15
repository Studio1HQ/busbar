/* Generated from clone.html (getbusbar.com) by html2jsx.py, structure kept 1:1. */
import { href } from "@/lib/site";


/* Star count rendered on the server (refreshed hourly), so it always shows even
   when the browser hits GitHub's anonymous rate limit. */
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

export default async function Nav() {
  const stars = fmt(await getStars());
  return (
    <header className="nav">
      <span className="nav-star" aria-hidden="true" />
      <div className="wrap nav-inner">
        <a href="/" className="brand" aria-label="Busbar home">
          <span className="brand-lockup">
            <img className="brand-lockup-light" src="/brand/busbar-lockup-light.svg" alt="Busbar" width="114" height="36" />
            {" "}
            <img className="brand-lockup-dark" src="/brand/busbar-lockup-dark.svg" alt="Busbar" width="114" height="36" />
          </span>
        </a>
        {" "}
        <button className="nav-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav-links">
          <svg className="ico-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6" />
            {" "}
            <line x1="3" y1="12" x2="21" y2="12" />
            {" "}
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          {" "}
          <svg className="ico-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="6" y1="6" x2="18" y2="18" />
            {" "}
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>
        <nav className="nav-links" id="nav-links">
          <a href={href("/performance/")}>{"Performance"}</a>
          {" "}
          <a href={href("/plugins/")}>{"Plugins"}</a>
          {" "}
          <a href={href("/docs/why-busbar/")}>{"Docs"}</a>
          {" "}
          <a href="#faq">{"FAQ"}</a>
          {" "}
          <a href={href("/download/")}>{"Download"}</a>
          {" "}
          <a href="https://discord.gg/nnK5evXERp" className="nav-discord" target="_blank" rel="noopener noreferrer" aria-label="Discord">
            <svg className="nav-discord-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.211.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.183 0-2.157-1.086-2.157-2.42 0-1.333.956-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.334-.956 2.42-2.157 2.42zm7.975 0c-1.183 0-2.157-1.086-2.157-2.42 0-1.333.955-2.42 2.157-2.42 1.21 0 2.176 1.096 2.157 2.42 0 1.334-.946 2.42-2.157 2.42z" />
            </svg>
          </a>
          {" "}
          <a href={href("/contact/")} className="nav-email" aria-label="Contact">
            <svg className="nav-email-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              {" "}
              <path d="m2 7 10 6 10-6" />
            </svg>
          </a>
          {" "}
          <a href="https://github.com/GetBusbar/busbar" className="star-link gh-btn" target="_blank" rel="noopener" aria-label="Busbar on GitHub">
            <span className="gh-main">
              <svg className="gh-logo" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
            </span>
            <span className="star-count">
              <svg className="gh-star" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z" />
              </svg>
              <span data-star-count>{stars}</span>
            </span>
          </a>
          {" "}
          <a href={href("/docs/getting-started/")} className="nav-cta">{"Get started"}</a>
        </nav>
      </div>
    </header>
  );
}
