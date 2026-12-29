// Edit these values before publishing.
export const site = {
  name: "Farris Nasarudin",
  role: "Financial crime analyst · AI engineering",
  githubUser: "Blackstall",
  linkedin: "https://www.linkedin.com/in/farrisnasarudin/",
  email: "farrisnasarudin02@gmail.com",
  location: "Kuala Lumpur, Malaysia",
};

// Set at build time for GitHub Pages project sites (served under /<repo>).
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE_PATH}${path}`;

export const githubProfile = `https://github.com/${site.githubUser}`;
export const repoUrl = (repo: string) => `${githubProfile}/${repo}`;

export type ProjectStatus = "completed" | "in-development";

export interface ProjectCard {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  tech: string[];
  status: ProjectStatus;
  screenshot?: string;
  demoUrl?: string; // set once deployed
  problem: string;
  approach: string;
  evaluated: string;
}

export const projects: ProjectCard[] = [
  {
    slug: "bankassist-ai",
    number: "01",
    name: "BankAssist AI",
    tagline: "Intelligent banking knowledge assistant",
    category: "Generative AI · LLM · RAG",
    description:
      "Answers corporate banking operations questions from policy and procedure documents, cites every source, and refuses questions the documents do not cover.",
    tech: ["Python", "FastAPI", "FastEmbed", "Hybrid search", "React", "TypeScript", "Docker"],
    status: "completed",
    screenshot: asset("/projects/bankassist-ai/02-answer-with-citations.png"),
    demoUrl: "https://bankassist-ai-1ohn.onrender.com",
    problem: "Staff lose time finding the exact threshold or approver in long procedure documents, and need to show where it came from.",
    approach: "Hybrid semantic + BM25 retrieval, a relevance gate that refuses rather than guesses, and a citation on every fact.",
    evaluated: "47-question golden set, including 12 questions the documents cannot answer.",
  },
  {
    slug: "fraudsense-ai",
    number: "02",
    name: "FraudSense AI",
    tagline: "Corporate transaction risk detection",
    category: "Machine Learning · MLOps",
    description:
      "Scores synthetic corporate payments for fraud risk, explains every score in plain language and routes risky payments to an audited human review queue.",
    tech: ["Python", "pandas", "XGBoost", "scikit-learn", "MLflow", "FastAPI", "Streamlit", "Prometheus", "Grafana", "Docker"],
    status: "completed",
    screenshot: asset("/projects/fraudsense-ai/02-analyse-transaction.png"),
    demoUrl: "https://fraudsense-ai-33lx.onrender.com",
    problem: "Fraud in corporate payments is rare and costly; analysts need to know which transfers deserve a closer look, and why.",
    approach: "Point-in-time features, XGBoost with TreeSHAP explanations, a threshold policy set on validation data, and a human review queue.",
    evaluated: "Time-based split: trained Jan–Apr, tuned on May, tested once on June (PR-AUC 0.965 on synthetic data).",
  },
  {
    slug: "agentbank-ai",
    number: "03",
    name: "AgentBank AI",
    tagline: "Agentic investigation assistant with human approval",
    category: "Agentic AI · Multi-agent orchestration",
    description:
      "Six cooperating agents gather evidence on a flagged case, score documented risk indicators, write a cited summary, check it, and stop for a person to approve.",
    tech: ["Python", "LangGraph", "LangChain", "Pydantic", "Ollama", "FastAPI", "SQLite", "React", "TypeScript", "Docker"],
    status: "completed",
    screenshot: asset("/projects/agentbank-ai/02-agent-run-llm-summary.png"),
    demoUrl: "https://agentbank-ai.onrender.com",
    problem: "Most investigation time goes into retrieval and write-up across several systems, not into the judgement itself.",
    approach: "A LangGraph orchestrator with read-only tools, a cited summary checked by a review agent, and a mandatory human approval step.",
    evaluated: "30 held-out cases with a different seed, run only after development.",
  },
  {
    slug: "bankdoc-ai",
    number: "04",
    name: "BankDoc AI",
    tagline: "Intelligent financial document processing",
    category: "Document AI · Data Engineering",
    description:
      "Extracts fields and tables from digital and scanned banking documents, checks that the numbers add up, and gives a reviewer an audited correction and approval screen.",
    tech: ["Python", "Docling", "RapidOCR", "pdfplumber", "Ollama", "Pydantic", "FastAPI", "Streamlit", "SQLite", "Docker"],
    status: "completed",
    screenshot: asset("/projects/bankdoc-ai/01-review-layout-c-corrected.png"),
    demoUrl: "https://bankdoc-ai.onrender.com",
    problem: "Credit and onboarding teams re-key figures from statements, invoices and registrations, scanned or digital.",
    approach: "Rules, OCR and Docling extraction, 19 consistency checks, an LLM fallback for unseen labels, and an audited review screen.",
    evaluated: "60 held-out documents, including an unseen layout, scans and injected errors.",
  },
  {
    slug: "bankquery-ai",
    number: "05",
    name: "BankQuery AI",
    tagline: "Natural-language banking analytics",
    category: "Generative AI · Natural language to SQL · BI",
    description:
      "Turns business questions into one validated, read-only SQL query over a synthetic banking database, charts the result, and enforces safety inside the database engine, not the prompt.",
    tech: ["Python", "LangChain", "Ollama", "sqlglot", "SQLAlchemy", "SQLite", "FastAPI", "React", "Recharts", "Docker"],
    status: "completed",
    screenshot: asset("/projects/bankquery-ai/01-llm-answer-bar.png"),
    demoUrl: "https://bankquery-ai.onrender.com",
    problem: "Business users wait on data teams for simple numbers; letting a model write SQL directly is unsafe.",
    approach: "One validated SELECT per question, a read-only connection locked down by a SQLite authorizer, and the SQL shown next to every chart.",
    evaluated: "60 questions frozen before development: 78% for the rule-based library, 54% for a local 3B model, all unsafe requests refused.",
  },
];

