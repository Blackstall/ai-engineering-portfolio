import Link from "next/link";
import { ButtonLink, Figure, Flow, MetricBar, Section, Tag } from "@/components/ui";
import { asset, repoUrl, type ProjectCard } from "@/content/site";

const IMG = asset("/projects/agentbank-ai");
const REPO = "agentbank-ai";

const toc = [
  ["overview", "Overview"], ["problem", "Business problem"], ["solution", "Solution"], ["showcase", "Application"],
  ["features", "Features"], ["architecture", "Architecture"], ["ai", "AI engineering"], ["stack", "Stack"],
  ["evaluation", "Evaluation"], ["governance", "Security & governance"], ["impact", "Impact"],
  ["competencies", "Competencies"], ["future", "Future work"], ["links", "Links"],
];

const agents: [string, string, string][] = [
  ["Orchestrator", "Routes to the next agent by explicit rules, counts redrafts, hands the case to a person", "No"],
  ["Data Retrieval", "Runs a per-case-type playbook of read-only tools; numbers every result as evidence (E1, E2…)", "No"],
  ["Risk Analysis", "Scores 21 documented indicators against the evidence; may ask the LLM for up to 2 extra lookups", "Follow-ups only"],
  ["Knowledge", "Finds the handbook procedures that apply (BM25 search)", "No"],
  ["Case Summary", "Writes a structured summary in which every finding cites evidence ids", "Yes, with template fallback"],
  ["Review", "Checks the draft against 10 deterministic rules and sends it back with specific feedback", "No"],
];

const features: [string, string, string][] = [
  ["Multi-agent workflow", "LangGraph StateGraph with a supervisor node and conditional edges; every worker returns to the orchestrator.", "Each step has one job and can be tested on its own."],
  ["Tool calling", "14 typed LangChain tools over a read-only SQLite bank; the LLM may call 7 of them, at most twice, with validated arguments.", "The assistant gathers facts instead of guessing them."],
  ["Structured outputs", "Pydantic SummaryDraft produced with JSON-schema constrained decoding; one repair attempt; invalid outputs counted.", "Summaries arrive in a fixed, machine-checkable shape."],
  ["Review agent", "10 code-based checks: citations exist, amounts appear in evidence, every indicator covered, allowed actions only, no prohibited advice, gaps disclosed.", "Bad drafts are caught before a person reads them."],
  ["Human-in-the-loop approval", "interrupt() with a SQLite checkpointer; approve, request changes (redraft loop) or reject.", "A named person decides every case."],
  ["Execution log and activity graph", "Every agent step, tool call, retry, routing reason, LLM call and review check is stored and streamed to the UI.", "Investigators and auditors can see exactly what happened."],
  ["Error recovery", "Argument validation, retries with backoff, data-gap disclosure, LLM failure → template writer, and a Simulate outage switch.", "The system degrades visibly instead of failing silently."],
  ["Append-only audit log", "Human decisions in a table whose UPDATE and DELETE are blocked by database triggers.", "Decisions cannot be altered after the fact."],
  ["Evidence drawer", "Click any citation to see the exact tool call, arguments and output behind it.", "Every sentence can be checked against the record."],
  ["Held-out evaluation", "50 synthetic cases across 5 case types; a CI job re-runs the held-out set and compares it case by case.", "Regressions are caught automatically."],
];

