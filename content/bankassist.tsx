import Link from "next/link";
import { ButtonLink, Figure, Flow, MetricBar, Section, Tag } from "@/components/ui";
import { asset, repoUrl, type ProjectCard } from "@/content/site";

const IMG = asset("/projects/bankassist-ai");

const toc = [
  ["overview", "Overview"], ["problem", "Business problem"], ["solution", "Solution"], ["showcase", "Application"],
  ["features", "Features"], ["architecture", "Architecture"], ["ai", "AI engineering"], ["stack", "Stack"],
  ["evaluation", "Evaluation"], ["governance", "Security & governance"], ["impact", "Impact"],
  ["competencies", "Competencies"], ["future", "Future work"], ["links", "Links"],
];

const features: [string, string, string][] = [
  ["Conversational interface", "React chat; conversations and messages stored in SQLite; follow-up questions rewritten into standalone search queries (LLM, or a heuristic in extractive mode).", "Officers can refine a question without repeating context."],
  ["Document upload & PDF processing", "PDF (pypdf, per page), Markdown and TXT; running headers removed, numbered headings detected, lines reflowed; type, size, UTF-8 and SHA-256 duplicate checks.", "New procedures become searchable in seconds without a developer."],
  ["Structure-aware chunking", "Split by heading or page, then ~900-character packing with 150-character overlap; Markdown tables flattened to “Header: value” rows.", "Each retrieved passage is self-contained and citable."],
  ["Embeddings & vector search", "FastEmbed BAAI/bge-small-en-v1.5 (384-dim, ONNX on CPU); exact cosine search over an in-memory matrix persisted as SQLite BLOBs.", "Private and free: no document text leaves the server for retrieval."],
  ["Hybrid ranking", "0.75 × cosine + 0.25 × normalised BM25 implemented in Python.", "Exact identifiers such as form AB-F-221 or “RENTAS” are not lost."],
  ["Retrieval-augmented generation", "Numbered sources [S1]–[S4] and strict grounding rules; Azure OpenAI, any OpenAI-compatible API, or Ollama.", "Answers reflect the bank’s documents, not model memory."],
  ["Citations", "Clickable S# chips open the passage, document, page/section and similarity score; invalid labels are stripped.", "Every fact can be checked in seconds."],
  ["Insufficient-information handling", "Pre-generation relevance gate (similarity + query-term coverage) and an INSUFFICIENT_INFORMATION sentinel from the model.", "The assistant says “I don’t know” instead of guessing."],
  ["Feedback", "Helpful / Not helpful per answer, aggregated in monitoring.", "Identifies weak answers and outdated documents."],
  ["Audit log", "Append-only table; SQLite triggers abort any UPDATE or DELETE.", "Traceability for compliance and model-risk review."],
  ["Latency monitoring", "Retrieval, generation and total time per answer; p50/p95 and a recent-latency chart.", "Performance regressions are visible immediately."],
];

const competencyRows: [string, string, string, string][] = [
  ["Python", "Backend, ingestion, retrieval, evaluation harness", "Python 3.12, FastAPI", "backend/app/*.py"],
  ["LLM & Generative AI", "Grounded answer generation with provider abstraction", "Azure OpenAI, OpenAI-compatible APIs, Ollama", "llm.py, prompts.py"],
  ["Retrieval-Augmented Generation", "Hybrid retrieval, relevance gate, citation validation", "FastEmbed, NumPy, BM25", "rag.py, vectorstore.py"],
  ["Embeddings & vector databases", "Local embedding model; vectors persisted and searched", "BGE-small-en-v1.5, SQLite BLOBs", "embeddings.py, vectorstore.py"],
  ["Data pipelines", "Parse → normalise → chunk → embed → index", "pypdf, custom chunker", "ingestion.py"],
  ["SQL", "Schema design, joins, aggregates, triggers", "SQLite", "db.py, service.py"],
  ["APIs", "13 REST endpoints with validation and OpenAPI docs", "FastAPI, Pydantic", "main.py, /docs"],
  ["Testing", "25 unit/API tests; 47-question RAG evaluation", "pytest, custom harness", "backend/tests, eval/"],
  ["Monitoring", "Latency percentiles, abstention and groundedness rates", "Metrics endpoint + dashboard", "service.metrics()"],
  ["AI governance & security", "Audit trail, abstention, prompt-injection mitigation, rate limits", "SQLite triggers, prompt rules", "db.py, prompts.py, main.py"],
  ["MLOps & deployment", "Container build, CI with evaluation and smoke test", "Docker, GitHub Actions", "Dockerfile, ci.yml"],
  ["Frontend", "Typed SPA with citations, monitoring and audit views", "React, TypeScript, Vite", "frontend/src"],
];

