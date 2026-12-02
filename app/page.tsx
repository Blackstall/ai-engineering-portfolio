import Link from "next/link";
import { ArrowUpRight } from "@/components/ui";
import {
  asset,
  credentials,
  education,
  experience,
  expertise,
  githubProfile,
  languages,
  otherWork,
  projects,
  repoUrl,
  site,
} from "@/content/site";

function SectionHead({ index, title, aside }: { index: string; title: React.ReactNode; aside?: string }) {
  return (
    <div className="grid gap-4 border-t border-ink pt-5 md:grid-cols-12">
      <p className="md:col-span-3"><span className="tick">{index}</span></p>
      <h2 className="font-display text-[34px] font-bold leading-[1.05] tracking-[-0.03em] md:col-span-6 md:text-[42px]">{title}</h2>
      {aside && <p className="text-[14px] leading-relaxed text-slate2 md:col-span-3">{aside}</p>}
    </div>
  );
}

const ticker = [
  "Financial crime & fraud", "Corporate due diligence", "AML / KYC controls", "Retrieval-augmented generation",
  "Machine learning", "Agentic workflows", "Document AI", "Natural language to SQL", "Python · FastAPI",
  "React · TypeScript", "SQL · Power BI", "Excel VBA · Power Automate", "Evaluation & audit trails",
];

