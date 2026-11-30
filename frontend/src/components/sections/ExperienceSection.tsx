import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Award,
  Sparkles,
} from "lucide-react";
import { EXPERIENCES_DATA } from "@/content/experience/data";
import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";

export default function ExperienceSection() {
  return (
    <section className="py-16 md:py-20 border-t border-slate-200/60 dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Career & Enterprise Footprint"
          title="Work"
          highlight="History"
          description="Leading and executing mission-critical business intelligence solutions, cloud migrations, and executive analytics at Deloitte."
        />

        <div className="space-y-8">
          {EXPERIENCES_DATA.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_12px_rgba(25,35,70,0.02)] sm:p-8 dark:border-slate-800 dark:bg-ebony-900"
            >
              <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-5 sm:flex-row sm:items-center dark:border-slate-800/80">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-coffee-bean-50 text-coffee-bean-700 dark:bg-coffee-bean-950/60 dark:text-coffee-bean-300">
                      <Briefcase size={14} />
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {exp.role} · {exp.company}
                    </h3>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-[12px] text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={13} className="text-slate-400" />
                      {exp.location}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={13} className="text-slate-400" />
                      {exp.period}
                    </span>
                  </div>
                </div>

                {exp.current && (
                  <Badge variant="emerald" size="md" dot>
                    Present Role
                  </Badge>
                )}
              </div>

              {/* Summary */}
              <p className="mt-5 text-[13px] leading-6 text-slate-600 dark:text-slate-400">
                {exp.summary}
              </p>

              {/* Achievements Bullets */}
              <div className="mt-5 space-y-2.5">
                {exp.bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-[13px] text-slate-700 dark:text-slate-300">
                    <CheckCircle2 size={16} className="shrink-0 text-muted-teal-600 mt-0.5 dark:text-muted-teal-400" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              {/* Technologies row */}
              <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-slate-100 dark:border-slate-800/60">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200/60 bg-white-smoke-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-ebony-800 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Row */}
        <div className="mt-12">
          <div className="mb-4 flex items-center gap-2">
            <Award size={18} className="text-tan-600 dark:text-tan-300" />
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              Microsoft Official Certifications
            </h4>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.certifications.map((cert) => (
              <div
                key={cert.code}
                className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_8px_rgba(25,35,70,0.02)] dark:border-slate-800 dark:bg-ebony-900"
              >
                <span className="rounded bg-coffee-bean-50 px-2 py-0.5 text-[10px] font-bold text-coffee-bean-700 dark:bg-coffee-bean-950/60 dark:text-coffee-bean-300">
                  {cert.code}
                </span>
                <p className="mt-2 text-[12px] font-bold text-slate-800 dark:text-slate-200 line-clamp-2">
                  {cert.title}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Issuer: {cert.issuer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
