import { Metadata } from "next";
import {
  BarChart3,
  Database,
  Sparkles,
  Briefcase,
  Layers,
  Code2,
  Server,
  Cloud,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/content/experience/data";
import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Skills & Technical Stack | Dibyanshu Sharma",
  description:
    "Comprehensive breakdown of Dibyanshu Sharma's technical competencies in DAX, SQL, PySpark, Python, Power BI, Databricks, Next.js, and Generative AI.",
});

const ICON_MAP: Record<string, any> = {
  BarChart3,
  Database,
  Sparkles,
  Briefcase,
};

export default function SkillsPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Competency Framework"
          title="Skills &amp;"
          highlight="Technologies"
          description="In-depth overview of programming languages, data architectures, cloud warehouses, and AI integration capabilities."
        />

        {/* Skill domains grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.icon] || Sparkles;

            return (
              <Card key={category.title} className="p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-coffee-bean-50 text-coffee-bean-700 dark:bg-coffee-bean-950/60 dark:text-coffee-bean-300">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between rounded-xl border border-slate-100 bg-white-smoke-50 px-4 py-2.5 dark:border-slate-800/80 dark:bg-slate-900/60"
                    >
                      <div className="flex items-center gap-2">
                        {skill.highlight && (
                          <span className="h-1.5 w-1.5 rounded-full bg-coffee-bean-600 dark:bg-coffee-bean-400" />
                        )}
                        <span className="text-[13px] font-semibold text-slate-800 dark:text-slate-200">
                          {skill.name}
                        </span>
                      </div>
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          skill.level === "Expert"
                            ? "bg-tan-100 text-tan-800 dark:bg-tan-950 dark:text-tan-200"
                            : skill.level === "Advanced"
                            ? "bg-white-smoke-200/70 text-white-smoke-800 dark:bg-white-smoke-900 dark:text-white-smoke-200"
                            : "bg-ebony-100 text-ebony-700 dark:bg-ebony-800/50 dark:text-white-smoke-300"
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Cloud & Certifications summary */}
        <div className="mt-12 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-ebony-900">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
            Cloud &amp; Architecture Matrix
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 text-center">
            <div className="p-3">
              <p className="text-xl font-bold text-coffee-bean-600 dark:text-coffee-bean-400">Power BI</p>
              <p className="text-[11px] text-slate-500 mt-1">Direct Lake &amp; Import</p>
            </div>
            <div className="p-3">
              <p className="text-xl font-bold text-coffee-bean-600 dark:text-coffee-bean-400">Databricks</p>
              <p className="text-[11px] text-slate-500 mt-1">Unity Catalog &amp; Delta Lake</p>
            </div>
            <div className="p-3">
              <p className="text-xl font-bold text-coffee-bean-600 dark:text-coffee-bean-400">Microsoft Azure</p>
              <p className="text-[11px] text-slate-500 mt-1">ADF, Synapse, ADLS Gen2</p>
            </div>
            <div className="p-3">
              <p className="text-xl font-bold text-coffee-bean-600 dark:text-coffee-bean-400">FastAPI &amp; Next.js</p>
              <p className="text-[11px] text-slate-500 mt-1">REST APIs &amp; Modern UI</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
