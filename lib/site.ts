// Inner pages are served by the live site until they are ported into this app.
// Change SITE to "" once a page exists locally to make its links internal.
export const SITE = "https://getbusbar.com";
export const href = (path: string) => (path.startsWith("http") || path.startsWith("#") || path.startsWith("mailto:") ? path : SITE + path);
export const ext = (path: string) => (href(path).startsWith("http") ? { target: "_self" as const } : {});
