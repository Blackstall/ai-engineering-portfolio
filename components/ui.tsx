import type { ReactNode } from "react";

/** Lucide "arrow-up-right" (ISC licence), inlined to avoid a dependency. */
export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={`inline-block shrink-0 ${className}`}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

export function Section({ id, eyebrow, title, children }: { id?: string; eyebrow?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line py-12">
      {eyebrow && <p className="eyebrow mb-2 text-oxford">{eyebrow}</p>}
      <h2 className="mb-5 font-display text-[26px] font-semibold tracking-[-0.025em] text-ink">{title}</h2>
      <div className="prose-body text-[15px]">{children}</div>
    </section>
  );
}

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "ok" | "warn" }) {
  const tones = {
    neutral: "bg-white text-graphite border-silver",
    ok: "bg-[#E8F1EC] text-[#2F6B4F] border-[#2F6B4F]/25",
    warn: "bg-[#F6EEDF] text-[#8A5A12] border-[#8A5A12]/25",
  };
  return <span className={`inline-block rounded-sm border px-1.5 py-0.5 font-mono text-[11px] ${tones[tone]}`}>{children}</span>;
}

export function ButtonLink({ href, children, primary, disabled }: { href?: string; children: ReactNode; primary?: boolean; disabled?: boolean }) {
  const base = "inline-flex h-10 items-center gap-1.5 rounded-md px-4 text-sm font-medium transition-colors";
  if (disabled || !href) {
    return <span className={`${base} cursor-not-allowed border border-silver bg-white text-slate2`} title="Not deployed yet">{children}</span>;
  }
  return (
    <a
      href={href}
      className={primary ? `${base} bg-oxford text-white hover:bg-oxford-700` : `${base} border border-silver bg-white text-ink hover:border-graphite`}
    >
      {children}
      {!href.startsWith("/") && !href.startsWith("#") && <ArrowUpRight />}
    </a>
  );
}

/** Left-to-right flow of labelled steps; wraps vertically on small screens. */
export function Flow({ steps }: { steps: { title: string; detail?: string; tone?: "human" | "ai" | "data" | "guard" }[] }) {
  const tone = {
    ai: "border-oxford bg-oxford-50",
    data: "border-silver bg-white",
    guard: "border-[#8A5A12]/40 bg-[#F6EEDF]",
    human: "border-[#2F6B4F]/40 bg-[#E8F1EC]",
  };
  return (
    <ol className="my-4 flex flex-col items-stretch gap-2 md:flex-row md:items-center">
      {steps.map((s, i) => (
        <li key={s.title} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
          <div className={`w-full rounded-md border px-3 py-2 text-center text-sm ${tone[s.tone ?? "data"]}`}>
            <div className="font-medium text-ink">{s.title}</div>
            {s.detail && <div className="text-xs text-slate2">{s.detail}</div>}
          </div>
          {i < steps.length - 1 && <span className="text-slate2" aria-hidden>{"→"}</span>}
        </li>
      ))}
    </ol>
  );
}

export function MetricBar({ label, value, note }: { label: string; value: number; note?: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 border-b border-silver-2 py-2 sm:grid-cols-[260px_minmax(0,1fr)_56px]">
      <span className="text-sm">{label}{note && <span className="block text-xs text-slate2">{note}</span>}</span>
      <div className="order-3 col-span-2 h-1.5 bg-mist sm:order-none sm:col-span-1">
        <div className="h-1.5 bg-oxford" style={{ width: `${value * 100}%` }} />
      </div>
      <span className="text-right font-mono text-sm num">{value.toFixed(3)}</span>
    </div>
  );
}

export function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="border border-silver bg-white p-1.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="w-full" loading="lazy" />
      <figcaption className="px-2.5 pb-1 pt-2.5 text-[13px] text-slate2">{caption}</figcaption>
    </figure>
  );
}