const whatIDo: [string, string, string][] = [
  [
    "01",
    "Financial crime review",
    "Corporate transaction review at scale, mule-account and monitoring alerts, and STR assessment support: compiling the transaction analysis and customer context, then escalating what does not hold up.",
  ],
  [
    "02",
    "Corporate due diligence",
    "Verifying non-individual customers and beneficiaries through internal records, documents and public sources, with controlled whitelisting, maker-checker validation and a complete audit trail.",
  ],
  [
    "03",
    "AI engineering & automation",
    "Building the tools that remove the manual bottleneck: retrieval assistants, risk models, agent workflows, document extraction and analytics, each one measured and with the decision left to a person.",
  ],
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="mx-auto grid max-w-page items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:grid-cols-12 md:pb-20 md:pt-20">
          <div className="md:col-span-7">
            <p className="tick">Hello there</p>
            <h1 className="mt-6 font-display text-[clamp(44px,6.4vw,84px)] font-extrabold leading-[0.98] tracking-[-0.045em]">
              I&apos;m Farris Nasarudin, <span className="accent">financial crime analyst</span> building AI for banking.
            </h1>
            <p className="mt-7 max-w-[56ch] text-[17px] leading-relaxed">
              Senior Case Management Officer for corporate fraud in Kuala Lumpur. I have reviewed{" "}
              <strong className="font-semibold text-ink">RM440M+</strong> in corporate transactions, and I build the
              retrieval, machine learning, agent and analytics systems that make that work faster and easier to audit.
              I am looking for an AI engineering, data or financial-crime technology role, through internal transfer
              or a new opportunity.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#work" className="inline-flex h-12 items-center gap-2 rounded-md bg-oxford px-6 text-[15px] font-semibold text-white hover:bg-oxford-700">
                View my work
              </a>
              <a href={site.linkedin} className="inline-flex h-12 items-center gap-2 rounded-md border border-silver bg-white px-6 text-[15px] font-semibold text-ink hover:border-graphite">
                Full CV on LinkedIn <ArrowUpRight />
              </a>
            </div>
          </div>

          {/* Arch portrait */}
          <div className="relative mx-auto w-full max-w-[400px] md:col-span-5 md:col-start-8 md:max-w-none md:pl-6">
            <span className="chip-float right-0 top-[14%] md:-right-2">Corporate fraud</span>
            <span className="chip-float bottom-[12%] left-0 md:-left-2">AI engineering</span>
            <div className="overflow-hidden rounded-t-[999px] rounded-b-md border-[6px] border-oxford bg-[#0d0d0d]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/portrait.jpg")}
                alt="Portrait of Farris Nasarudin"
                width={900}
                height={1125}
                className="block aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Ticker */}
        <div className="ticker border-y border-ink bg-ink py-3.5 text-white" aria-label="Areas of work">
          <div className="ticker-track">
            {[0, 1].map((k) => (
              <ul key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                {ticker.map((t) => (
                  <li key={t} className="flex items-center whitespace-nowrap px-5 font-display text-[15px] font-semibold tracking-[-0.01em]">
                    {t}
                    <span className="ml-10 text-[#AFC3DE]" aria-hidden>✳</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Ledger */}
        <div className="mx-auto max-w-page px-4 sm:px-6">
          <dl className="grid grid-cols-2 gap-px border-b border-silver bg-silver md:grid-cols-4">
            {[
              ["Transactions reviewed", "RM440M+", "Corporate, aggregate value"],
              ["Reporting time saved", "~30%", "Excel and VBA workflows at work"],
              ["Degree", "B.Sc. IS", "CGPA 3.56 · Best Student Award"],
              ["Open-source AI work", "Measured", "Frozen test sets, results published"],
            ].map(([k, v, n]) => (
              <div key={k} className="bg-paper px-3 py-6 sm:px-5">
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-2 font-display text-[26px] font-extrabold md:text-[32px] tracking-[-0.03em] text-oxford num">{v}</dd>
                <dd className="mt-1 text-[12.5px] text-slate2">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What I do */}
      <section id="about" className="mx-auto max-w-page scroll-mt-16 px-4 pt-24 sm:px-6">
        <SectionHead
          index="01 — What I do"
          title={<>Three things I get paid to be <span className="accent">right about.</span></>}
          aside="Operations context and engineering in the same person: I can work the case, and build the tool that speeds it up."
        />
        <div className="mt-8 grid gap-px border border-silver bg-silver md:grid-cols-3">
          {whatIDo.map(([n, t, d]) => (
            <div key={n} className="bg-white p-6 md:p-7">
              <p className="font-mono text-[12px] text-oxford">{n}</p>
              <h3 className="mt-6 font-display text-[21px] font-bold tracking-[-0.02em]">{t}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="mx-auto max-w-page scroll-mt-16 px-4 pt-24 sm:px-6 md:pt-32">
        <SectionHead
          index="02 — Selected work"
          title={<>Five banking AI systems, <span className="accent">built end to end.</span></>}
          aside="Each one is a working application with tests, a deployment and an evaluation on data I held back. All data is synthetic."
        />
        <div className="mt-6">
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={p.slug} className="grid gap-8 border-t border-silver py-12 md:grid-cols-12 md:gap-6 md:py-16">
                <div className={`md:col-span-7 ${flip ? "md:order-2 md:col-start-6" : ""}`}>
                  <Link href={`/projects/${p.slug}/`} className="group block border border-silver bg-white p-1.5 hover:border-graphite">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.screenshot} alt={`${p.name} application screen`} loading="lazy" className="aspect-[16/10] w-full object-cover object-left-top" />
                  </Link>
                </div>
                <div className={`flex flex-col md:col-span-4 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}>
                  <div className="flex items-baseline justify-between border-b border-silver pb-3">
                    <span className="font-display text-[44px] font-medium leading-none tracking-[-0.04em] text-oxford num">{p.number}</span>
                    <span className="eyebrow text-right">{p.category}</span>
                  </div>
                  <h3 className="mt-5 font-display text-[28px] font-semibold leading-tight tracking-[-0.025em]">{p.name}</h3>
                  <p className="mt-1 text-[15px] font-medium text-graphite">{p.tagline}</p>
                  <dl className="mt-6 space-y-4 text-[14px] leading-relaxed">
                    {[
                      ["Problem", p.problem],
                      ["Approach", p.approach],
                      ["Evaluated on", p.evaluated],
                    ].map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[96px_1fr] gap-3">
                        <dt className="eyebrow pt-[3px]">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-6 font-mono text-[11.5px] leading-relaxed text-slate2">{p.tech.join(" · ")}</p>
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
                    <Link href={`/projects/${p.slug}/`} className="link-arrow">Case study →</Link>
                    {p.demoUrl && <a href={p.demoUrl} className="link-arrow">Live demo <ArrowUpRight /></a>}
                    <a href={repoUrl(p.slug)} className="link-arrow">Source <ArrowUpRight /></a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Other work */}
      <section id="other" className="mx-auto max-w-page scroll-mt-16 px-4 pt-20 sm:px-6">
        <SectionHead
          index="03 — Other work"
          title={<>Before and around <span className="accent">the banking series.</span></>}
          aside="Automation I built at work, open-source experiments and early projects. Workplace items have no code link because that code belongs to the employer."
        />
        <div className="mt-8 border-t border-silver">
          {otherWork.map((w) => (
            <div key={w.name} className="grid gap-x-6 gap-y-2 border-b border-silver py-6 md:grid-cols-12">
              <p className="font-mono text-[12.5px] text-slate2 num md:col-span-1">{w.year}</p>
              <div className="md:col-span-3">
                <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em]">{w.name}</h3>
                {w.context && <p className="mt-0.5 text-[12.5px] text-slate2">{w.context}</p>}
              </div>
              <p className="text-[14.5px] leading-relaxed md:col-span-5">{w.summary}</p>
              <div className="flex flex-col gap-1.5 md:col-span-3 md:items-end md:text-right">
                <p className="font-mono text-[11.5px] text-slate2">{w.stack}</p>
                <div className="flex gap-4 text-[13.5px]">
                  {w.demo && <a href={w.demo} className="link-arrow">Demo <ArrowUpRight /></a>}
                  {w.href && <a href={w.href} className="link-arrow">Source <ArrowUpRight /></a>}
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[14px]">
          <a href={githubProfile} className="link-arrow">All repositories on GitHub <ArrowUpRight /></a>
        </p>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-page scroll-mt-16 px-4 pt-24 sm:px-6">
        <SectionHead index="04 — Experience" title={<>Where the domain knowledge <span className="accent">comes from.</span></>} />
        <div className="mt-8">
          {experience.map((e) => (
            <div key={e.role} className="grid gap-4 border-t border-silver py-8 md:grid-cols-12">
              <p className="font-mono text-[12.5px] text-slate2 num md:col-span-3">{e.period}</p>
              <div className="md:col-span-9">
                <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em]">{e.role}</h3>
                <p className="mt-0.5 text-[14px] text-slate2">{e.org}</p>
                <ul className="mt-4 max-w-[72ch] space-y-2 text-[15px] leading-relaxed">
                  {e.points.map((pt) => (
                    <li key={pt} className="grid grid-cols-[14px_1fr]">
                      <span className="text-silver" aria-hidden>—</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-10 border-t border-silver pt-8 md:grid-cols-12">
          <div className="md:col-span-3"><p className="eyebrow">Education</p></div>
          <div className="space-y-6 md:col-span-4">
            {education.map((ed) => (
              <div key={ed.title}>
                <p className="font-mono text-[12.5px] text-slate2 num">{ed.period}</p>
                <h3 className="mt-1 font-display text-[18px] font-semibold leading-snug tracking-[-0.015em]">{ed.title}</h3>
                <p className="text-[14px] text-slate2">{ed.org}</p>
                <p className="mt-1 font-mono text-[12.5px] text-ink">{ed.note}</p>
              </div>
            ))}
          </div>
          <div className="md:col-span-5">
            <p className="eyebrow mb-3">Certifications</p>
            <ul className="border-t border-silver text-[14px]">
              {credentials.map(([name, by]) => (
                <li key={name} className="flex justify-between gap-4 border-b border-silver py-2.5">
                  <span className="text-ink">{name}</span>
                  <span className="text-right text-[12.5px] text-slate2">{by}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] text-slate2">{languages}</p>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className="mx-auto max-w-page scroll-mt-16 px-4 pt-24 sm:px-6">
        <SectionHead
          index="05 — Expertise"
          title={<>What I can be <span className="accent">trusted with.</span></>}
          aside="Listed only where the work above shows it, in code or in the job."
        />
        <div className="mt-8 grid border-t border-silver sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map(([area, items], i) => (
            <div key={area} className={`py-6 lg:px-5 ${i > 0 ? "lg:border-l lg:border-silver" : "lg:pl-0"} ${i % 2 === 1 ? "sm:pl-5 sm:border-l sm:border-silver" : ""}`}>
              <h3 className="font-display text-[17px] font-semibold tracking-[-0.01em]">{area}</h3>
              <ul className="mt-3 space-y-1.5 text-[14px] leading-snug">
                {items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-page scroll-mt-16 px-4 pb-24 pt-28 sm:px-6">
        <div className="relative overflow-hidden rounded-lg bg-oxford px-6 py-16 text-center text-white sm:px-10 md:py-24">
          <span className="tick tick-light">06 — Contact</span>
          <h2 className="mx-auto mt-6 max-w-[16ch] font-display text-[clamp(40px,6vw,76px)] font-extrabold leading-[0.98] tracking-[-0.045em] text-white">
            Let&apos;s talk about <span className="text-[#AFC3DE]">your next AI hire.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[56ch] text-[16.5px] leading-relaxed text-[#D9E2EE]">
            Open to AI engineering, data and financial-crime technology roles, through internal transfer or a new
            opportunity, in Kuala Lumpur or remote. I am happy to walk through any of the projects.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${site.email}`} className="inline-flex h-12 items-center gap-2 rounded-md bg-white px-6 text-[15px] font-semibold text-oxford hover:bg-[#E3EAF3]">
              Email me
            </a>
            <a href={site.linkedin} className="inline-flex h-12 items-center gap-2 rounded-md border border-white/40 px-6 text-[15px] font-semibold text-white hover:bg-white/10">
              LinkedIn <ArrowUpRight />
            </a>
            <a href={githubProfile} className="inline-flex h-12 items-center gap-2 rounded-md border border-white/40 px-6 text-[15px] font-semibold text-white hover:bg-white/10">
              GitHub <ArrowUpRight />
            </a>
          </div>
          <p className="mt-8 font-mono text-[12.5px] text-[#AFC3DE]">{site.email}</p>
        </div>
      </section>
    </>
  );
}
