import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Tag } from "@/components/ui";
import { AgentBankCaseStudy } from "@/content/agentbank";
import { BankDocCaseStudy } from "@/content/bankdoc";
import { BankQueryCaseStudy } from "@/content/bankquery";
import { BankAssistCaseStudy } from "@/content/bankassist";
import { FraudSenseCaseStudy } from "@/content/fraudsense";
import { projects } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projects.find((x) => x.slug === params.slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();
  if (project.slug === "bankassist-ai") return <BankAssistCaseStudy project={project} />;
  if (project.slug === "fraudsense-ai") return <FraudSenseCaseStudy project={project} />;
  if (project.slug === "agentbank-ai") return <AgentBankCaseStudy project={project} />;
  if (project.slug === "bankdoc-ai") return <BankDocCaseStudy project={project} />;
  if (project.slug === "bankquery-ai") return <BankQueryCaseStudy project={project} />;

  return (
    <div className="mx-auto max-w-page px-4 py-16 sm:px-6">
      <Link href="/#projects" className="text-sm text-accent hover:underline">← All projects</Link>
      <p className="mt-6 font-mono text-xs text-muted">PROJECT {project.number} · {project.category}</p>
      <h1 className="mt-2 text-3xl font-semibold text-charcoal">{project.name}</h1>
      <p className="text-lg text-navy-700">{project.tagline}</p>
      <div className="mt-4"><Tag tone="warn">In development</Tag></div>
      <p className="mt-6 max-w-2xl">{project.description}</p>
      <p className="mt-4 max-w-2xl text-muted">
        This case study will be published once the application, its evaluation results and its screenshots are complete.
      </p>
    </div>
  );
}
