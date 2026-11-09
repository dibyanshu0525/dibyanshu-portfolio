import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PROJECTS_DATA } from "@/content/projects/data";
import { ProjectCard } from "@/features/projects/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";

export default function FeaturedProjectsSection() {
  const featured = PROJECTS_DATA.filter((p) => p.featured);

  return (
    <section className="py-16 md:py-20 border-t border-slate-200/60 dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <SectionHeader
            eyebrow="Proven Engineering & Architecture"
            title="Featured"
            highlight="Projects"
            description="Enterprise platforms bridging generative AI, natural-language analytics, and high-performance Power BI models."
            className="mb-0"
          />
          <div className="mt-4 md:mt-0">
            <Button href="/projects" variant="outline" size="sm" className="gap-1.5">
              <span>View All Projects</span>
              <ArrowRight size={14} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
