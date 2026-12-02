import Link from "next/link";
import { ButtonLink, Figure, Flow, MetricBar, Section, Tag } from "@/components/ui";
import { asset, repoUrl, type ProjectCard } from "@/content/site";

const IMG = asset("/projects/bankdoc-ai");
const REPO = "bankdoc-ai";

const toc = [
  ["overview", "Overview"], ["problem", "Business problem"], ["solution", "Solution"], ["showcase", "Application"],
  ["features", "Features"], ["architecture", "Architecture"], ["ai", "AI engineering"], ["stack", "Stack"],
  ["evaluation", "Evaluation"], ["governance", "Security & governance"], ["impact", "Impact"],
  ["competencies", "Competencies"], ["future", "Future work"], ["links", "Links"],
];

const docTypes: [string, string, string][] = [
  ["Bank statement", "Account holder, account number, period, opening and closing balance; transaction table", "Running balance on every row; opening + credits − debits = closing; dates inside the period"],
  ["Invoice", "Supplier, buyer, invoice number and date, due date, subtotal, tax, total; line items", "Quantity × price per line; lines sum to subtotal; subtotal + tax = total; due date after invoice date"],
  ["Financial statement", "Company, period end, revenue, costs, profit, assets, liabilities, equity", "Revenue − cost of sales = gross profit; profit before tax, net profit after tax; assets = liabilities + equity"],
  ["Company registration", "Company name, 12-digit registration number, incorporation date, directors", "Directors present; registration number year matches incorporation; appointment dates after incorporation"],
  ["Transaction report", "Account, period, count and total; transaction list", "Row count and total match the list; dates inside the period"],
];

const features: [string, string, string][] = [
  ["Two extraction engines", "Lite: pdfplumber text layer, RapidOCR for scans with projection-profile deskew. Docling: layout model and TableFormer. Both produce the same positioned-lines form.", "A small engine for a free host and a stronger one where tables matter."],
  ["Rule-based extraction", "Label vocabulary, typed value parsers (dates, RM amounts, masked accounts, registration numbers), positional table parser with column bands and wrapped-text joining.", "Every value can be traced to the label and position it came from."],
  ["LLM label mapping fallback", "Only when a required field or table is missing: a local 3B model maps unfamiliar labels to fields through a JSON-schema enum of page snippets; values are re-read by the rules.", "Handles new layouts without letting the model invent values."],
  ["Validation checks", "Arithmetic and consistency checks per document type (running balances, totals, tax, balance sheet), plus required-field and format checks.", "Inconsistent documents are flagged, not silently accepted."],
  ["Field status", "ok, review, missing or corrected, from confidence, OCR, LLM mapping and failed checks.", "Reviewers look only at what needs attention."],
  ["Review and correction", "Side-by-side page preview, editable fields and table cells, re-extract as another type, approve; every correction re-runs the checks.", "A person fixes and signs off the result."],
  ["Append-only audit trail", "Corrections table whose UPDATE and DELETE are blocked by SQLite triggers; who, when, old value, new value, note.", "Every change after extraction is on record."],
  ["Exports", "JSON, CSV zip and Excel (fields, tables, validation, corrections, about sheets).", "Results flow into the systems people already use."],
  ["Measured evaluation", "Dev and held-out test sets with ground truth, an unseen layout, scans and injected errors; CI reproduces the rules-only results.", "Accuracy claims can be checked and regressions are caught."],
];

