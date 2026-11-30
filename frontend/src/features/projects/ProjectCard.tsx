import Link from "next/link";
import {
  ArrowUpRight,
  Sparkles,
  BarChart2,
  Database,
  ExternalLink,
  Code2,
} from "lucide-react";
import { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  featuredOnly?: boolean;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isDataPilot = project.slug.includes("datapilot");

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_12px_rgba(25,35,70,0.02)] transition duration-200 hover:-translate-y-1 hover:border-coffee-bean-300 hover:shadow-[0_12px_30px_rgba(94,24,8,0.09)] dark:border-slate-800 dark:bg-ebony-900 dark:hover:border-coffee-bean-500/40">
      <div>
        {/* Top Badges */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <Badge variant={isDataPilot ? "coffee" : "teal"} size="sm">
            {project.category}
          </Badge>
          <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
            {project.timeline}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-coffee-bean-600 transition dark:text-white dark:group-hover:text-coffee-bean-400">
          <Link href={`/projects/${project.slug}`} className="focus:outline-none">
            {project.title}
          </Link>
        </h3>

        {/* Role & Client */}
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400 dark:text-slate-500">
          {project.role} {project.client && `· ${project.client}`}
        </p>

        {/* Summary */}
        <p className="mt-3 text-[13px] leading-6 text-slate-600 dark:text-slate-400 line-clamp-3">
          {project.summary}
        </p>

        {/* Key Metrics Chips */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl border border-slate-100 bg-white-smoke-50 p-2.5 dark:border-slate-800/80 dark:bg-slate-900/60">
            {project.metrics.slice(0, 2).map((m, idx) => (
              <div key={idx} className="px-1.5">
                <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500 truncate">
                  {m.label}
                </p>
                <p className="text-[12px] font-bold text-slate-800 dark:text-slate-200">
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Technologies Pills */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-200/60 bg-white px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="rounded-lg border border-transparent px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800/80">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 text-[12px] font-semibold text-coffee-bean-600 transition hover:text-coffee-bean-700 dark:text-coffee-bean-400 dark:hover:text-coffee-bean-300"
        >
          <span>View Deep Dive</span>
          <ArrowUpRight size={14} />
        </Link>

        {project.live_url && (
          <a
            href={project.live_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-slate-700 transition dark:text-slate-500 dark:hover:text-slate-300"
            title="External Resource"
          >
            <ExternalLink size={14} />
          </a>
        )}
      </div>
    </div>
  );
}
