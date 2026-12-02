import type { ReactNode } from "react";

export function Section({ id, eyebrow, title, children }: { id?: string; eyebrow?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line py-12">
      {eyebrow && <p className="mb-1 font-mono text-xs uppercase tracking-widest text-accent">{eyebrow}</p>}
      <h2 className="mb-5 text-2xl font-semibold tracking-tight text-charcoal">{title}</h2>
      <div className="prose-body text-[15px]">{children}</div>
    </section>
  );
}

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "ok" | "warn" }) {
  const tones = {
    neutral: "bg-navy-50 text-navy-800 border-navy-100",
    ok: "bg-emerald-50 text-emerald-800 border-emerald-100",
    warn: "bg-amber-50 text-amber-800 border-amber-100",
  };
  return <span className={`inline-block rounded border px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>;
}

export function ButtonLink({ href, children, primary, disabled }: { href?: string; children: ReactNode; primary?: boolean; disabled?: boolean }) {
  const base = "inline-flex items-center rounded-md px-4 py-2 text-sm font-medium transition-colors";
  if (disabled || !href) {
    return <span className={`${base} cursor-not-allowed border border-line bg-white text-muted`} title="Not deployed yet">{children}</span>;
  }
  return (
    <a
      href={href}
      className={primary ? `${base} bg-navy-800 text-white hover:bg-navy-700` : `${base} border border-navy-800/30 bg-white text-navy-800 hover:bg-navy-50`}
    >
      {children}
    </a>
  );
}

/** Left-to-right flow of labelled steps; wraps vertically on small screens. */
export function Flow({ steps }: { steps: { title: string; detail?: string; tone?: "human" | "ai" | "data" | "guard" }[] }) {
  const tone = {
    ai: "border-navy-700 bg-navy-50",
    data: "border-line bg-white",
    guard: "border-amber-300 bg-amber-50",
    human: "border-emerald-300 bg-emerald-50",
  };
  return (
    <ol className="my-4 flex flex-col items-stretch gap-2 md:flex-row md:items-center">
      {steps.map((s, i) => (
        <li key={s.title} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
          <div className={`w-full rounded-md border px-3 py-2 text-center text-sm ${tone[s.tone ?? "data"]}`}>
            <div className="font-medium text-charcoal">{s.title}</div>
            {s.detail && <div className="text-xs text-muted">{s.detail}</div>}
          </div>
          {i < steps.length - 1 && <span className="text-muted md:rotate-0" aria-hidden>{"→"}</span>}
        </li>
      ))}
    </ol>
  );
}

export function MetricBar({ label, value, note }: { label: string; value: number; note?: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 py-1.5 sm:grid-cols-[260px_minmax(0,1fr)_56px]">
      <span className="text-sm">{label}{note && <span className="block text-xs text-muted">{note}</span>}</span>
      <div className="order-3 col-span-2 h-2 rounded bg-line sm:order-none sm:col-span-1">
        <div className="h-2 rounded bg-navy-700" style={{ width: `${value * 100}%` }} />
      </div>
      <span className="text-right font-mono text-sm tabular-nums">{value.toFixed(3)}</span>
    </div>
  );
}

export function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="w-full" loading="lazy" />
      <figcaption className="border-t border-line px-4 py-2.5 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
