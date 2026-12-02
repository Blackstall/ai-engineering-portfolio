import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import Link from "next/link";
import { asset, githubProfile, site } from "@/content/site";
import "./globals.css";

const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: { default: `${site.name} — AI Engineering Portfolio`, template: `%s — ${site.name}` },
  description:
    "AI engineering projects for banking and financial services: RAG, machine learning, agentic AI, document AI and natural-language analytics.",
  icons: { icon: asset("/favicon.svg") },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-navy-900 text-white">
          <div className="mx-auto flex h-14 max-w-page items-center justify-between px-4 sm:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="grid h-7 w-7 place-items-center rounded bg-navy-700 font-mono text-xs">FN</span>
              {site.name}
            </Link>
            <nav className="flex items-center gap-5 text-sm text-slate-300">
              <Link href="/#projects" className="hover:text-white">Projects</Link>
              <Link href="/#skills" className="hidden hover:text-white sm:inline">Competencies</Link>
              <Link href="/#about" className="hidden hover:text-white sm:inline">About</Link>
              <a href={githubProfile} className="rounded border border-white/25 px-3 py-1 hover:bg-white/10">GitHub</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-24 border-t border-line bg-navy-50">
          <div className="mx-auto max-w-page px-4 py-8 text-xs text-muted sm:px-6">
            <p className="max-w-3xl">
              Independent AI engineering proofs of concept developed for professional portfolio and educational purposes
              using synthetic or publicly available data. These applications are not affiliated with or endorsed by any
              financial institution.
            </p>
            <p className="mt-2">© {2026} {site.name}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