const competencyRows: [string, string, string, string][] = [
  ["Agentic AI", "Six-agent supervisor workflow with bounded loops", "LangGraph", "agentbank/graph.py"],
  ["Tool calling", "Typed tools, allow-list, budget, validation, retries", "LangChain @tool, bind_tools", "tools.py, runner.py"],
  ["Structured outputs", "Schema-constrained summaries with repair and fallback", "Pydantic, with_structured_output", "agents.py, schemas.py"],
  ["LLM evaluation", "Held-out set, review pass rates, fallbacks, follow-up outcomes", "Python, JSON results", "eval/run_eval.py"],
  ["Guardrails", "Deterministic review checks; prohibited-advice filter; no write tools", "Python, regex, SQLite mode=ro", "agents.py review_summary"],
  ["Human-in-the-loop", "Interrupt, checkpoint, resume, audit", "LangGraph interrupt, SqliteSaver", "graph.py Service"],
  ["Retrieval", "BM25 over a fictional handbook with passage citations", "Python", "agentbank/knowledge.py"],
  ["REST APIs", "14 endpoints, 202 + polling, rate limit, OpenAPI", "FastAPI, Pydantic", "api/main.py"],
  ["Frontend", "Live agent graph, filtered timeline, evidence drawer, approval panel", "React, TypeScript, Vite", "frontend/src"],
  ["Testing", "28 tests incl. review loop, outage, LLM fallback, audit immutability", "pytest", "tests/"],
  ["Local LLMs", "OpenAI-compatible client against Ollama", "Ollama llama3.2:3b", "agentbank/llm.py"],
  ["Deployment", "Multi-stage image, Compose with optional Ollama, Render Blueprint, CI e2e", "Docker, GitHub Actions", "Dockerfile, ci.yml"],
];

