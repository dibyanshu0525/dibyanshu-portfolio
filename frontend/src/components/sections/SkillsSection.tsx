import {
  BarChart3,
  Database,
  Sparkles,
  Briefcase,
  CheckCircle2,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/content/experience/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";

const ICON_MAP: Record<string, any> = {
  BarChart3,
  Database,
  Sparkles,
  Briefcase,
};

export default function SkillsSection() {
  return (
    <section className="py-16 md:py-20 bg-white-smoke-50/70 dark:bg-ebony-950/50 border-t border-slate-200/60 dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Repertoire"
          title="Skills &amp;"
          highlight="Expertise"
          description="A specialized blend of enterprise Power BI engineering, Databricks lakehouse architecture, and full-stack generative AI."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.icon] || Sparkles;

            return (
              <Card key={category.title} hover className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-coffee-bean-50 text-coffee-bean-700 dark:bg-coffee-bean-950/60 dark:text-coffee-bean-300">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                      <p className="text-[12px] text-slate-500 dark:text-slate-400">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[12px] font-medium transition ${
                          skill.highlight
                            ? "border-coffee-bean-200 bg-coffee-bean-50/60 text-coffee-bean-800 font-semibold dark:border-coffee-bean-900/50 dark:bg-coffee-bean-950/40 dark:text-coffee-bean-300"
                            : "border-slate-200/80 bg-white text-slate-700 dark:border-slate-800 dark:bg-ebony-900 dark:text-white-smoke-200"
                        }`}
                      >
                        {skill.highlight && (
                          <span className="h-1.5 w-1.5 rounded-full bg-coffee-bean-500 dark:bg-coffee-bean-400" />
                        )}
                        <span>{skill.name}</span>
                        <span className="text-[10px] opacity-60">({skill.level})</span>
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