const competencyRows: [string, string, string, string][] = [
  ["Document AI", "Text-layer and OCR engines behind one interface", "pdfplumber, RapidOCR, Docling", "bankdoc/engines.py, layout.py"],
  ["Information extraction", "Labelled key/value and positional table extraction", "Python, regex", "bankdoc/extract.py"],
  ["LLM integration", "Schema-constrained label mapping, classification fallback", "Ollama llama3.2:3b, OpenAI-compatible API", "bankdoc/llm_map.py"],
  ["Data quality", "Per-type arithmetic and consistency checks; field status", "Python", "bankdoc/validate.py, pipeline.py"],
  ["Evaluation", "Dev/test protocol, unseen layout, error injection, sensitivity study", "Python, JSON results", "eval/run_eval.py, docs/EVALUATION.md"],
  ["Synthetic data", "Seeded generator for 5 types, 3 layouts, scans and injected errors", "reportlab, Pillow", "bankdoc/synth.py"],
  ["Human-in-the-loop", "Review, correction, re-extraction and approval with audit", "SQLite triggers", "bankdoc/store.py"],
  ["REST APIs", "Upload, review, correct, approve, export, stats, evaluation", "FastAPI, Pydantic", "api/main.py"],
  ["Frontend", "Review panel with page preview, editors and charts", "Streamlit, Altair", "dashboard/"],
  ["Testing", "58 tests: parsing, extraction on PDFs, API, audit log, LLM mapping with a fake model", "pytest, ruff", "tests/"],
  ["Deployment", "Single container (UI + internal API), Render Blueprint, CI with Docker smoke test", "Docker, GitHub Actions", "Dockerfile, ci.yml"],
];

