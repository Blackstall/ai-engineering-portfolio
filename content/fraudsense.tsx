import Link from "next/link";
import { ButtonLink, Figure, Flow, MetricBar, Section, Tag } from "@/components/ui";
import { asset, repoUrl, type ProjectCard } from "@/content/site";

const IMG = asset("/projects/fraudsense-ai");
const REPO = "fraudsense-ai";

const toc = [
  ["overview", "Overview"], ["problem", "Business problem"], ["solution", "Solution"], ["showcase", "Application"],
  ["features", "Features"], ["architecture", "Architecture"], ["ai", "AI engineering"], ["stack", "Stack"],
  ["evaluation", "Evaluation"], ["governance", "Security & governance"], ["impact", "Impact"],
  ["competencies", "Competencies"], ["future", "Future work"], ["links", "Links"],
];

const features: [string, string, string][] = [
  ["Transaction monitoring dashboard", "KPIs, daily volumes, alerts by level and channel, and the customers with most alerts, for the held-out month.", "Shows today's review workload and where it comes from."],
  ["Synthetic corporate dataset", "99k payments in MYR from 300 customers over 9 months, with 4 labelled fraud scenarios and deliberate legitimate look-alikes.", "Realistic 1% class imbalance with no customer data."],
  ["Model comparison", "Logistic regression, random forest and four XGBoost variants, selected by validation PR-AUC on a time-based split.", "The model is chosen on evidence, not habit."],
  ["Risk scoring and levels", "Probability → 0–100 score → Low / Medium / High via thresholds fixed on a validation month.", "Turns a model into an explicit operating policy."],
  ["Explainable predictions", "Exact TreeSHAP contributions from XGBoost, grouped and written as sentences about the payment's actual values.", "Analysts can act on a score and challenge it."],
  ["Individual and batch analysis", "Pick a held-out payment, enter a new one, or upload a CSV of up to 5,000 rows and download the results.", "Case investigation and bulk back-testing."],
  ["Model performance dashboard", "PR curve, confusion matrices at both thresholds, score distribution, per-scenario recall and a threshold what-if slider.", "Makes the precision vs workload trade-off visible."],
  ["Experiment tracking", "Every training run logged to MLflow; runs exported to the dashboard.", "Model selection can be reproduced and audited."],
  ["API inference", "FastAPI with Pydantic validation, OpenAPI docs and per-IP rate limiting.", "Payment systems integrate over HTTP."],
  ["Monitoring and logging", "JSON request logs, Prometheus metrics, a provisioned Grafana dashboard and PSI drift per feature.", "Service problems and data shift are visible early."],
  ["Human review workflow", "Queue of Medium/High alerts; decisions need a reviewer and a reason; append-only audit log.", "A person stays accountable for every outcome."],
];

const competencyRows: [string, string, string, string][] = [
  ["Python", "Generator, features, training, API, dashboard", "Python 3.12", "fraudsense/, api/, training/"],
  ["Machine learning", "Six candidates, time split, PR-AUC selection", "scikit-learn, XGBoost", "training/train.py"],
  ["Feature engineering", "21 point-in-time behavioural features", "pandas rolling windows", "fraudsense/features.py"],
  ["Data preprocessing", "Leakage-safe windows, missing-not-guessed history", "pandas, NumPy", "features.py, tests"],
  ["Model evaluation", "Operating points, per-scenario recall, calibration (Brier)", "scikit-learn metrics", "training/evaluate.py"],
  ["Explainable AI", "Exact TreeSHAP turned into plain-language reasons", "XGBoost pred_contribs", "fraudsense/model.py"],
  ["REST APIs", "13 endpoints, validation, rate limit, OpenAPI", "FastAPI, Pydantic", "api/main.py"],
  ["MLOps", "MLflow tracking, retrain-and-compare CI, versioned artifacts", "MLflow, GitHub Actions", "ci.yml, models/"],
  ["Monitoring", "Prometheus metrics, Grafana dashboard, PSI drift", "prometheus-client, Grafana", "monitoring/"],
  ["SQL", "Review queue joins, aggregates, append-only triggers", "SQLite", "api/store.py"],
  ["Testing", "23 tests incl. training/serving parity and audit immutability", "pytest", "tests/"],
  ["Deployment", "Non-root image, Compose stack, Render Blueprint", "Docker, Compose", "Dockerfile, render.yaml"],
];