export interface OtherWork {
  year: string;
  name: string;
  summary: string;
  stack: string;
  href?: string;
  demo?: string;
  context?: string;
}

// Personal, client, team and workplace projects; workplace items carry no code link because the code belongs to the employer.
export const otherWork: OtherWork[] = [
  {
    year: "2026",
    name: "Tadpools",
    summary:
      "An open-source KYC onboarding verification concept. Ten agents review a company case over three rounds, a Skeptic and a Prosecutor challenge the findings, and a deterministic policy engine turns the result into Approve, Manual Review, Escalate or Reject, with every agent's reasoning kept for audit.",
    stack: "TypeScript · Next.js · PostgreSQL · Ollama · Docker",
    href: "https://github.com/Blackstall/Tadpools",
    demo: "https://blackstall.github.io/Tadpools/",
    context: "Open source · MIT",
  },
  {
    year: "2025",
    name: "Workflow automation",
    summary: "Power Automate workflows that removed manual steps from recurring data processes, documented with process maps and validation rules. About RM2,500 in measured efficiency impact.",
    stack: "Power Automate · Excel",
    context: "Abseiling Technologies",
  },
  {
    year: "2025",
    name: "MyClaim AI",
    summary: "A FastAPI backend for insurance claims, with ML approval and coverage prediction, anomaly detection for suspicious claims and a RAG chat for policy questions.",
    stack: "Python · FastAPI · scikit-learn · RAG",
    href: "https://github.com/Blackstall/claim-ai-malaysia-automator",
    context: "Team hackathon prototype",
  },
  {
    year: "2025",
    name: "ImplAi",
    summary: "A Streamlit interface for a TensorFlow model that predicts implant size from structured clinical inputs, with scaler and encoder handling and graceful model-loading errors.",
    stack: "Python · TensorFlow · Streamlit",
    href: "https://github.com/Blackstall/ImplAi",
  },
  {
    year: "2024–25",
    name: "Excel macro data tool",
    summary: "A VBA lookup tool with structured reporting logic across large datasets. It cut manual search time by about 60% and made results consistent between analysts.",
    stack: "Excel · VBA",
    href: "https://github.com/Blackstall/SortColumnVBA",
    context: "Related source",
  },
  {
    year: "2024–25",
    name: "Supplier Matrix Index",
    summary: "Vendor tracking and master-data structure, with Power BI dashboards on supplier performance and procurement trends for management reporting.",
    stack: "Power BI · data modelling",
    context: "Enovix Malaysia",
  },
  {
    year: "2025",
    name: "Ramzy SCM",
    summary: "A supply-chain management SaaS built in Laravel. It was my first full application and the start of moving from spreadsheets to software.",
    stack: "Laravel · MySQL",
    href: "https://github.com/Blackstall/ramzy-scm",
  },
  {
    year: "2024",
    name: "PersonalSwap",
    summary: "A token-swap dApp on the Polygon Amoy testnet, with a companion WordPress plugin using web3.js.",
    stack: "JavaScript · web3.js · Polygon testnet",
    href: "https://github.com/Blackstall/PersonalSwap",
  },
];