export function BankDocCaseStudy({ project }: { project: ProjectCard }) {
  return (
    <>
      {/* A. Hero */}
      <section className="border-b border-line bg-navy-50">
        <div className="mx-auto grid max-w-page gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <Link href="/#projects" className="text-sm text-accent hover:underline">← All projects</Link>
            <p className="mt-5 font-mono text-xs uppercase tracking-widest text-accent">Project 04 · {project.category}</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-charcoal">BankDoc AI</h1>
            <p className="mt-1 text-lg font-medium text-navy-700">{project.tagline}</p>
            <p className="mt-4 text-[15px] leading-relaxed">
              Reads bank statements, invoices, financial statements, company registrations and transaction reports, digital
              or scanned, extracts the fields and tables, checks that the numbers add up, and gives a person a review screen
              to correct and approve the result, with every change recorded.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">{project.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            <div className="mt-6 flex flex-wrap gap-2">
              <ButtonLink href={project.demoUrl} primary>{project.demoUrl ? "Launch demo" : "Demo: not deployed yet"}</ButtonLink>
              <ButtonLink href={repoUrl(REPO)}>View on GitHub</ButtonLink>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${IMG}/01-review-layout-c-corrected.png`} alt="BankDoc AI review screen with page preview, extracted fields and checks" className="w-full rounded-lg border border-line shadow-sm" />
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
            <p><strong>What it does.</strong> An operations analyst uploads a PDF. BankDoc AI works out what kind of document it is, reads the text (running OCR on scanned pages), extracts the fields and tables defined for that type, and runs consistency checks such as “does every running balance follow from the row above?”. Each field is marked ok, review or missing. The analyst sees the page next to the extracted data, fixes what is wrong, approves the document and exports JSON, CSV or Excel.</p>
            <p><strong>Intended users.</strong> Credit, onboarding and operations teams that re-key data from customer documents.</p>
            <p><strong>Why I built it.</strong> Document extraction demos usually show one clean PDF. The real questions are what happens with a scan, with a layout nobody has seen, and with a document whose numbers do not add up. I wanted to measure those cases honestly and design for a reviewer, not around one.</p>
          </Section>

          {/* C */}
          <Section id="problem" eyebrow="C" title="Business problem">
            <p>Banks receive statements, invoices, financial statements and company documents in many layouts, often as scans. Re-keying them is slow and error-prone, and a typo in a balance or a registration number can flow straight into a credit or compliance decision.</p>
            <p>Fully automatic extraction is not the answer either: every extractor fails on some layout or scan, and a confident wrong value is worse than a missing one. The useful role is to <strong>extract what can be extracted, check it, say clearly what is uncertain, and make correction fast and auditable</strong>.</p>
            <p className="text-sm text-muted">All documents, banks, companies and people are synthetic and generated by the project. No real documents or institution templates were used.</p>
          </Section>

          {/* D */}
          <Section id="solution" eyebrow="D" title="Proposed solution">
            <Flow steps={[
              { title: "PDF upload", detail: "digital or scanned", tone: "data" },
              { title: "Read", detail: "text layer or OCR", tone: "data" },
              { title: "Classify and extract", detail: "rules, 5 types", tone: "data" },
              { title: "LLM label mapping", detail: "only if fields missing", tone: "ai" },
              { title: "Validate", detail: "arithmetic checks", tone: "guard" },
              { title: "Review and approve", detail: "person, audited", tone: "human" },
            ]} />
            <div className="mt-4 overflow-x-auto">
              <table className="table-clean">
                <thead><tr><th>Document type</th><th>Extracted</th><th>Checked</th></tr></thead>
                <tbody>{docTypes.map(([a, b, c]) => <tr key={a}><td className="font-medium text-charcoal">{a}</td><td>{b}</td><td>{c}</td></tr>)}</tbody>
              </table>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Automated</h3>
                <ul><li>Reading text and OCR on scans</li><li>Classifying the document type</li><li>Extracting fields and tables</li><li>Checking the numbers and marking uncertain fields</li></ul>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Human judgement</h3>
                <ul><li>Correcting fields and cells marked for review</li><li>Deciding whether a failed check is an extraction error or a problem with the document</li><li>Approving the document before export</li></ul>
              </div>
            </div>
          </Section>

          {/* E */}
          <Section id="showcase" eyebrow="E" title="Application showcase">
            <div className="grid gap-6">
              <Figure src={`${IMG}/03-failed-check.png`} alt="Failed validation check" caption="A financial statement with an injected error: profit before tax minus tax does not equal the profit shown. The failed check is shown first and the fields involved are marked for review." />
              <div className="grid gap-6 md:grid-cols-2">
                <Figure src={`${IMG}/02-scanned-statement-ocr.png`} alt="Scanned bank statement" caption="A scanned bank statement (no text layer) read with RapidOCR after deskewing; all six checks pass and the page is flagged as OCR so values get a closer look." />
                <Figure src={`${IMG}/04-history.png`} alt="Document history" caption="History of processed documents with status, type and filters; each opens the review panel." />
                <Figure src={`${IMG}/05-accuracy.png`} alt="Accuracy page" caption="The measured results, by engine and by layout, shown in the app with the evaluation protocol." />
                <Figure src={`${IMG}/08-openapi.png`} alt="OpenAPI documentation" caption="The FastAPI service behind the UI: upload, review, correct, approve and export." />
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
              { title: "Streamlit UI", detail: "review · history · accuracy" },
              { title: "FastAPI", detail: "internal, port 8000", tone: "ai" },
              { title: "Engine", detail: "lite or Docling", tone: "data" },
              { title: "Extract + validate", detail: "rules, optional LLM", tone: "guard" },
              { title: "SQLite", detail: "documents, append-only corrections" },
            ]} />
            <p className="mt-4">Both engines produce the same intermediate form: lines of positioned text segments. The extraction rules therefore do not care whether text came from a PDF text layer, from RapidOCR or from Docling. In Docker the UI and the API run in one container, and only the UI port is public.</p>
            <p className="text-sm text-muted">Details are in <code>docs/ARCHITECTURE.md</code>.</p>
          </Section>

          {/* H */}
          <Section id="ai" eyebrow="H" title="AI engineering implementation">
            <h3 className="mb-1 font-semibold text-charcoal">Rules first, model as a fallback</h3>
            <p>The rules were written from two layouts. The held-out test set adds a third layout, with different wording on almost every label, stacked labels and different table styles. On that layout the rules alone found 25% of fields and no table rows. Rather than add the test layout’s wording to the rules, which would fit the test set, I added a fallback that runs only when a required field or a table is missing.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">The model maps labels; it never writes values</h3>
            <p>The fallback collects short snippets from the page that could be labels, with dates, amounts, company names, table rows and values next to labels removed. It then asks the model one question: for each missing field or column, which snippet is its label, or none. The JSON schema allows only the page’s own snippets or null, so the model cannot invent text. The chosen labels are added to that document’s vocabulary and the normal rules read the values, at 0.75× confidence and marked “label mapped by LLM”.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">Small models are sensitive to wording</h3>
            <p>I tuned the prompt on the development set with the built-in vocabulary switched off, so every label was unseen. Small wording changes moved field accuracy by 4 to 8 points, and a “more helpful” prompt that gave each snippet its context made <code>llama3.2:3b</code> return null for most table columns (8.2% of rows). The simplest variant was the best and was frozen before the test run.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">Checks catch what extraction gets wrong</h3>
            <p>Validation does two jobs. It flags documents whose numbers are inconsistent, and it catches extraction errors: in one scan OCR read a credit of 717.77 as 1.7, and the running-balance check pointed at exactly that row.</p>
          </Section>

          {/* I */}
          <Section id="stack" eyebrow="I" title="Technology stack">
            <div className="overflow-x-auto">
              <table className="table-clean">
                <thead><tr><th>Layer</th><th>Technologies</th><th>Why</th></tr></thead>
                <tbody>
                  <tr><td>PDF and OCR</td><td>pdfplumber, pypdfium2, RapidOCR (ONNX Runtime)</td><td>Fits in 512 MB on a free host</td></tr>
                  <tr><td>Document AI (optional)</td><td>Docling with TableFormer</td><td>Better table structure on difficult layouts</td></tr>
                  <tr><td>LLM (optional)</td><td>Ollama llama3.2:3b (measured), any OpenAI-compatible API</td><td>Runs locally; only short label snippets are sent</td></tr>
                  <tr><td>Schemas</td><td>Pydantic 2</td><td>Typed results and API validation</td></tr>
                  <tr><td>API</td><td>FastAPI, Uvicorn</td><td>OpenAPI docs, simple testing</td></tr>
                  <tr><td>UI</td><td>Streamlit, Altair</td><td>Fast review tooling with editable tables</td></tr>
                  <tr><td>Storage and export</td><td>SQLite with triggers, openpyxl</td><td>Enforced append-only audit; Excel output</td></tr>
                  <tr><td>DevOps</td><td>Docker, GitHub Actions, Render Blueprint</td><td>Reproducible build, evaluation and smoke test</td></tr>
                </tbody>
              </table>
            </div>
          </Section>

          {/* J */}
          <Section id="evaluation" eyebrow="J" title="Evaluation and results">
            <p><strong>Method.</strong> A development set (40 documents, layouts A and B, 10 scanned, 13 with an injected error) was used to build the rules and tune the LLM step. A held-out test set (60 documents, layouts A, B and the unseen C, 20 scanned, 16 with an injected error) used a different seed. Every value is compared with the generator’s ground truth, which the pipeline never reads.</p>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Test set · lite engine</h3>
                <MetricBar label="Fields, rules only (run 1)" value={0.747} note="448 of 600" />
                <MetricBar label="Fields, rules + LLM (run 2)" value={0.812} note="487 of 600" />
                <MetricBar label="Table rows, rules + LLM" value={0.762} note="420 of 551" />
                <MetricBar label="Wrong fields already flagged" value={0.876} note="99 of 113" />
              </div>
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Test set · unseen layout C and checks</h3>
                <MetricBar label="Layout C fields: rules → rules + LLM" value={0.445} note="from 25.0%" />
                <MetricBar label="Layout C rows, Docling + LLM" value={0.825} note="lite: 41.5%" />
                <MetricBar label="Injected errors caught" value={0.8125} note="13 of 16" />
                <MetricBar label="Clean documents with no false alarm" value={0.977} note="43 of 44 (lite); 44 of 44 (Docling)" />
              </div>
            </div>
            <p className="mt-4"><strong>Layouts A and B</strong> on the test set: 99–100% of fields. <strong>Development set:</strong> 100% of fields, 99.5% of rows (lite). <strong>Speed:</strong> lite p50 0.04 s per document without the LLM, about 1 s when it runs; Docling p50 about 4 s, on CPU. <strong>Tests:</strong> 58 pytest tests. <strong>CI:</strong> re-runs the rules-only evaluation and compares it with the committed results.</p>
            <p><strong>Where it still fails.</strong> On layout C, 14 wrong values were marked ok: a stacked label merged with its value, so the rules read the neighbouring cell (an account number as the account holder). Text fields have no arithmetic check to contradict them. I found this on the test set and left it unfixed so the numbers stay honest. The three missed injected errors are all layout C documents where the total or balance the check needs was not extracted; those documents were sent to review for missing fields instead.</p>
            <p><strong>How to read these numbers.</strong> I wrote the generator, the layouts and the rules, so the data is cleaner than real customer documents. Run 1’s result motivated the LLM step, so run 2 is not a fully blind estimate. The value of the project is the protocol and the failure analysis, not the headline percentage.</p>
          </Section>

          {/* K */}
          <Section id="governance" eyebrow="K" title="Security and governance">
            <ul>
              <li><strong>Human oversight:</strong> uncertain and inconsistent fields are marked for review; documents are approved by a named person before export.</li>
              <li><strong>Audit logging:</strong> corrections, type changes and approvals are append-only, enforced by database triggers and tested.</li>
              <li><strong>LLM containment:</strong> off by default; runs only when something is missing; can only choose snippets from the page; values still come from the rules; mapped values are lower-confidence and labelled.</li>
              <li><strong>Data minimisation:</strong> only short label snippets are sent to the model, never whole pages; the default deployment uses no LLM.</li>
              <li><strong>Input checks:</strong> 10 MB and 20-page limits, PDF signature check, and the file must open before processing.</li>
              <li><strong>Operational controls:</strong> internal-only API, non-root container, secrets only in environment variables, JSON access logs.</li>
            </ul>
            <p className="mt-3"><strong>Needed for real deployment:</strong> SSO with roles and four-eyes approval, encrypted storage with retention rules, malware scanning of uploads, PII handling review, validation on real document samples, and monitoring of review and correction rates by layout.</p>
          </Section>

          {/* L */}
          <Section id="impact" eyebrow="L" title="Potential business impact">
            <p>These are expected benefits of the approach, not measured outcomes:</p>
            <ul>
              <li><strong>Less re-keying:</strong> known layouts are extracted almost completely; reviewers correct instead of typing.</li>
              <li><strong>Targeted review:</strong> 87.6% of wrong fields were already marked, so attention goes where it is needed.</li>
              <li><strong>Earlier detection:</strong> inconsistent statements and invoices are flagged before they reach a decision.</li>
              <li><strong>Adaptable to new layouts:</strong> the fallback recovers part of an unseen layout without code changes, and corrections show which labels to add.</li>
              <li><strong>Defensible data:</strong> every value can be traced to its source and every change to a person.</li>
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
              <li><strong>Learning from corrections:</strong> suggest new labels from reviewers’ corrections, with approval before they enter the vocabulary.</li>
              <li><strong>Checks for text fields:</strong> cross-document checks such as the account holder matching the customer record.</li>
              <li><strong>Layout detection:</strong> recognise stacked-label layouts before key/value extraction.</li>
              <li><strong>Model comparison:</strong> larger and vision-language models on the same held-out set, with cost per document.</li>
              <li><strong>Scale:</strong> a job queue, Postgres and object storage for documents.</li>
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
