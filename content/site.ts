// Edit these values before publishing.
export const site = {
  name: "Farris Nasarudin",
  role: "AI Engineer — Banking & Financial Services",
  githubUser: "Blackstall",
  linkedin: "", // optional: full LinkedIn profile URL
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
  },
];
