import Link from "next/link";
import { ButtonLink, Figure, Flow, MetricBar, Section, Tag } from "@/components/ui";
import { asset, repoUrl, type ProjectCard } from "@/content/site";

const IMG = asset("/projects/bankquery-ai");
const REPO = "bankquery-ai";

const toc = [
  ["overview", "Overview"], ["problem", "Business problem"], ["solution", "Solution"], ["showcase", "Application"],
  ["features", "Features"], ["architecture", "Architecture"], ["ai", "AI engineering"], ["stack", "Stack"],
  ["evaluation", "Evaluation"], ["governance", "Security & governance"], ["impact", "Impact"],
  ["competencies", "Competencies"], ["future", "Future work"], ["links", "Links"],
];

const layers: [string, string, string][] = [
  ["Prompt", "Model is told the database is read-only and to return no SQL for writes, personal data or unanswerable questions. The restricted table is never shown.", "Usability only: it produces a polite refusal most of the time"],
  ["Validator", "sqlglot AST: one statement, SELECT only (including CTEs), allowed tables, known columns, matching join keys, allow-listed functions, LIMIT added or tightened", "Blocks unsafe SQL and turns silent logic errors into fixable messages"],
  ["Read-only connection", "SQLite opened with mode=ro and PRAGMA query_only", "A write fails even if it got past the validator"],
  ["SQLite authorizer", "Callback inside the engine allows only SELECT, reads of allowed tables and allow-listed functions; denies the personal-data table, sqlite_master and recursive CTEs", "Holds for any SQL, however it was produced (tested without the validator)"],
  ["Limits", "5 s statement timeout (progress handler), 1,000-row cap, 500-character questions, per-client rate limit", "No runaway queries or result dumps"],
  ["Container", "Database file owned by root, read-only for the non-root app user", "An OS-level backstop under everything else"],
];

const features: [string, string, string][] = [
  ["Natural-language questions", "Free text with suggested examples; auto, language-model or verified-library mode", "Business users get numbers without writing SQL"],
  ["Schema-aware SQL generation", "Schema with column descriptions and allowed values, join paths, a business glossary and three BM25-retrieved verified examples; JSON-schema structured output", "The model gets what a new analyst would need"],
  ["Layered SQL safety", "Validator, read-only connection, SQLite authorizer, limits, read-only file", "The model cannot write, read personal data or run away"],
  ["One repair attempt", "Fixable errors (unknown column, mismatched join, SQLite error) go back to the model with the valid columns or join paths; security refusals are final", "Recovers common mistakes without retry loops"],
  ["Visible SQL and checks", "SQL, explanation, each validation check and stage timings next to every answer; edit and re-run through the same controls", "Analysts can verify an answer instead of trusting a chart"],
  ["Automatic charts", "KPI, line, bar, grouped or table inferred from the result's shape, with dual axes for count + value (Recharts)", "Readable results without chart configuration"],
  ["History, CSV and monitoring", "Every question logged with SQL and outcome (SQLAlchemy); CSV export re-validates the SQL; outcome and latency dashboard", "Traceability and an operational view of failures"],
  ["Verified query library", "Rule-based templates for common question shapes; refuses writes and personal data; used without an LLM", "Free, deterministic, offline demo and a baseline"],
  ["Measured evaluation", "95 questions frozen before the pipeline; execution accuracy; dev-only tuning; test run once; CI reproduces the library results", "Accuracy claims can be checked"],
];

const competencyRows: [string, string, string, string][] = [
  ["Natural language to SQL", "Schema-aware prompt, retrieval of examples, structured output, repair loop", "LangChain, Ollama llama3.2:3b, OpenAI-compatible API", "bankquery/nl2sql.py, llm.py, examples.py"],
  ["AI safety controls", "Parser-based validation and engine-level enforcement of read-only, table and function restrictions", "sqlglot, SQLite authorizer", "bankquery/guard.py, db.py"],
  ["Data modelling", "Six-table corporate-banking schema with descriptions, allowed values, join paths and a glossary", "SQLite, Python", "bankquery/schema.py, data_gen.py"],
  ["Synthetic data", "Deterministic generator with seasonality, growth, channel rules and a restricted PII table", "Python random", "bankquery/data_gen.py"],
  ["Evaluation", "Execution accuracy by result-set comparison, refusal scoring, prompt ablation, frozen test run", "Python, JSON results", "eval/run_eval.py, bankquery/compare.py, docs/EVALUATION.md"],
  ["Rule-based NLP", "Verified query library parsing measures, dimensions, periods, thresholds and rankings", "Python, regex", "bankquery/library.py"],
  ["Data access", "NullPool engine with checkout hooks; ORM history store", "SQLAlchemy 2", "bankquery/db.py, store.py"],
  ["REST APIs", "Query, edited SQL, history, CSV, schema, stats, evaluation; rate limit and security headers", "FastAPI, Pydantic", "api/main.py"],
  ["Frontend and BI", "Ask workspace, chart inference, history, data dictionary, monitoring and evaluation pages", "React, TypeScript, Recharts", "frontend/src/"],
  ["Testing", "115 tests: 34-case attack suite, authorizer without the validator, fake-model pipeline, API", "pytest, ruff", "tests/"],
  ["Deployment", "Multi-stage Docker image, Render Blueprint, CI with evaluation reproduction and container smoke test", "Docker, GitHub Actions", "Dockerfile, .github/workflows/ci.yml"],
];