export function AgentBankCaseStudy({ project }: { project: ProjectCard }) {
  return (
    <>
      {/* A. Hero */}
      <section className="border-b border-line bg-navy-50">
        <div className="mx-auto grid max-w-page gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <Link href="/#projects" className="text-sm text-accent hover:underline">← All projects</Link>
            <p className="mt-5 font-mono text-xs uppercase tracking-widest text-accent">Project 03 · {project.category}</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-charcoal">AgentBank AI</h1>
            <p className="mt-1 text-lg font-medium text-navy-700">{project.tagline}</p>
            <p className="mt-4 text-[15px] leading-relaxed">
              Six cooperating agents gather evidence on a flagged banking case, score documented risk indicators, write a
              summary in which every claim cites its source, check that summary, and then stop for a person to decide.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">{project.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            <div className="mt-6 flex flex-wrap gap-2">
              <ButtonLink href={project.demoUrl} primary>{project.demoUrl ? "Launch demo" : "Demo: not deployed yet"}</ButtonLink>
              <ButtonLink href={repoUrl(REPO)}>View on GitHub</ButtonLink>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${IMG}/02-agent-run-llm-summary.png`} alt="AgentBank AI agent graph, timeline and reviewed summary" className="w-full rounded-lg border border-line shadow-sm" />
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
            <p><strong>What it does.</strong> An investigator opens a flagged case: a large outbound transfer, a possible account takeover, mule-like activity, a reactivated dormant account or a card dispute. They press <em>Run agents</em> and watch the work happen. The agents pull the customer profile, transactions, logins, payees and earlier cases, apply the handbook’s risk indicators, find the procedure that applies, and produce a summary such as “Payee X was added 2.1 hours before the first payment to it [E9]”. The investigator then approves it, sends it back with a comment, or rejects it.</p>
            <p><strong>Intended users.</strong> Fraud and financial-crime investigators, and the team leads who approve their recommendations.</p>
            <p><strong>Why I built it.</strong> Agent demos often let the model decide everything. In banking, the questions are different: can every statement be traced to a record, what happens when a system is down, who approved this, and can the assistant ever act on an account by itself? I wanted a design where the answers are clear and tested.</p>
          </Section>

          {/* C */}
          <Section id="problem" eyebrow="C" title="Business problem">
            <p>Most of an investigator’s time on a case goes into retrieval and write-up: opening several systems, pulling statements and login history, checking payees and earlier cases, looking up the procedure, and writing it all down. The judgement itself is a small part of the time.</p>
            <p>A language model can speed up the retrieval and the write-up, but an unsupervised assistant can invent amounts, reach conclusions without evidence, fail silently when a source is unavailable, or suggest actions it should never take. The useful role is to <strong>prepare a checked, cited case file and leave the decision with a person</strong>.</p>
            <p className="text-sm text-muted">All customers, cases, indicators and the handbook are fictional. The rules are not any institution’s procedures.</p>
          </Section>

          {/* D */}
          <Section id="solution" eyebrow="D" title="Proposed solution">
            <Flow steps={[
              { title: "Flagged case", detail: "5 case types", tone: "data" },
              { title: "Gather evidence", detail: "read-only tools, E1…En", tone: "data" },
              { title: "Score indicators", detail: "documented rules", tone: "guard" },
              { title: "Draft summary", detail: "LLM, cited", tone: "ai" },
              { title: "Review", detail: "10 checks, ≤3 drafts", tone: "guard" },
              { title: "Approve / change / reject", detail: "person, audited", tone: "human" },
            ]} />
            <div className="mt-4 overflow-x-auto">
              <table className="table-clean">
                <thead><tr><th>Agent</th><th>Job</th><th>LLM?</th></tr></thead>
                <tbody>{agents.map(([a, j, l]) => <tr key={a}><td className="font-medium text-charcoal">{a}</td><td>{j}</td><td>{l}</td></tr>)}</tbody>
              </table>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Automated</h3>
                <ul><li>Retrieving and numbering the evidence</li><li>Scoring indicators and proposing a disposition</li><li>Finding the applicable procedure</li><li>Drafting and checking the summary; retrying failed tools</li></ul>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Human judgement</h3>
                <ul><li>Approving, changing or rejecting every summary</li><li>Any action on an account or customer — no agent can move money, block an account or contact anyone</li><li>Closing the case</li></ul>
              </div>
            </div>
          </Section>

          {/* E */}
          <Section id="showcase" eyebrow="E" title="Application showcase">
            <div className="grid gap-6">
              <Figure src={`${IMG}/03-review-loop-fallback.png`} alt="Review loop with template fallback" caption="The review loop in action: the LLM’s drafts fail the indicator-coverage check, are sent back with specific feedback, and after three attempts the deterministic template writer takes over. The agent graph and timeline show every step." />
              <div className="grid gap-6 md:grid-cols-2">
                <Figure src={`${IMG}/04-tool-outage-recovery.png`} alt="Tool outage recovery" caption="Simulated outage: the login tool fails twice and recovers on the third attempt; the prior-cases tool stays down and the summary discloses the gap." />
                <Figure src={`${IMG}/05-request-changes.png`} alt="Request changes" caption="Human-in-the-loop: the reviewer requests changes with a comment; version 2 is drafted, reviewed and returned for approval." />
                <Figure src={`${IMG}/06-evidence-drawer.png`} alt="Evidence drawer" caption="Clicking a citation opens the exact tool call, arguments and output behind it." />
                <Figure src={`${IMG}/09-audit-log.png`} alt="Audit log" caption="Append-only audit log of human decisions, with reviewer, comment and summary version." />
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
              { title: "React UI", detail: "graph · timeline · approval" },
              { title: "FastAPI", detail: "202 + polling, rate limit", tone: "ai" },
              { title: "LangGraph", detail: "orchestrator + 5 agents", tone: "ai" },
              { title: "Tool runner", detail: "validate · retry · evidence ids", tone: "guard" },
              { title: "SQLite", detail: "bank (read-only), runs, audit, checkpoints" },
            ]} />
            <p className="mt-4">The orchestrator is <strong>code, not an LLM</strong>: a single <code>route()</code> function decides the next agent and logs its reason. A run with no problems always takes the same six steps, and every loop is bounded (3 drafts, then the template writer, then a person). Human approval uses LangGraph’s <code>interrupt()</code> with a SQLite checkpointer, so a run can wait for days and survive a restart.</p>
            <p className="text-sm text-muted">Details are in <code>docs/ARCHITECTURE.md</code>.</p>
          </Section>

          {/* H */}
          <Section id="ai" eyebrow="H" title="AI engineering implementation">
            <h3 className="mb-1 font-semibold text-charcoal">Code decides, the LLM writes</h3>
            <p>Evidence gathering follows a fixed playbook for each case type, and 21 indicators (16 risk-raising, 5 mitigating, such as “established payee −25”) are computed by documented rules that cite the evidence they used. The score sets the disposition. The model never chooses ESCALATE or CLOSE; it explains a decision the rules already made.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">Constrained tool use</h3>
            <p>After the playbook, the LLM may request up to two extra lookups from a 7-tool read-only allow-list. Unknown tools, invalid arguments and repeats of playbook calls are rejected or skipped and logged. On the held-out set I found that a follow-up with a later cut-off date could replace the evidence an indicator was computed from, so playbook evidence now always takes precedence.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">Structured outputs that work on a small local model</h3>
            <p>With Ollama <code>llama3.2:3b</code>, only JSON-schema constrained decoding gave reliably valid summaries; tool-calling and JSON mode failed validation. On the final held-out run, 40 summary calls produced 0 invalid outputs.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">A reviewer made of code</h3>
            <p>Rather than asking a second LLM to judge the first, the Review agent checks what can be checked exactly: cited ids exist, every RM amount appears in the evidence, every indicator is covered, findings are sentences rather than labels, actions fit the disposition and case type, nothing like “freeze the account” or “ask for the OTP” appears, and data gaps are disclosed. Failures go back to the writer as specific feedback.</p>
          </Section>

          {/* I */}
          <Section id="stack" eyebrow="I" title="Technology stack">
            <div className="overflow-x-auto">
              <table className="table-clean">
                <thead><tr><th>Layer</th><th>Technologies</th><th>Why</th></tr></thead>
                <tbody>
                  <tr><td>Orchestration</td><td>LangGraph (StateGraph, interrupt, Command, RetryPolicy, SqliteSaver)</td><td>Explicit graph, built-in pause/resume and checkpoints</td></tr>
                  <tr><td>Tools and LLM</td><td>LangChain Core, langchain-openai</td><td>Typed tools; one client for OpenAI and Ollama</td></tr>
                  <tr><td>LLM</td><td>Ollama llama3.2:3b (measured), any OpenAI-compatible model</td><td>Runs locally with no data leaving the machine</td></tr>
                  <tr><td>Schemas</td><td>Pydantic 2</td><td>Structured outputs and API validation</td></tr>
                  <tr><td>API</td><td>FastAPI, Uvicorn</td><td>Async-friendly, OpenAPI docs</td></tr>
                  <tr><td>Frontend</td><td>React 18, TypeScript, Vite</td><td>Live activity graph and interactive approval</td></tr>
                  <tr><td>Storage</td><td>SQLite (read-only bank, triggers, checkpoints)</td><td>Zero-dependency, enforceable read-only and append-only rules</td></tr>
                  <tr><td>DevOps</td><td>Docker, Compose, GitHub Actions, Render Blueprint</td><td>Reproducible build, evaluation and end-to-end test</td></tr>
                </tbody>
              </table>
            </div>
          </Section>

          {/* J */}
          <Section id="evaluation" eyebrow="J" title="Evaluation and results">
            <p><strong>Method.</strong> A development set (20 cases) was used to build and tune the rules, prompts and checks. A held-out set (30 cases, 6 per case type: 2 positive, 2 benign, 2 borderline) with a different seed was run only afterwards. Each case runs through the whole graph to human approval and is compared with ground truth the agents cannot see.</p>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Held-out set · decisions</h3>
                <MetricBar label="Disposition accuracy" value={1.0} note="30 of 30, both writers" />
                <MetricBar label="Escalation recall" value={1.0} note="10 of 10" />
                <MetricBar label="Indicator recall" value={0.988} note="82 of 83" />
                <MetricBar label="Runs reaching approval under outage" value={1.0} note="30 of 30; 30 gaps all disclosed" />
              </div>
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Held-out set · LLM writer (llama3.2:3b)</h3>
                <MetricBar label="Review passed on first draft" value={0.833} note="25 of 30" />
                <MetricBar label="Review passed in the end" value={1.0} note="5 via template fallback" />
                <MetricBar label="Valid structured outputs" value={1.0} note="40 of 40 calls" />
                <MetricBar label="Follow-up lookups executed" value={0.6} note="18 of 30; 8 duplicates skipped, 4 rejected" />
              </div>
            </div>
            <p className="mt-4"><strong>Latency:</strong> template writer p50 0.16 s per case; LLM writer p50 3.3 s, p95 7.9 s on a local RTX 5060 Ti. <strong>Tests:</strong> 28 pytest tests. <strong>CI:</strong> re-runs the held-out set and requires identical results case by case.</p>
            <p><strong>What the held-out set caught.</strong> Two bugs, both fixed with regression tests: an LLM follow-up that replaced playbook evidence (indicator recall had dropped to 95.2%), and an argument (<code>until=&quot;null&quot;</code>) that passed schema validation but crashed the tool.</p>
            <p><strong>How to read these numbers.</strong> I wrote the data generator, the handbook and the rules, so 100% disposition accuracy measures consistency with the written policy on synthetic data, not fraud detection. The Review agent also has limits: in one demo run the model said an account “was reactivated” when it had not been, and no check caught it. That is exactly why every summary goes to a person.</p>
          </Section>

          {/* K */}
          <Section id="governance" eyebrow="K" title="Security and governance">
            <ul>
              <li><strong>No action capability:</strong> there are no write tools, the bank database is opened read-only (tested), and the strongest action in the vocabulary is “escalate to a human team”.</li>
              <li><strong>Human oversight:</strong> every run stops at approval; request-changes loops back with the reviewer’s comment.</li>
              <li><strong>Traceability:</strong> every finding cites evidence ids; every step is in the execution log.</li>
              <li><strong>Audit logging:</strong> decisions are append-only, enforced by triggers and tested.</li>
              <li><strong>LLM containment:</strong> allow-listed tools, call budget, validated arguments, schema-constrained output, deterministic checks, and a fallback that needs no model.</li>
              <li><strong>Data minimisation:</strong> masked account and phone numbers in the synthetic data.</li>
              <li><strong>Operational controls:</strong> rate limit, security headers, non-root container, secrets only in environment variables.</li>
            </ul>
            <p className="mt-3"><strong>Needed for real deployment:</strong> SSO with roles and four-eyes approval for escalations, verified reviewer identity, encrypted storage, a claim-level fact check, model risk validation, and monitoring of fallback and review-failure rates.</p>
          </Section>

          {/* L */}
          <Section id="impact" eyebrow="L" title="Potential business impact">
            <p>These are expected benefits of the approach, not measured outcomes:</p>
            <ul>
              <li><strong>Less time on retrieval:</strong> about 13 lookups per case are done and numbered before the investigator opens it.</li>
              <li><strong>Consistent case files:</strong> every summary follows the same structure and cites its sources.</li>
              <li><strong>Faster review:</strong> reviewers check citations instead of re-gathering data.</li>
              <li><strong>Visible failures:</strong> outages and model failures show up as disclosed gaps and fallbacks, not silent omissions.</li>
              <li><strong>Defensible decisions:</strong> who approved what, when and on which version is recorded permanently.</li>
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
              <li><strong>Claim-level fact check:</strong> extract each sentence’s claims and verify them against the cited evidence.</li>
              <li><strong>Model comparison:</strong> larger models and cost per case on the same held-out set.</li>
              <li><strong>Learning from reviewers:</strong> use request-changes comments to improve prompts and checks.</li>
              <li><strong>Streaming and scale:</strong> server-sent events, a Postgres checkpointer, and a job queue.</li>
              <li><strong>Access control:</strong> SSO with analyst and approver roles and four-eyes approval.</li>
            </ul>
          </Section>

          {/* O */}
          <Section id="links" eyebrow="O" title="Project links">
            <ul>
              <li>Live demonstration: {project.demoUrl ? <a className="text-accent hover:underline" href={project.demoUrl}>{project.demoUrl}</a> : <span className="text-muted">not deployed yet</span>}</li>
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