export const experience = [
  {
    period: "Aug 2025 — Present",
    role: "Senior Case Management Officer, Corporate Fraud",
    org: "Public Bank Berhad · Kuala Lumpur",
    points: [
      "Reviewed and investigated corporate transactions of RM440M+ in aggregate value, including individual transfers above RM100,000 and high cumulative transfer activity.",
      "Verified non-individual customers and beneficiaries for preliminary corporate due diligence, using internal records, supporting documents and public-source research.",
      "Assessed corporate entities for controlled whitelisting under maker-checker controls, with a complete audit trail for each branch-initiated request.",
      "Reviewed fraud-hunting and transaction-monitoring alerts, including suspected mule accounts, and compiled analysis for STR assessment.",
      "Built Excel and VBA workflows that improved reporting efficiency by about 30% and cut information-retrieval time by about 60%.",
    ],
  },
  {
    period: "Sep 2024 — Jan 2025",
    role: "IT Procurement Intern",
    org: "Enovix Malaysia Sdn Bhd · Penang",
    points: [
      "Built a Supplier Matrix Index for vendor tracking and structured master data.",
      "Built Power BI dashboards on vendor data, procurement trends and supplier performance.",
      "Cleaned, transformed and validated procurement datasets, which improved reporting accuracy.",
    ],
  },
];

export const education = [
  { period: "2025", title: "B.Sc. (Hons.) Information Systems — Business Computing", org: "Universiti Teknologi MARA, Shah Alam", note: "CGPA 3.56 · Best Student Award" },
  { period: "2023", title: "Diploma in Computer Science", org: "Universiti Teknologi MARA, Tapah", note: "CGPA 3.21" },
];

export const credentials: [string, string][] = [
  ["Google Data Analytics Certificate", "Google · Coursera"],
  ["AWS Cloud Foundations", "Amazon Web Services"],
  ["IBM AI Fundamentals", "IBM"],
  ["Oracle Database Operations", "Oracle Academy"],
  ["SAP S/4HANA Cloud Private Edition, Financial Accounting", "SAP Certified · 2026"],
  ["Takaful Basic Examination", "Parts A, B & C · Malaysian Takaful Association"],
  ["Intensive Excel", "HRD Corp · e-LATiH"],
];

export const expertise: [string, string[]][] = [
  ["AI engineering", ["Retrieval-augmented generation", "Agent orchestration with LangGraph", "Natural language to SQL", "Document AI and OCR", "Structured LLM output and guardrails", "Evaluation design: frozen test sets, ablations"]],
  ["Machine learning & data", ["XGBoost, scikit-learn, TreeSHAP", "Feature engineering without leakage", "SQL, SQLite, SQLAlchemy", "pandas, Power BI", "MLflow, drift monitoring"]],
  ["Software delivery", ["Python, FastAPI, Pydantic", "React, TypeScript", "Streamlit", "pytest, CI with GitHub Actions", "Docker, Render"]],
  ["Financial crime", ["Corporate transaction review", "Corporate due diligence and KYC", "Mule-account and alert review", "STR assessment support", "Maker-checker controls and audit trails"]],
];

export const languages = "Malay (native) · English (professional) · Mandarin (basic)";
