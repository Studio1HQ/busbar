# Busbar: landing page revamp

A redesign of the [getbusbar.com](https://getbusbar.com) landing page, built with Next.js. It keeps the live site's structure and copy and replaces the visual design.

<img src="docs/website-2026-12-15b.png" alt="Busbar landing page, full page from navbar to footer" width="100%">

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things are

| Path | What it holds |
| --- | --- |
| `app/page.tsx` | Section order |
| `components/landing/` | One component per section, plus `Iso` / `IsoScenes` / `IsoSvg` (isometric illustrations), `AiLogo` (provider marks), `Faq` and `Cta` |
| `app/styles/busbar.css` | The live site's original CSS, unchanged |
| `app/styles/bachs.css`, `app/styles/monitor.css` | The revamp layers, applied in that order |
| `public/brand/` | Official Busbar logos |
| `lib/site.ts` | `SITE` prefix for links to pages not yet rebuilt here (they point at getbusbar.com) |
