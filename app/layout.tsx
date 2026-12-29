import type { Metadata } from "next";
import Link from "next/link";
import { asset, githubProfile, site } from "@/content/site";
import "./globals.css";


export const metadata: Metadata = {
  title: { default: `${site.name} — Financial crime analyst building AI for banking`, template: `%s — ${site.name}` },
  description:
    "Farris Nasarudin: corporate fraud analyst in Kuala Lumpur building AI systems for banking operations — retrieval, machine learning, agents, document AI and natural-language analytics.",
  icons: { icon: asset("/favicon.svg") },
};

const nav: [string, string][] = [
  ["/#about", "About"],
  ["/#work", "Work"],
  ["/#experience", "Experience"],
  ["/#expertise", "Expertise"],
  ["/#contact", "Contact"],
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Fonts load in the browser, so the static build never depends on a network fetch. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700;800&display=swap"
        />
      </head>
      <body className="font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2">
          Skip to content
        </a>
        <header className="sticky top-0 z-30 border-b border-silver bg-paper/95 backdrop-blur-[2px]">
          <div className="mx-auto flex h-14 max-w-page items-center justify-between px-4 sm:px-6">
            <Link href="/" className="font-display text-[16px] font-extrabold tracking-[-0.02em] text-ink">
              Farris Nasarudin<span className="text-oxford">.</span>
            </Link>
            <nav className="flex items-center gap-6 text-[13.5px] text-graphite" aria-label="Primary">
              {nav.map(([href, label]) => (
                <Link key={href} href={href} className="hidden hover:text-oxford sm:inline">
                  {label}
                </Link>
              ))}
              <a href={githubProfile} className="border-b border-ink pb-px font-medium text-ink hover:border-oxford hover:text-oxford">
                GitHub
              </a>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="border-t border-silver bg-paper">
          <div className="mx-auto grid max-w-page gap-6 px-4 py-10 text-[12.5px] text-slate2 sm:px-6 md:grid-cols-12">
            <p className="md:col-span-7">
              An independent AI engineering proof of concept developed for professional portfolio and educational
              purposes using synthetic or publicly available data. This application is not affiliated with or endorsed
              by any financial institution.
            </p>
            <p className="font-mono md:col-span-5 md:text-right">
              © 2026 {site.name} · {site.location}
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
