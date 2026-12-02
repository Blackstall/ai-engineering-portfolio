import Link from "next/link";
import { ButtonLink, Tag } from "@/components/ui";
import { githubProfile, projects, repoUrl, site } from "@/content/site";

const competencies: [string, string[]][] = [
  ["Generative AI & LLMs", ["Retrieval-augmented generation", "Prompt design for grounded answers", "Hallucination controls", "Azure OpenAI / OpenAI-compatible / Ollama"]],
  ["Machine learning", ["Supervised classification: XGBoost, scikit-learn", "Point-in-time feature engineering", "Explainable AI with TreeSHAP", "Imbalanced-data evaluation and threshold policy", "Embeddings and hybrid vector search"]],
  ["Software engineering", ["Python, FastAPI, Pydantic", "React, TypeScript", "SQL and SQLite", "REST API design, pytest"]],
  ["MLOps & delivery", ["MLflow experiment tracking", "Prometheus and Grafana monitoring, PSI drift", "Docker, Compose, GitHub Actions CI", "Retrain-and-compare reproducibility checks"]],
  ["AI governance & security", ["Append-only audit logging", "Input validation and rate limiting", "Prompt-injection mitigation", "Human-in-the-loop design"]],
];

export default function Home() {
  const done = projects.filter((p) => p.status === "completed").length;
  return (
    <>
      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-page px-4 pb-16 pt-14 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-300">{site.role}</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            I build practical AI applications for banking operations — grounded, measurable and auditable.
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            A background in corporate banking fraud operations, applied to AI engineering: retrieval-augmented
            assistants, machine learning risk scoring, agent workflows, document AI and natural-language analytics.
            Every project uses synthetic data, reports measured results, and keeps a human in control.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-md bg-white px-4 py-2 text-sm font-medium text-navy-900 hover:bg-navy-100">View projects</a>
            <a href={githubProfile} className="rounded-md border border-white/30 px-4 py-2 text-sm font-medium hover:bg-white/10">GitHub profile</a>
          </div>
          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6 text-sm">
            <div><dt className="text-slate-400">Projects completed</dt><dd className="text-xl font-semibold">{done} of {projects.length}</dd></div>
            <div><dt className="text-slate-400">Focus</dt><dd className="text-xl font-semibold">Banking AI</dd></div>
            <div><dt className="text-slate-400">Data</dt><dd className="text-xl font-semibold">100% synthetic</dd></div>
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-page px-4 sm:px-6">
        <section id="projects" className="scroll-mt-20 py-14">
          <h2 className="text-2xl font-semibold tracking-tight text-charcoal">Selected projects</h2>
          <p className="mt-1 text-muted">Five independent applications, each addressing a banking operations problem with a different AI technique.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.slug} className={`flex flex-col overflow-hidden rounded-lg border ${p.status === "completed" ? "border-line" : "border-dashed border-line bg-navy-50/40"}`}>
                {p.screenshot ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.screenshot} alt={`${p.name} screenshot`} className="aspect-[16/10] w-full border-b border-line object-cover object-left-top" />
                ) : (
                  <div className="grid aspect-[16/10] place-items-center border-b border-line text-sm text-muted">Screenshot available when completed</div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-muted">PROJECT {p.number} · {p.category}</span>
                    {p.status === "completed" ? <Tag tone="ok">Completed</Tag> : <Tag tone="warn">In development</Tag>}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-charcoal">{p.name}</h3>
                  <p className="text-sm font-medium text-navy-700">{p.tagline}</p>
                  <p className="mt-2 flex-1 text-sm text-muted">{p.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => <Tag key={t}>{t}</Tag>)}
                  </div>
                  {p.status === "completed" && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      <Link href={`/projects/${p.slug}/`} className="rounded-md bg-navy-800 px-4 py-2 text-sm font-medium text-white hover:bg-navy-700">Case study</Link>
                      <ButtonLink href={p.demoUrl}>{p.demoUrl ? "Live demo" : "Demo: not deployed yet"}</ButtonLink>
                      <ButtonLink href={repoUrl(p.slug)}>GitHub</ButtonLink>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-20 border-t border-line py-14">
          <h2 className="text-2xl font-semibold tracking-tight text-charcoal">Technical competencies</h2>
          <p className="mt-1 text-muted">Listed only where a completed project demonstrates them in code.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {competencies.map(([area, items]) => (
              <div key={area} className="rounded-lg border border-line p-5">
                <h3 className="font-semibold text-charcoal">{area}</h3>
                <ul className="mt-2 space-y-1 text-sm text-muted">{items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-20 border-t border-line py-14">
          <h2 className="text-2xl font-semibold tracking-tight text-charcoal">Professional background</h2>
          <div className="mt-4 max-w-3xl space-y-3 text-[15px] leading-relaxed">
            <p>
              I work in corporate banking fraud operations, where accuracy, escalation discipline and auditability matter
              as much as speed. That experience shapes how I build AI systems: answers must be traceable to a source,
              uncertain cases must be routed to a person, and every action must leave a record.
            </p>
            <p>
              This portfolio documents my transition into AI engineering. The projects are independent proofs of concept
              built on fictional data; they do not use, describe or reproduce any employer&apos;s systems, procedures or data.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
