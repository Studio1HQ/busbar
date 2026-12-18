import type { Metadata } from "next";
import Script from "next/script";
import { Host_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./styles/va.css";

// Type system (as voltagent.dev): Host Grotesk for text and headings, IBM Plex Mono for code and labels.
const host = Host_Grotesk({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-host", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://getbusbar.com"),
  title: "Busbar: Your AI Control Plane. Self-hosted, single Rust binary.",
  description:
    "Your AI Control Plane. Busbar is a single self-hosted Rust binary between your applications and every AI provider: routing, lossless cross-protocol translation, and in-flight failover, all in your own infrastructure. Nothing phones home.",
  alternates: { canonical: "https://getbusbar.com/" },
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
  openGraph: {
    title: "Busbar: Your AI Control Plane.",
    description:
      "Your AI Control Plane, self-hosted in a single Rust binary. Sits between your applications and every AI provider: routing, lossless translation, and in-flight failover, all in your own infrastructure.",
    url: "https://getbusbar.com/",
    images: ["/og-home.png"],
  },
  twitter: { card: "summary_large_image", images: ["/og-home.png"] },
};

// Same contract as getbusbar.com/theme.js: resolve the saved/system theme before paint (no flash).
const themeBoot = `(function(){var m=document.cookie.match(/(?:^|;\\s*)busbar-theme=v1:(light|dark|system)(?:;|$)/);var p=m?m[1]:'system';var r=p==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):p;var d=document.documentElement;d.dataset.theme=r;d.style.colorScheme=r;})();`;

const jsonLd = [
  { "@context": "https://schema.org", "@type": "Organization", name: "Busbar", url: "https://getbusbar.com", logo: "https://getbusbar.com/favicon.svg", sameAs: ["https://github.com/GetBusbar/busbar"] },
  { "@context": "https://schema.org", "@type": "WebSite", name: "Busbar", url: "https://getbusbar.com" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${host.variable} ${inter.variable} ${plex.variable}`} suppressHydrationWarning>
      <body>
        <Script id="busbar-theme-boot" strategy="beforeInteractive">{themeBoot}</Script>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
