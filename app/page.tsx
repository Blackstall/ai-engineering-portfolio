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

function SectionHead({ index, title, aside }: { index: string; title: string; aside?: string }) {
  return (
    <div className="grid gap-4 border-t border-ink pt-5 md:grid-cols-12">
      <p className="eyebrow md:col-span-3">{index}</p>
      <h2 className="font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] md:col-span-6 md:text-[40px]">{title}</h2>
      {aside && <p className="text-[14px] leading-relaxed text-slate2 md:col-span-3">{aside}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="mx-auto grid max-w-page gap-10 px-4 pt-12 sm:px-6 md:grid-cols-12 md:pt-20">
          <div className="md:col-span-7 md:pb-24">
            <p className="eyebrow">Kuala Lumpur · Corporate fraud → AI engineering</p>
            <h1 className="mt-6 font-display text-[clamp(52px,8.2vw,104px)] font-semibold leading-[0.92] tracking-[-0.045em]">
              Farris
              <br />
              Nasarudin
            </h1>
            <p className="mt-8 max-w-[34ch] font-display text-[22px] font-medium leading-snug tracking-[-0.015em] text-ink md:text-[26px]">
              I review corporate fraud cases for a living, and build the AI systems that make that kind of work
              faster to do and easier to audit.
            </p>
            <p className="mt-5 max-w-[58ch] text-[16px] leading-relaxed">
              My day job is transaction review, corporate due diligence and alert investigation. In parallel I design
              and build retrieval assistants, risk models, agent workflows, document extraction and analytics tools.
              Every one keeps the evidence visible and leaves the final decision with a person. I am now looking for
              an AI engineering, data or financial-crime technology role, through internal transfer or a new
              opportunity.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#work" className="inline-flex h-11 items-center bg-oxford px-5 text-[14px] font-medium text-white hover:bg-oxford-700">
                See selected work
              </a>
              <a href={`mailto:${site.email}`} className="link-arrow text-[14px]">
                {site.email}
              </a>
            </div>
          </div>

          {/* Portrait plate */}
          <div className="md:col-span-4 md:col-start-9">
            <figure className="relative md:mt-2">
              <div className="bg-[#0d0d0d]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset("/portrait.jpg")}
                  alt="Portrait of Farris Nasarudin"
                  width={900}
                  height={1125}
                  className="block aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <figcaption className="grid grid-cols-[auto_1fr] gap-x-4 border-x border-b border-silver bg-white px-4 py-3 text-[12.5px]">
                <span className="eyebrow pt-px">Now</span>
                <span className="text-ink">Senior Case Management Officer, Corporate Fraud</span>
                <span className="eyebrow pt-px">Next</span>
                <span className="text-ink">AI engineering · data · fin-crime technology</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Ledger */}
        <div className="mx-auto max-w-page px-4 sm:px-6">
          <dl className="mt-14 grid border-y border-silver sm:grid-cols-2 md:mt-16 md:grid-cols-4">
            {[
              ["Transactions reviewed", "RM440M+", "Corporate, aggregate value"],
              ["Reporting time saved", "~30%", "Excel and VBA workflows at work"],
              ["Degree", "B.Sc. IS", "CGPA 3.56 · Best Student Award"],
              ["Open-source AI work", "Measured", "Frozen test sets, results published"],
            ].map(([k, v, n], i) => (
              <div key={k} className={`px-0 py-5 sm:px-5 ${i > 0 ? "border-t border-silver sm:border-t-0 sm:border-l" : ""} ${i === 2 ? "sm:border-l-0 md:border-l" : ""} ${i >= 2 ? "sm:border-t md:border-t-0" : ""}`}>
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-2 font-mono text-[26px] font-medium tracking-[-0.02em] text-ink num">{v}</dd>
                <dd className="mt-1 text-[12.5px] text-slate2">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="mx-auto max-w-page scroll-mt-16 px-4 pt-24 sm:px-6 md:pt-32">
        <SectionHead
          index="01 — Selected work"
          title="Five banking AI systems, built end to end."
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
          index="02 — Other work"
          title="Before and around the banking series."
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
        <SectionHead index="03 — Experience" title="Where the domain knowledge comes from." />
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
          index="04 — Expertise"
          title="What I can be trusted with."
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
      <section id="contact" className="mt-28 scroll-mt-16 bg-ink text-white">
        <div className="mx-auto grid max-w-page gap-10 px-4 py-20 sm:px-6 md:grid-cols-12 md:py-28">
          <div className="md:col-span-7">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#8A929B]">05 — Contact</p>
            <h2 className="mt-5 font-display text-[clamp(40px,6vw,72px)] font-semibold leading-[0.98] tracking-[-0.04em] text-white">
              Open to an AI engineering move.
            </h2>
            <p className="mt-6 max-w-[52ch] text-[16px] leading-relaxed text-[#C9CED4]">
              I am looking for an AI engineering, data or financial-crime technology role, through internal transfer
              or a new opportunity, in Kuala Lumpur or remote. I bring the operations context and the engineering, and
              I am happy to walk through any of the projects.
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <ul className="border-t border-white/15 text-[15px]">
              {[
                ["Email", site.email, `mailto:${site.email}`],
                ["LinkedIn", "in/farrisnasarudin", site.linkedin],
                ["GitHub", `github.com/${site.githubUser}`, githubProfile],
              ].map(([k, v, href]) => (
                <li key={k} className="border-b border-white/15">
                  <a href={href} className="group flex items-baseline justify-between gap-4 py-4 hover:text-[#AFC3DE]">
                    <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#8A929B]">{k}</span>
                    <span className="flex items-center gap-1.5 truncate">{v} <ArrowUpRight /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