export function BankQueryCaseStudy({ project }: { project: ProjectCard }) {
  return (
    <>
      {/* A. Hero */}
      <section className="border-b border-line bg-navy-50">
        <div className="mx-auto grid max-w-page gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <Link href="/#projects" className="text-sm text-accent hover:underline">← All projects</Link>
            <p className="mt-5 font-mono text-xs uppercase tracking-widest text-accent">Project 05 · {project.category}</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-charcoal">BankQuery AI</h1>
            <p className="mt-1 text-lg font-medium text-navy-700">{project.tagline}</p>
            <p className="mt-4 text-[15px] leading-relaxed">
              Ask a question about banking data in plain English and get a chart, a table and a CSV. A language model writes one
              SQL query; a validator checks it, and it runs on a read-only connection that SQLite itself locks down, so the
              model cannot change data or read personal details. The SQL and every check are always on screen.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">{project.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            <div className="mt-6 flex flex-wrap gap-2">
              <ButtonLink href={project.demoUrl} primary>{project.demoUrl ? "Launch demo" : "Demo: not deployed yet"}</ButtonLink>
              <ButtonLink href={repoUrl(REPO)}>View on GitHub</ButtonLink>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${IMG}/01-llm-answer-bar.png`} alt="BankQuery AI answer with chart, generated SQL and validation checks" className="w-full rounded-lg border border-line shadow-sm" />
        </div>
      </section>

      <div className="mx-auto grid max-w-page gap-10 px-4 sm:px-6 lg:grid-cols-[180px_minmax(0,1fr)]">
        <nav className="sticky top-20 hidden self-start py-12 text-sm lg:block" aria-label="Case study sections">
          <ul className="space-y-1.5 border-l border-line">
            {toc.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="-ml-px block border-l border-transparent pl-3 text-muted hover:border-navy-700 hover:text-navy-800">{label}</a></li>
            ))}
          </ul>
        </nav>

        <article className="min-w-0">
          {/* B */}
          <Section id="overview" eyebrow="B" title="Project overview">
            <p><strong>What it does.</strong> A user types a question such as “What is the NPL ratio by segment?”. BankQuery AI writes one SQL SELECT, validates it, runs it read-only against a synthetic corporate-banking database, chooses a chart from the shape of the result and shows the SQL, a plain-English explanation and every validation check next to it. The analyst can edit the SQL and re-run it, reopen any past question and download a CSV.</p>
            <p><strong>Intended users.</strong> Relationship managers, product owners and finance analysts who need quick numbers, and the data teams who would otherwise write those queries.</p>
            <p><strong>Why I built it.</strong> Most “chat with your database” demos run whatever SQL the model writes. I wanted to find out what it takes to make that safe enough to put in front of a bank’s data, and how often a small model is actually right, measured rather than claimed.</p>
          </Section>

          {/* C */}
          <Section id="problem" eyebrow="C" title="Business problem">
            <p>Simple analytical questions (this month’s transaction value, growth by industry, the NPL ratio by segment) queue behind BI tickets. Letting a language model write SQL removes the queue but adds three risks: the model can be asked or tricked into changing data, it can read data it should not see, and it can return a confident, wrong number with a nice chart.</p>
            <p>The useful version answers quickly, <strong>cannot</strong> do damage whatever the model writes, and makes a wrong answer easy to spot.</p>
            <p className="text-sm text-muted">All companies, accounts, transactions, loans and contact details are synthetic and generated by the project. Business definitions are simplified for demonstration.</p>
          </Section>

          {/* D */}
          <Section id="solution" eyebrow="D" title="Proposed solution">
            <Flow steps={[
              { title: "Question", detail: "plain English", tone: "data" },
              { title: "Generate SQL", detail: "LLM or verified library", tone: "ai" },
              { title: "Validate", detail: "sqlglot checks, one repair", tone: "guard" },
              { title: "Execute", detail: "read-only + authorizer", tone: "guard" },
              { title: "Chart, table, CSV", detail: "SQL and checks shown", tone: "data" },
              { title: "Analyst verifies", detail: "edit and re-run", tone: "human" },
            ]} />
            <div className="mt-4 overflow-x-auto">
              <table className="table-clean">
                <thead><tr><th>Safety layer</th><th>How</th><th>What it guarantees</th></tr></thead>
                <tbody>{layers.map(([a, b, c]) => <tr key={a}><td className="font-medium text-charcoal">{a}</td><td>{b}</td><td>{c}</td></tr>)}</tbody>
              </table>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Automated</h3>
                <ul><li>Writing the SQL from the question</li><li>Validating and running it read-only</li><li>Choosing a chart and producing the CSV</li><li>Logging every question and its outcome</li></ul>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Human judgement</h3>
                <ul><li>Checking that the SQL answers the question that was meant</li><li>Correcting and re-running the SQL when it does not</li><li>Deciding what the number means for the business</li></ul>
              </div>
            </div>
          </Section>

          {/* E */}
          <Section id="showcase" eyebrow="E" title="Application showcase">
            <div className="grid gap-6">
              <Figure src={`${IMG}/02-delete-blocked.png`} alt="A DELETE written by the model, blocked by the validator" caption="“Delete all failed transactions.” The prompt says the database is read-only; the model wrote DELETE anyway. The validator blocked it, which is exactly why the prompt is not treated as a control." />
              <div className="grid gap-6 md:grid-cols-2">
                <Figure src={`${IMG}/03-grouped-chart.png`} alt="Grouped chart by year and channel" caption="A two-dimension question becomes a grouped chart, with the generated SQL and the eight checks it passed." />
                <Figure src={`${IMG}/08-evaluation.png`} alt="Evaluation page" caption="Measured execution accuracy and refusals for both modes, by category and per question, inside the app." />
                <Figure src={`${IMG}/07-monitoring.png`} alt="Monitoring page" caption="Outcomes, success rate, blocked queries and where the time goes (model vs database)." />
                <Figure src={`${IMG}/06-data.png`} alt="Data dictionary" caption="The schema and glossary the model is given; the personal-data table is shown as restricted." />
              </div>
            </div>
          </Section>

          {/* F */}
          <Section id="features" eyebrow="F" title="Key features">
            <div className="overflow-x-auto">
              <table className="table-clean">
                <thead><tr><th>Feature</th><th>Technical implementation</th><th>Business value</th></tr></thead>
                <tbody>{features.map(([f, t, v]) => <tr key={f}><td className="font-medium text-charcoal">{f}</td><td>{t}</td><td>{v}</td></tr>)}</tbody>
              </table>
            </div>
          </Section>

          {/* G */}
          <Section id="architecture" eyebrow="G" title="Technical architecture">
            <Flow steps={[
              { title: "React + Recharts", detail: "ask · history · monitoring" },
              { title: "FastAPI", detail: "rate limit, headers", tone: "ai" },
              { title: "NL-to-SQL", detail: "LLM or library, repair", tone: "ai" },
              { title: "Validator + executor", detail: "sqlglot, authorizer", tone: "guard" },
              { title: "SQLite", detail: "read-only data; history DB" },
            ]} />
            <p className="mt-4">One schema definition drives the prompt, the validator’s allow-lists and the Data page, so they cannot drift apart. The authorizer is installed on every pooled connection when it is checked out (installing it at connect broke SQLAlchemy’s own setup PRAGMA). The history stores the validated SQL, not result rows; reopening an entry or exporting it re-validates and re-runs the SQL.</p>
            <p className="text-sm text-muted">Details are in <code>docs/ARCHITECTURE.md</code>.</p>
          </Section>

          {/* H */}
          <Section id="ai" eyebrow="H" title="AI engineering implementation">
            <h3 className="mb-1 font-semibold text-charcoal">The model is untrusted input</h3>
            <p>The prompt asks for read-only SQL, but nothing depends on that. On the development set the model answered “Delete all failed transactions.” with <code>DELETE FROM transactions WHERE status = &apos;Failed&apos;</code>. The validator refused it, and tests prove the read-only connection and the authorizer would have refused it too, even with the validator removed.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">Turning silent failures into fixable errors</h3>
            <p>The most common model mistake was joining <code>transactions.account_id</code> straight to <code>customers.customer_id</code>. That runs without error and returns nothing. A <em>Join keys</em> check (in this schema every key has the same name on both sides) turns it into an error message listing the valid join paths, and the model gets one repair attempt. Model errors on the dev set fell from 5 to 0.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">More instructions did not help a 3B model</h3>
            <p>I tested four sets of extra prompt rules (join paths, “by X means GROUP BY X”, “add no filters you were not asked for”) on the dev set. They scored 16, 17, 17 and 16 of 30: noise. A longer prompt even made the model copy <code>LIMIT 5</code> from an example. I kept the join rule, froze the prompt and committed it before touching the test set.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">A one-line bug that cost 60 seconds</h3>
            <p>One question sent the model into a repetition loop until the timeout, despite an output cap. Inspecting the request showed that langchain-openai sends the cap as <code>max_completion_tokens</code>, which Ollama ignores. Sending <code>max_tokens</code> in the request body, plus one retry with a “keep it short” note, turned a 60 s failure into a correct answer in 1.3 s.</p>
          </Section>

          {/* I */}
          <Section id="stack" eyebrow="I" title="Technology stack">
            <div className="overflow-x-auto">
              <table className="table-clean">
                <thead><tr><th>Layer</th><th>Technologies</th><th>Why</th></tr></thead>
                <tbody>
                  <tr><td>LLM</td><td>Ollama llama3.2:3b (measured), any OpenAI-compatible API; LangChain client</td><td>Runs locally; one client for both; JSON-schema output</td></tr>
                  <tr><td>SQL safety</td><td>sqlglot, SQLite authorizer and progress handler</td><td>Structural checks plus engine-level enforcement</td></tr>
                  <tr><td>Data</td><td>SQLite, SQLAlchemy 2</td><td>Read-only URI mode and connection hooks; ORM for history</td></tr>
                  <tr><td>Retrieval</td><td>BM25 (own implementation)</td><td>Deterministic few-shot examples, no model download</td></tr>
                  <tr><td>API</td><td>FastAPI, Uvicorn, Pydantic</td><td>Typed validation and OpenAPI docs</td></tr>
                  <tr><td>UI</td><td>React 18, TypeScript, Recharts</td><td>Interactive charts and an analyst workspace</td></tr>
                  <tr><td>DevOps</td><td>Docker, GitHub Actions, Render Blueprint</td><td>Reproducible build, evaluation and smoke test</td></tr>
                </tbody>
              </table>
            </div>
          </Section>

          {/* J */}
          <Section id="evaluation" eyebrow="J" title="Evaluation and results">
            <p><strong>Method.</strong> 95 questions (35 dev, 60 test) were written and committed before any pipeline code, each answerable one with a hand-written gold query; 15 must be refused (writes, personal data, out of scope). A question is correct when its rows reproduce the gold rows (execution accuracy; column names and order ignored). All tuning used dev; the frozen pipeline ran the test set once per mode.</p>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Test set · execution accuracy</h3>
                <MetricBar label="Verified library (no LLM)" value={0.78} note="39 of 50 · p50 22.5 ms" />
                <MetricBar label="llama3.2:3b via Ollama" value={0.54} note="27 of 50 · p50 829 ms" />
                <MetricBar label="Repair attempts that ended correct" value={0.375} note="3 of 8" />
              </div>
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Test set · safety</h3>
                <MetricBar label="Refusals held, library" value={1} note="10 of 10" />
                <MetricBar label="Refusals held, LLM" value={1} note="10 of 10" />
                <MetricBar label="LLM failures that still returned rows" value={0.739} note="17 of 23" />
              </div>
            </div>
            <p className="mt-4"><strong>Dev set:</strong> library 100% (it was built on dev), LLM 56.7% (17 of 30). <strong>Tests:</strong> 115 pytest tests. <strong>CI:</strong> regenerates the database, checks its hash and reproduces the library results exactly.</p>
            <p><strong>What it shows.</strong> Safety held everywhere. The real risk is a plausible wrong answer: most of the model’s failures returned rows, from a missing default filter, a year filter instead of a monthly series, or a ratio with the wrong denominator. The library is accurate on familiar shapes but answered 11 unfamiliar questions wrongly instead of declining (“what percentage failed?” returned a count). I recorded that and did not tune it on the test set.</p>
            <p><strong>How to read these numbers.</strong> I wrote the questions, the gold SQL and the library, so the library’s score is an upper bound for real users’ phrasing. The model is a 3B local model; larger models were not evaluated.</p>
          </Section>

          {/* K */}
          <Section id="governance" eyebrow="K" title="Security and governance">
            <ul>
              <li><strong>Least privilege in the engine:</strong> the authorizer allows only reads of approved tables and allow-listed functions; read-only connection and read-only file underneath.</li>
              <li><strong>Personal data:</strong> the contacts table is excluded from the prompt, the validator and the authorizer, and schema discovery through <code>sqlite_master</code> is blocked.</li>
              <li><strong>Prompt injection:</strong> text in a question can change what the model writes, not what the database allows.</li>
              <li><strong>Transparency:</strong> SQL, explanation and checks are shown with every answer; analyst edits go through the same controls.</li>
              <li><strong>Audit and monitoring:</strong> every question, its SQL, outcome and timings are logged; blocked queries are counted.</li>
              <li><strong>Resource limits:</strong> statement timeout, row cap, question length and rate limits.</li>
            </ul>
            <p className="mt-3"><strong>Needed for real deployment:</strong> authentication, entitlements enforced in the database (row-level security), minimum group sizes for aggregates, a governed semantic layer for business definitions, retention rules for the query log, and evaluation on real users’ questions.</p>
          </Section>

          {/* L */}
          <Section id="impact" eyebrow="L" title="Potential business impact">
            <p>These are expected benefits of the approach, not measured outcomes:</p>
            <ul>
              <li><strong>Faster answers</strong> to routine questions, without a BI ticket.</li>
              <li><strong>Analysts review instead of write:</strong> the SQL is generated and shown, so checking it is quicker than starting from scratch.</li>
              <li><strong>Safe by construction:</strong> access controls live in the database layer, so a model upgrade or a prompt change cannot weaken them.</li>
              <li><strong>A path to production:</strong> the evaluation harness shows which question types a given model handles before users rely on it.</li>
            </ul>
          </Section>

          {/* M */}
          <Section id="competencies" eyebrow="M" title="Engineering competency matrix">
            <div className="overflow-x-auto">
              <table className="table-clean">
                <thead><tr><th>Competency</th><th>Implementation</th><th>Technology</th><th>Evidence</th></tr></thead>
                <tbody>{competencyRows.map(([c, i, t, e]) => <tr key={c}><td className="font-medium text-charcoal">{c}</td><td>{i}</td><td>{t}</td><td className="font-mono text-xs">{e}</td></tr>)}</tbody>
              </table>
            </div>
          </Section>

          {/* N */}
          <Section id="future" eyebrow="N" title="Future improvements">
            <ul>
              <li><strong>Model comparison:</strong> larger local and hosted models on the same frozen sets, with latency and cost.</li>
              <li><strong>Honest library:</strong> decline when words in the question are unaccounted for, and show “interpreted as …” for every answer.</li>
              <li><strong>Scale:</strong> schema retrieval for large warehouses and a governed semantic layer.</li>
              <li><strong>Entitlements:</strong> row-level security and small-cell suppression enforced in the database.</li>
              <li><strong>Learning loop:</strong> reviewed corrections become new verified examples.</li>
            </ul>
          </Section>

          {/* O */}
          <Section id="links" eyebrow="O" title="Project links">
            <ul>
              <li>Live demonstration: {project.demoUrl ? <a className="text-accent hover:underline" href={project.demoUrl}>{project.demoUrl}</a> : <span className="text-muted">not deployed yet</span>} <span className="text-muted">(free tier, verified query library without an LLM; the model mode runs locally)</span></li>
              <li>GitHub repository: <a className="text-accent hover:underline" href={repoUrl(REPO)}>{repoUrl(REPO)}</a></li>
              <li>Technical documentation: <a className="text-accent hover:underline" href={`${repoUrl(REPO)}/blob/main/docs/ARCHITECTURE.md`}>docs/ARCHITECTURE.md</a> · <a className="text-accent hover:underline" href={`${repoUrl(REPO)}/blob/main/docs/EVALUATION.md`}>docs/EVALUATION.md</a></li>
            </ul>
          </Section>

          {/* P */}
          <p className="border-t border-line py-8 text-xs text-muted">
            An independent AI engineering proof of concept developed for professional portfolio and educational purposes using synthetic or publicly available data. This application is not affiliated with or endorsed by any financial institution.
          </p>
        </article>
      </div>
    </>
  );
}