export function BankAssistCaseStudy({ project }: { project: ProjectCard }) {
  return (
    <>
      {/* A. Hero */}
      <section className="border-b border-line bg-navy-50">
        <div className="mx-auto grid max-w-page gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <Link href="/#projects" className="text-sm text-accent hover:underline">← All projects</Link>
            <p className="mt-5 font-mono text-xs uppercase tracking-widest text-accent">Project 01 · {project.category}</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-charcoal">BankAssist AI</h1>
            <p className="mt-1 text-lg font-medium text-navy-700">Intelligent banking knowledge assistant</p>
            <p className="mt-4 text-[15px] leading-relaxed">
              A retrieval-augmented assistant that answers corporate banking operations questions from policy and
              procedure documents, cites the exact passage behind every fact, and refuses questions the documents do not
              cover.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">{project.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            <div className="mt-6 flex flex-wrap gap-2">
              <ButtonLink href={project.demoUrl} primary>{project.demoUrl ? "Launch demo" : "Demo: not deployed yet"}</ButtonLink>
              <ButtonLink href={repoUrl("bankassist-ai")}>View on GitHub</ButtonLink>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${IMG}/02-answer-with-citations.png`} alt="BankAssist AI answering with citations" className="w-full rounded-lg border border-line shadow-sm" />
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
            <p><strong>What it does.</strong> An officer types a question such as “When is a call-back verification mandatory?”. BankAssist searches an indexed knowledge base, checks whether the best passages are relevant enough to answer, drafts an answer only from those passages, and shows each source with its page or section.</p>
            <p><strong>Intended users.</strong> Corporate banking operations staff — relationship managers, payment operations officers and fraud analysts — who need a precise fact from internal guidance while a case or a customer is waiting.</p>
            <p><strong>Why I built it.</strong> In operations work the hard part is rarely knowing that a rule exists; it is finding the exact threshold, time limit or approver quickly and being able to show where it came from. I wanted to see how far a small, transparent RAG system could go towards that while staying honest about what it does not know.</p>
          </Section>

          {/* C */}
          <Section id="problem" eyebrow="C" title="Business problem">
            <p>Corporate banking relies on many documents: onboarding checklists, fraud escalation procedures, payment cut-offs, product FAQs and regulatory summaries. They are long, updated at different times, and written for reference rather than quick lookup. Searching them manually takes time, and answers given from memory can drift from the written procedure.</p>
            <p>A general-purpose chatbot does not solve this. It does not know the institution’s documents, it can produce confident but invented procedures, and it gives no way to verify an answer — all unacceptable in a regulated environment. The appropriate use of AI here is narrower: <strong>find the right passage, summarise it faithfully, and make verification effortless.</strong></p>
            <p className="text-sm text-muted">All documents in this project describe a fictional bank and were written for the demo. They do not reflect any real institution’s procedures.</p>
          </Section>

          {/* D */}
          <Section id="solution" eyebrow="D" title="Proposed solution">
            <Flow steps={[
              { title: "Question", detail: "officer", tone: "human" },
              { title: "Hybrid retrieval", detail: "semantic + BM25", tone: "ai" },
              { title: "Relevance gate", detail: "answer or abstain", tone: "guard" },
              { title: "Grounded LLM answer", detail: "[S#] citations", tone: "ai" },
              { title: "Citation check", detail: "drop invalid labels", tone: "guard" },
              { title: "Verify & decide", detail: "officer", tone: "human" },
            ]} />
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Automated</h3>
                <ul><li>Finding relevant passages across documents</li><li>Drafting a concise, cited answer</li><li>Declining questions the documents do not cover</li><li>Recording every interaction</li></ul>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Human judgement</h3>
                <ul><li>Checking the cited passage before acting</li><li>Every operational decision — the assistant cannot approve, block or authorise</li><li>Correcting or updating source documents</li><li>Reviewing negative feedback and audit events</li></ul>
              </div>
            </div>
          </Section>

          {/* E */}
          <Section id="showcase" eyebrow="E" title="Application showcase">
            <div className="grid gap-6">
              <Figure src={`${IMG}/01-home.png`} alt="Home screen with sample questions" caption="Start screen: sample questions (including one deliberately out of scope), short instructions, and the generation-mode badge. Here it shows ‘LLM · llama3.2:3b’; with no LLM configured it says “Extractive mode · no LLM configured”." />
              <Figure src={`${IMG}/03-pdf-source.png`} alt="Answer citing a PDF page" caption="LLM answer drawn from a PDF: the S2 citation points to page 2 of the business email compromise advisory, with the exact passage and its similarity score in the Sources panel." />
              <div className="grid gap-6 md:grid-cols-2">
                <Figure src={`${IMG}/04-insufficient-information.png`} alt="Insufficient information" caption="Out-of-scope question (credit card fee): the relevance gate stops generation and the assistant says it does not have enough information." />
                <Figure src={`${IMG}/05-monitoring.png`} alt="Monitoring tab" caption="Monitoring: answer/abstention counts, latency p50/p95, retrieval vs generation time, groundedness and feedback, plus recent latency." />
                <Figure src={`${IMG}/06-knowledge-base.png`} alt="Knowledge base tab" caption="Knowledge base: upload PDF/Markdown/TXT, see chunk counts per document; seed documents are protected from deletion." />
                <Figure src={`${IMG}/07-audit-log.png`} alt="Audit log" caption="Append-only audit log: questions, outcomes, latency, uploads, feedback and resets, with the acting user." />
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
            <h3 className="mb-1 mt-2 font-semibold text-charcoal">System</h3>
            <Flow steps={[
              { title: "React + TypeScript SPA", detail: "chat, sources, monitoring, audit" },
              { title: "FastAPI", detail: "13 REST endpoints, validation, rate limit", tone: "ai" },
              { title: "RAG pipeline", detail: "rewrite → retrieve → gate → generate", tone: "ai" },
              { title: "SQLite", detail: "docs, chunk vectors, chats, feedback, audit" },
            ]} />
            <h3 className="mb-1 mt-6 font-semibold text-charcoal">Ingestion data flow</h3>
            <Flow steps={[
              { title: "Upload", detail: "PDF / MD / TXT" },
              { title: "Validate", detail: "type, size, UTF-8, SHA-256", tone: "guard" },
              { title: "Parse & normalise", detail: "pages, headings, tables" },
              { title: "Chunk", detail: "~900 chars, 150 overlap" },
              { title: "Embed", detail: "bge-small, local ONNX", tone: "ai" },
              { title: "Index", detail: "BLOB + in-memory matrix" },
            ]} />
            <h3 className="mb-2 mt-6 font-semibold text-charcoal">Database</h3>
            <p><code>documents</code> 1—n <code>chunks</code> (text, page, section, 384-float embedding) · <code>conversations</code> 1—n <code>messages</code> (answer, citations JSON, status, grounded flag, latency) 1—0..1 <code>feedback</code> · <code>audit_log</code> (append-only via triggers).</p>
            <h3 className="mb-2 mt-6 font-semibold text-charcoal">Deployment</h3>
            <p>Multi-stage Docker build: Node builds the frontend, then a slim Python image installs the API, <strong>bakes the embedding model into the image</strong> and runs as a non-root user on the port the host provides; the public demo runs on Render's free tier from a Blueprint file. Docker Compose adds an Ollama container for fully local generation. GitHub Actions runs pytest, the frontend build, the retrieval evaluation and a container smoke test.</p>
            <p className="text-sm text-muted">Full Mermaid diagrams (system, ingestion, request sequence, ER diagram, deployment) are in <code>docs/ARCHITECTURE.md</code> in the repository.</p>
          </Section>

          {/* H */}
          <Section id="ai" eyebrow="H" title="AI engineering implementation">
            <h3 className="mb-1 font-semibold text-charcoal">Model selection</h3>
            <p>Embeddings use <code>BAAI/bge-small-en-v1.5</code> through FastEmbed: a 384-dimension model that runs on CPU via ONNX Runtime in ~10 ms per query, so the public demo needs no GPU and no API key. Generation is pluggable — Azure OpenAI for an enterprise setting, any OpenAI-compatible endpoint (OpenAI, Groq, Gemini) for a hosted demo, or Ollama for fully local inference.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">Chunking and embeddings</h3>
            <p>Each chunk is embedded as <code>title &gt; section</code> plus text, so a one-line FAQ answer keeps the context of its question. PDF running headers that repeat on every page are removed, otherwise every chunk would share the same disclaimer text and look similar to every query.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">Hybrid retrieval</h3>
            <p>Ranking combines cosine similarity (paraphrases) with BM25 (exact terms). In testing, “What is the cut-off time for RENTAS payments?” is the kind of query where the keyword signal matters: the relevant table chunk has a modest cosine score of 0.65 but a strong lexical match.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">Relevance gate — the main hallucination control</h3>
            <p>Similarity alone did not separate answerable from unanswerable questions: “What is the credit card annual fee?” scored 0.62 against a trade-finance chunk, close to genuine answers at 0.65. The gate therefore uses two signals: answer if the best cosine is ≥ 0.72, or if it is ≥ 0.55 <em>and</em> at least 60% of the question’s content words occur in the retrieved chunks. Thresholds were grid-searched on a tune split and reported on a held-out split.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">Prompt engineering</h3>
            <p>The system prompt requires facts only from numbered sources, a <code>[S#]</code> citation for each, the exact token <code>INSUFFICIENT_INFORMATION</code> when sources are inadequate, treating source text as data (prompt-injection mitigation), and never approving or blocking anything. After generation, citation labels that do not correspond to a retrieved source are removed and the answer is flagged as unverified if none remain.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">Extractive fallback</h3>
            <p>When no LLM is configured the app still works: it ranks sentences, table rows and list blocks from the retrieved chunks (70% semantic, 30% keyword overlap) and quotes the best three with citations. The UI labels this mode explicitly, so it is never mistaken for generated text.</p>
          </Section>

          {/* I */}
          <Section id="stack" eyebrow="I" title="Technology stack">
            <div className="overflow-x-auto">
              <table className="table-clean">
                <thead><tr><th>Layer</th><th>Technologies</th><th>Why</th></tr></thead>
                <tbody>
                  <tr><td>Frontend</td><td>React 18, TypeScript, Vite</td><td>Typed components, fast builds, served by the API as static files</td></tr>
                  <tr><td>Backend</td><td>Python 3.12, FastAPI, Pydantic</td><td>Request validation and OpenAPI documentation built in</td></tr>
                  <tr><td>Database</td><td>SQLite (WAL)</td><td>Zero-configuration storage for documents, vectors, chats and audit</td></tr>
                  <tr><td>AI / ML</td><td>FastEmbed, ONNX Runtime, BGE-small; Azure OpenAI / OpenAI-compatible / Ollama</td><td>Free local embeddings; choice of cloud or local LLM</td></tr>
                  <tr><td>Data engineering</td><td>pypdf, custom chunker, NumPy, BM25</td><td>Transparent, testable pipeline</td></tr>
                  <tr><td>DevOps</td><td>Docker, Docker Compose, GitHub Actions</td><td>Single-container deployment, CI with evaluation</td></tr>
                  <tr><td>Cloud</td><td>Render (Docker, free tier); Azure OpenAI optional</td><td>Free hosting; enterprise LLM path</td></tr>
                  <tr><td>Monitoring</td><td>Metrics endpoint, dashboard, append-only audit log</td><td>Observability without extra infrastructure</td></tr>
                </tbody>
              </table>
            </div>
          </Section>

          {/* J */}
          <Section id="evaluation" eyebrow="J" title="Evaluation and results">
            <p><strong>Method.</strong> A golden set of 47 questions: 35 answerable (each with an expected source document and expected facts) and 12 that the knowledge base cannot answer. Questions are split into a <em>tune</em> set (19) used to choose gate thresholds and a held-out <em>test</em> set (28). Measured on 2 December 2026 on a CPU laptop (no GPU), 9 documents / 73 chunks, with <code>llama3.2:3b</code> running locally in Ollama and, for comparison, in extractive mode without an LLM.</p>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">LLM mode · held-out test split</h3>
                <MetricBar label="Retrieval hit@1" value={0.952} />
                <MetricBar label="Mean reciprocal rank" value={0.976} />
                <MetricBar label="Unanswerable correctly refused" value={1.0} note="7 of 7" />
                <MetricBar label="Answerable questions answered" value={1.0} />
                <MetricBar label="Answer correctness" value={1.0} note="all expected facts present" />
                <MetricBar label="Citation precision" value={1.0} />
                <MetricBar label="Groundedness" value={0.952} note="1 correct answer lacked a citation" />
              </div>
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Extractive mode (no LLM) · same split</h3>
                <MetricBar label="Retrieval hit@1" value={0.952} />
                <MetricBar label="Mean reciprocal rank" value={0.976} />
                <MetricBar label="Unanswerable correctly refused" value={0.857} note="6 of 7" />
                <MetricBar label="Answerable questions answered" value={1.0} />
                <MetricBar label="Answer correctness" value={0.81} />
                <MetricBar label="Citation precision" value={0.714} />
                <MetricBar label="Groundedness" value={1.0} />
              </div>
            </div>
            <p className="mt-4"><strong>Latency:</strong> LLM mode p50 2.43 s / p95 2.86 s (3B model generating on CPU; retrieval itself is ~5–8 ms). Extractive mode p50 41 ms. <strong>Tests:</strong> 27 pytest tests pass.</p>
            <p><strong>What evaluation with a real model uncovered.</strong> The first LLM run exposed two bugs that unit tests with a scripted model had missed. The model sometimes wrote <code>INSUFFICIENT INFORMATION</code> with a space, so a refusal was counted as an answer. It also sometimes cited as <code>[Source: S1]</code>, so a correct answer was flagged as unverified. I fixed both by tolerant parsing, added regression tests, and re-ran the evaluation.</p>
            <p><strong>Limitations.</strong> Answer correctness is an automatic fact-match check, which does not detect an extra wrong claim; my manual reading of the answers found none, but that was an informal check rather than a formal review. Results vary slightly between runs (groundedness 0.97–1.00). The golden set is small and written by the same author as the documents, so these numbers show that the pipeline works as designed on this data, not how it would perform on a real document collection.</p>
          </Section>

          {/* K */}
          <Section id="governance" eyebrow="K" title="Security and governance">
            <ul>
              <li><strong>Synthetic data:</strong> every document describes a fictional bank and carries a “FICTIONAL DOCUMENT” banner; no real customer data, procedures or detection rules.</li>
              <li><strong>Data privacy:</strong> embeddings are computed locally; only the retrieved passages and the question are sent to an LLM, and only if one is configured.</li>
              <li><strong>Human oversight:</strong> answers are advisory and cite sources; the prompt forbids approving, blocking or authorising.</li>
              <li><strong>Explainability:</strong> each answer shows which passages were used and their similarity scores.</li>
              <li><strong>Audit logging:</strong> append-only table enforced by database triggers, verified by a test.</li>
              <li><strong>Input validation:</strong> Pydantic schemas, question length limit, upload type/size/encoding/duplicate checks, filename sanitisation.</li>
              <li><strong>Responsible AI:</strong> abstention instead of guessing; citation validation; out-of-scope sample included in the demo.</li>
              <li><strong>Secure API integration:</strong> keys only from environment variables or platform secrets; never logged; per-client rate limit.</li>
            </ul>
            <p className="mt-3"><strong>Needed for real deployment:</strong> SSO with role-based and document-level access control (filter retrieval by entitlement), encryption at rest, PII redaction in logs, upload malware/DLP scanning, a managed database with backups, SIEM log forwarding, model risk management approval, regular red-teaming for prompt injection, and document ownership with review dates.</p>
          </Section>

          {/* L */}
          <Section id="impact" eyebrow="L" title="Potential business impact">
            <p>These are expected benefits of the approach, not measured outcomes:</p>
            <ul>
              <li><strong>Faster information retrieval</strong> — a cited answer in about 2.5 seconds with a small local model on a CPU laptop, instead of opening and searching several documents.</li>
              <li><strong>More consistent answers</strong> — staff receive the written procedure rather than recollection.</li>
              <li><strong>Reduced repetitive work</strong> — fewer routine “what is the cut-off / which form” questions routed to supervisors.</li>
              <li><strong>Better decision support</strong> — the officer still decides, with the source in front of them.</li>
              <li><strong>Knowledge gap detection</strong> — abstentions and negative feedback show which topics the documents do not cover.</li>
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
              <li><strong>Scalability:</strong> PostgreSQL + pgvector or Azure AI Search; background ingestion workers.</li>
              <li><strong>Security:</strong> Entra ID / OIDC sign-in, document-level permissions in retrieval, PII redaction.</li>
              <li><strong>Performance:</strong> cross-encoder re-ranking; streaming responses; embedding cache.</li>
              <li><strong>Reliability:</strong> provider fallback chain and retries; persistent storage on hosting.</li>
              <li><strong>Enterprise integration:</strong> SharePoint / Confluence connectors with change detection.</li>
              <li><strong>Monitoring:</strong> Prometheus metrics, OpenTelemetry traces, alerting on error rate and latency.</li>
              <li><strong>AI governance:</strong> LLM-mode evaluation with judge model plus human review; document versioning and expiry.</li>
            </ul>
          </Section>

          {/* O */}
          <Section id="links" eyebrow="O" title="Project links">
            <ul>
              <li>Live demonstration: <a className="text-accent hover:underline" href={project.demoUrl}>{project.demoUrl}</a> <span className="text-muted">(Render free tier, extractive mode; the first visit after idle takes about a minute to wake)</span></li>
              <li>GitHub repository: <a className="text-accent hover:underline" href={repoUrl("bankassist-ai")}>{repoUrl("bankassist-ai")}</a></li>
              <li>Technical documentation: <a className="text-accent hover:underline" href={`${repoUrl("bankassist-ai")}/blob/main/docs/ARCHITECTURE.md`}>docs/ARCHITECTURE.md</a></li>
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
