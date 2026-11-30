import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Sparkles,
  ExternalLink,
  Code2,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { PROJECTS_DATA } from "@/content/projects/data";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { constructMetadata } from "@/lib/metadata";
import DataPilotDeepDive from "@/features/projects/DataPilotDeepDive";

interface ProjectDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return PROJECTS_DATA.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((p) => p.slug === slug);
  if (!project) return constructMetadata({ title: "Project Not Found" });

  return constructMetadata({
    title: `${project.title} | Enterprise Case Study`,
    description: project.summary,
  });
}

export default async function ProjectDetailsPage({ params }: ProjectDetailsPageProps) {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const isDataPilot = project.slug.includes("datapilot");

  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-[12px] font-semibold text-slate-500 hover:text-slate-900 transition dark:text-slate-400 dark:hover:text-white mb-6"
        >
          <ArrowLeft size={14} />
          <span>Back to All Projects</span>
        </Link>

        {/* Header section */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant={isDataPilot ? "coffee" : "teal"} size="md">
              {project.category}
            </Badge>
            <span className="text-[12px] text-slate-400 dark:text-slate-500">
              {project.timeline}
            </span>
            {isDataPilot && (
              <span className="inline-flex items-center gap-1 rounded-full bg-tan-100 px-2.5 py-0.5 text-[11px] font-bold text-tan-800 dark:bg-tan-950 dark:text-tan-200">
                <Sparkles size={11} /> Flagship Enterprise Platform
              </span>
            )}
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {project.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-[13px] text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <Briefcase size={14} className="text-slate-400" />
              Role: {project.role}
            </span>
            {project.client && (
              <>
                <span>·</span>
                <span>Client / Scope: {project.client}</span>
              </>
            )}
          </div>
        </div>

        {/* Quantified Metrics Highlight */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {project.metrics.map((m, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 text-center shadow-[0_2px_8px_rgba(25,35,70,0.02)] dark:border-slate-800 dark:bg-ebony-900"
              >
                <p className="text-xl font-bold tracking-tight text-coffee-bean-600 dark:text-coffee-bean-400 sm:text-2xl">
                  {m.value}
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* If this project has deep Enterprise Documentation (like DataPilot), render the deep-dive */}
        {project.enterpriseDoc ? (
          <DataPilotDeepDive doc={project.enterpriseDoc} />
        ) : (
          /* Standard case study layout for other projects */
          <div className="mt-10 space-y-8">
            <Card>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                Overview &amp; Executive Summary
              </h2>
              <p className="text-[14px] leading-7 text-slate-600 dark:text-slate-300">
                {project.description}
              </p>
            </Card>

            {/* Key Capabilities */}
            {project.features && project.features.length > 0 && (
              <Card>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                  Key Features &amp; Capabilities
                </h2>
                <div className="space-y-3">
                  {project.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-[13px] text-slate-700 dark:text-slate-300">
                      <CheckCircle2 size={16} className="shrink-0 text-muted-teal-600 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Architecture Details */}
            {project.architecture && project.architecture.length > 0 && (
              <Card>
                <div className="flex items-center gap-2 mb-4">
                  <Layers size={18} className="text-coffee-bean-600 dark:text-coffee-bean-400" />
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    Technical Architecture
                  </h2>
                </div>
                <div className="space-y-2.5">
                  {project.architecture.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-[13px] text-slate-700 dark:text-slate-300">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-coffee-bean-100 text-[10px] font-bold text-coffee-bean-800 dark:bg-coffee-bean-950 dark:text-coffee-bean-200 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Engineering Challenges Solved */}
            {project.challenges && project.challenges.length > 0 && (
              <Card>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                  Complex Challenges Solved
                </h2>
                <div className="space-y-3">
                  {project.challenges.map((ch, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-[13px] text-slate-700 dark:text-slate-300">
                      <AlertTriangle size={16} className="shrink-0 text-tan-600 mt-0.5" />
                      <span>{ch}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Tech Stack */}
            <Card>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Technologies &amp; Libraries
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-slate-200/90 bg-white-smoke-50 px-3 py-1.5 text-[12px] font-semibold text-slate-800 dark:border-slate-800 dark:bg-ebony-800 dark:text-white-smoke-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 flex items-center justify-between border-t border-slate-200/80 pt-6 dark:border-slate-800">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft size={14} /> Back to Projects
          </Link>
          <Button href="/contact" variant="primary" size="sm">
            Inquire About This Platform
          </Button>
        </div>
      </div>
    </div>
  );
}