export function FraudSenseCaseStudy({ project }: { project: ProjectCard }) {
  return (
    <>
      {/* A. Hero */}
      <section className="border-b border-line bg-navy-50">
        <div className="mx-auto grid max-w-page gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <Link href="/#projects" className="text-sm text-accent hover:underline">← All projects</Link>
            <p className="mt-5 font-mono text-xs uppercase tracking-widest text-accent">Project 02 · {project.category}</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-charcoal">FraudSense AI</h1>
            <p className="mt-1 text-lg font-medium text-navy-700">Corporate transaction risk detection</p>
            <p className="mt-4 text-[15px] leading-relaxed">
              A machine learning service that scores synthetic corporate payments for fraud risk, explains every score in
              plain language, and sends risky payments to a human review queue with a full audit trail.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">{project.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            <div className="mt-6 flex flex-wrap gap-2">
              <ButtonLink href={project.demoUrl} primary>{project.demoUrl ? "Launch demo" : "Demo: not deployed yet"}</ButtonLink>
              <ButtonLink href={repoUrl(REPO)}>View on GitHub</ButtonLink>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${IMG}/02-analyse-transaction.png`} alt="FraudSense AI explaining a high-risk payment" className="w-full rounded-lg border border-line shadow-sm" />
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
            <p><strong>What it does.</strong> Each payment gets a risk score from 0 to 100, a level (Low, Medium or High) and the factors behind it, such as “Beneficiary account is 9 days old” or “Amount is 6.0x the customer’s 90-day median”. Every Medium or High payment becomes an alert that a person reviews and closes with a recorded reason.</p>
            <p><strong>Intended users.</strong> Payment operations officers and fraud analysts who must decide, under time pressure, which of thousands of corporate transfers deserve a closer look.</p>
            <p><strong>Why I built it.</strong> Fraud models are often presented as a single accuracy number. I wanted to build the whole loop: data, features that cannot see the future, a model chosen on evidence, an operating policy, explanations a reviewer can use, and the monitoring that tells you when it stops working.</p>
          </Section>

          {/* C */}
          <Section id="problem" eyebrow="C" title="Business problem">
            <p>Fraud in corporate payments is rare (about 1 in 100 payments in this dataset) but costly. Publicly described patterns include business email compromise that redirects a supplier payment, account takeover that drains funds to newly opened accounts within hours, and money moved through young “mule” accounts.</p>
            <p>Reviewing every payment is impossible. Static rules are either too loose (missed fraud) or too tight (analysts drown in false alerts), and an unexplained score is hard to act on or defend. The useful role for AI is to <strong>rank the workload, explain each ranking, and leave the decision with a person</strong>.</p>
            <p className="text-sm text-muted">All customers, beneficiaries, banks and fraud patterns are synthetic. The thresholds come from this project’s data and are not any institution’s monitoring rules.</p>
          </Section>

          {/* D */}
          <Section id="solution" eyebrow="D" title="Proposed solution">
            <Flow steps={[
              { title: "Payment", detail: "API or CSV", tone: "data" },
              { title: "Behavioural features", detail: "customer history only", tone: "data" },
              { title: "XGBoost score", detail: "0–100", tone: "ai" },
              { title: "Policy thresholds", detail: "Low / Medium / High", tone: "guard" },
              { title: "Explanation", detail: "TreeSHAP reasons", tone: "ai" },
              { title: "Review & decide", detail: "analyst, audited", tone: "human" },
            ]} />
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Automated</h3>
                <ul><li>Building features from each customer’s history</li><li>Scoring and ranking every payment</li><li>Opening alerts for Medium and High scores</li><li>Explaining the score; logging, metrics and drift checks</li></ul>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Human judgement</h3>
                <ul><li>Deciding each alert: clear, escalate or confirm fraud</li><li>Recording the reason (mandatory)</li><li>Any action on a payment or customer — the system never blocks anything</li><li>Approving threshold and model changes</li></ul>
              </div>
            </div>
          </Section>

          {/* E */}
          <Section id="showcase" eyebrow="E" title="Application showcase">
            <div className="grid gap-6">
              <Figure src={`${IMG}/01-overview.png`} alt="Transaction monitoring overview" caption="Overview of the held-out month: 11,633 payments, 267 alerts (2.3%), daily alerts split into Medium and High, alert rate by channel and the customers with most alerts." />
              <Figure src={`${IMG}/05-model-performance.png`} alt="Model performance page" caption="Model performance: confusion matrices at both thresholds, a what-if slider showing alerts, fraud caught and false alerts for any threshold, the precision-recall curve, score distribution, per-scenario recall and the candidate comparison." />
              <div className="grid gap-6 md:grid-cols-2">
                <Figure src={`${IMG}/04-review-queue.png`} alt="Review queue" caption="Review queue: alerts ordered by status and score, the explanation for the selected alert, and a decision form that requires a reviewer and a reason." />
                <Figure src={`${IMG}/03-batch-analysis.png`} alt="Batch analysis" caption="Batch analysis of a 250-payment CSV: levels, score distribution and a results table with each payment’s top factor, downloadable as CSV." />
                <Figure src={`${IMG}/07-monitoring.png`} alt="Monitoring" caption="Monitoring after a deliberately shifted batch: PSI drift turns amber for time of day and amount; reviewer precision and the append-only audit log are below." />
                <Figure src={`${IMG}/06-experiments.png`} alt="Experiments" caption="MLflow runs exported to the dashboard: parameters, validation metrics and train time for each candidate." />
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
            <h3 className="mb-1 mt-2 font-semibold text-charcoal">Training pipeline</h3>
            <Flow steps={[
              { title: "Generate", detail: "seeded synthetic data" },
              { title: "Features", detail: "21, point-in-time" },
              { title: "Time split", detail: "Jan–Apr · May · June", tone: "guard" },
              { title: "6 candidates", detail: "logged to MLflow", tone: "ai" },
              { title: "Select + thresholds", detail: "validation month only", tone: "guard" },
              { title: "Artifacts", detail: "model, metrics, drift reference" },
            ]} />
            <h3 className="mb-1 mt-6 font-semibold text-charcoal">Serving</h3>
            <Flow steps={[
              { title: "Streamlit dashboard", detail: "7 pages" },
              { title: "FastAPI", detail: "validation, rate limit, logs", tone: "ai" },
              { title: "Scoring service", detail: "same feature code as training", tone: "ai" },
              { title: "SQLite", detail: "scores, alerts, audit" },
              { title: "Prometheus → Grafana", detail: "metrics and drift", tone: "guard" },
            ]} />
            <p className="mt-4">The API rebuilds a new payment’s features from the customer’s stored history using the <strong>same function</strong> that built the training data, and a test asserts both paths give identical values. One Docker image runs either as a single container (dashboard public, API internal) or, via Docker Compose, as separate API and dashboard services alongside Prometheus and Grafana.</p>
            <p className="text-sm text-muted">Mermaid diagrams for training, scoring and monitoring are in <code>docs/ARCHITECTURE.md</code>; the model card is in <code>docs/MODEL_CARD.md</code>.</p>
          </Section>

          {/* H */}
          <Section id="ai" eyebrow="H" title="AI engineering implementation">
            <h3 className="mb-1 font-semibold text-charcoal">Synthetic data with hard cases</h3>
            <p>Each simulated customer has its own industry, amount profile, payment rate, channel mix and set of beneficiaries, with three months of warm-up history. Four fraud scenarios are injected: payment diversion, account takeover bursts, new-account layering and “low-and-slow” fraud that looks ordinary. Legitimate look-alikes are added on purpose: new suppliers paid large first invoices, some with young accounts, and night-time payroll bursts. Early on I found that only fraud used round amounts, which would have made “round amount” a fake shortcut, so legitimate payments now include them too.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">Features that cannot see the future</h3>
            <p>Every behavioural feature uses only the same customer’s earlier payments (time windows that exclude the current row): amount vs the 90-day median, payment counts in the last hour, day, week and 90 days, new beneficiaries in the last 24 hours, channel familiarity, and beneficiary account age. With fewer than five earlier payments, history-based features are left missing rather than guessed. Drift monitoring showed that a cumulative “payment count” feature grows over time by construction, so I replaced it with a stable 90-day count.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">Model selection and thresholds</h3>
            <p>The split is by time: train January–April, validate May, test June. Models are selected on validation PR-AUC, because with 1% fraud a model that flags nothing is 99% accurate. Two thresholds turn scores into a policy. High is the highest-recall threshold with validation precision ≥ 0.90; Medium is the highest threshold with validation recall ≥ 0.95. My first targets (0.80 / 0.85) made the two levels almost identical, leaving no Medium band, so I changed them once, based on the validation month only.</p>
            <h3 className="mb-1 mt-5 font-semibold text-charcoal">Explanations</h3>
            <p>XGBoost computes exact TreeSHAP contributions natively, so the runtime image does not need the <code>shap</code> package. A test checks that the contributions plus the base value reproduce the model’s output. Channel indicators and hour/night features are grouped into one factor each, and every factor is written as a sentence about the payment’s real value.</p>
          </Section>

          {/* I */}
          <Section id="stack" eyebrow="I" title="Technology stack">
            <div className="overflow-x-auto">
              <table className="table-clean">
                <thead><tr><th>Layer</th><th>Technologies</th><th>Why</th></tr></thead>
                <tbody>
                  <tr><td>Data</td><td>pandas, NumPy</td><td>Time-window features with clear semantics</td></tr>
                  <tr><td>ML</td><td>XGBoost (serving), scikit-learn (baselines, metrics)</td><td>Strong on tabular data; exact explanations built in</td></tr>
                  <tr><td>Experiment tracking</td><td>MLflow</td><td>Comparable, reproducible runs</td></tr>
                  <tr><td>API</td><td>FastAPI, Pydantic, Uvicorn</td><td>Typed validation and OpenAPI docs</td></tr>
                  <tr><td>Frontend</td><td>Streamlit, Altair</td><td>Data-dense operations dashboard</td></tr>
                  <tr><td>Database</td><td>SQLite (WAL, triggers)</td><td>Review queue and append-only audit log</td></tr>
                  <tr><td>Monitoring</td><td>Prometheus client, Prometheus, Grafana</td><td>Standard metrics stack with a provisioned dashboard</td></tr>
                  <tr><td>DevOps</td><td>Docker, Docker Compose, GitHub Actions, Render Blueprint</td><td>Reproducible build, test and deployment</td></tr>
                </tbody>
              </table>
            </div>
          </Section>

          {/* J */}
          <Section id="evaluation" eyebrow="J" title="Evaluation and results">
            <p><strong>Method.</strong> Time-based split on synthetic data: train January–April 2026 (44,473 payments, 453 frauds), validate May (11,162 / 136), test June (11,633 / 187). The model and thresholds were fixed before the test month was scored.</p>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Selected model · test month</h3>
                <MetricBar label="PR-AUC" value={0.965} note="XGBoost depth 3; validation 0.944" />
                <MetricBar label="High: precision" value={0.939} note="179 alerts, 11 false" />
                <MetricBar label="High: recall" value={0.898} note="168 of 187 frauds" />
                <MetricBar label="Medium or High: recall" value={0.968} note="181 of 187 frauds" />
                <MetricBar label="Medium or High: precision" value={0.678} note="267 alerts = 2.3% of payments" />
              </div>
              <div className="rounded-lg border border-line p-4">
                <h3 className="mb-2 font-semibold text-charcoal">Recall by scenario (Medium or High)</h3>
                <MetricBar label="Account takeover" value={1.0} note="94 of 94" />
                <MetricBar label="New-account layering" value={1.0} note="39 of 39" />
                <MetricBar label="Payment diversion" value={0.976} note="40 of 41" />
                <MetricBar label="Low-and-slow" value={0.615} note="8 of 13 — the honest weak spot" />
              </div>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="table-clean">
                <thead><tr><th>Candidate</th><th>Validation PR-AUC</th><th>Test PR-AUC</th><th>Test Brier</th></tr></thead>
                <tbody>
                  <tr><td>Logistic regression</td><td>0.827</td><td>0.902</td><td>0.0159</td></tr>
                  <tr><td>Random forest</td><td>0.927</td><td>0.964</td><td>0.0025</td></tr>
                  <tr><td className="font-medium text-charcoal">XGBoost depth 3 (selected)</td><td>0.944</td><td>0.965</td><td>0.0023</td></tr>
                  <tr><td>XGBoost depth 5 / 7 / class-weighted</td><td>0.939 / 0.937 / 0.938</td><td>0.961 / 0.960 / 0.961</td><td>0.0024–0.0025</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4"><strong>Serving:</strong> single payment p50 48 ms / p95 50 ms over HTTP; 5,000-row batch 1.44 s (local CPU). <strong>Reproducibility:</strong> retraining on the same platform reproduces the dataset and metrics exactly; on Linux CI the generated data differs slightly (floating-point differences across platforms) and the retrained model stays within tolerance (test PR-AUC 0.966 vs 0.965). <strong>Tests:</strong> 23 pytest tests, including training/serving feature parity and audit-log immutability.</p>
            <p><strong>How to read these numbers.</strong> The fraud patterns are synthetic and cleaner than real fraud, so PR-AUC 0.965 is not a claim about real-world performance. What carries over is the method: time-based validation, thresholds set on validation data, per-scenario recall, and an explicit trade-off between alert volume and fraud caught.</p>
          </Section>

          {/* K */}
          <Section id="governance" eyebrow="K" title="Security and governance">
            <ul>
              <li><strong>Synthetic data only:</strong> no real customers, procedures or detection rules. Label columns in uploaded files are dropped before scoring, and a test proves they cannot change a score.</li>
              <li><strong>Human oversight:</strong> the system prioritises; people decide. Decisions require a named reviewer and a reason.</li>
              <li><strong>Explainability:</strong> every alert shows its factors; explanations are labelled as describing the model, not proving fraud.</li>
              <li><strong>Audit logging:</strong> scoring, decisions and resets go to an append-only table enforced by database triggers, verified by tests.</li>
              <li><strong>Input validation:</strong> typed schemas, amount bounds, channel enum, CSV size/row/column/uniqueness checks.</li>
              <li><strong>Operational controls:</strong> per-IP rate limit, security headers, request IDs, non-root container, API not exposed in the single-container image.</li>
              <li><strong>Model risk:</strong> model card with intended use and limitations; drift monitoring; a CI quality gate fails if committed metrics regress.</li>
            </ul>
            <p className="mt-3"><strong>Needed for real deployment:</strong> SSO with role-based access for reviewers, encryption at rest, a managed database with backups, fairness checks across customer segments, delayed and incomplete label handling, an approval workflow for threshold changes, and independent model validation.</p>
          </Section>

          {/* L */}
          <Section id="impact" eyebrow="L" title="Potential business impact">
            <p>These are expected benefits of the approach, not measured outcomes:</p>
            <ul>
              <li><strong>Focused review effort:</strong> on the synthetic test month, 2.3% of payments were routed to review and that set contained 97% of fraud.</li>
              <li><strong>Faster, defensible decisions:</strong> reviewers see why a payment was flagged instead of a bare score.</li>
              <li><strong>Tunable workload:</strong> the threshold what-if shows exactly how many alerts and missed frauds each setting implies.</li>
              <li><strong>Earlier warning:</strong> drift and alert-volume monitoring flag when behaviour changes and the model may need retraining.</li>
              <li><strong>Better labels:</strong> recorded reviewer decisions become training data for the next model.</li>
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
              <li><strong>Feedback loop:</strong> retrain on reviewer decisions with champion/challenger comparison and staged promotion.</li>
              <li><strong>Cost-aware thresholds:</strong> optimise expected fraud loss against review cost per alert.</li>
              <li><strong>Graph features:</strong> beneficiaries shared across customers to surface mule networks.</li>
              <li><strong>Streaming:</strong> Kafka and Redis for real-time feature aggregates instead of in-memory history.</li>
              <li><strong>Fairness and calibration:</strong> false-alert rates by industry and account age; calibration drift alerts.</li>
              <li><strong>Operations:</strong> Alertmanager rules for drift and error rate; SSO for reviewers.</li>
            </ul>
          </Section>

          {/* O */}
          <Section id="links" eyebrow="O" title="Project links">
            <ul>
              <li>Live demonstration: {project.demoUrl ? <a className="text-accent hover:underline" href={project.demoUrl}>{project.demoUrl}</a> : <span className="text-muted">not deployed yet</span>}</li>
              <li>GitHub repository: <a className="text-accent hover:underline" href={repoUrl(REPO)}>{repoUrl(REPO)}</a></li>
              <li>Technical documentation: <a className="text-accent hover:underline" href={`${repoUrl(REPO)}/blob/main/docs/ARCHITECTURE.md`}>docs/ARCHITECTURE.md</a> · <a className="text-accent hover:underline" href={`${repoUrl(REPO)}/blob/main/docs/MODEL_CARD.md`}>docs/MODEL_CARD.md</a></li>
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
