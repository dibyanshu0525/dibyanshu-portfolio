import { Metadata } from "next";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  FileDown,
  Sparkles,
  Layers,
  Award,
} from "lucide-react";
import { EXPERIENCES_DATA } from "@/content/experience/data";
import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Experience | Dibyanshu Sharma - Consultant at Deloitte",
  description:
    "Review Dibyanshu Sharma's 5.2+ years of enterprise BI experience at Deloitte: 50+ Power BI transitions, Databricks Unity Catalog migrations, and 30+ end-to-end dashboard builds.",
});

export default function ExperiencePage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Career Trajectory & Delivery"
          title="Professional"
          highlight="Experience"
          description="5.2+ years leading, architecting, and optimizing high-stakes enterprise business intelligence platforms at Deloitte."
        />

        {/* Experience Timeline */}
        <div className="space-y-8">
          {EXPERIENCES_DATA.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_12px_rgba(25,35,70,0.02)] sm:p-8 dark:border-slate-800 dark:bg-ebony-900"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-center dark:border-slate-800/80">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-coffee-bean-50 text-coffee-bean-700 dark:bg-coffee-bean-950/60 dark:text-coffee-bean-300">
                      <Briefcase size={16} />
                    </span>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      {exp.role}
                    </h2>
                  </div>
                  <p className="mt-1 text-[13px] font-semibold text-slate-700 dark:text-slate-300">
                    {exp.company} · {exp.location}
                  </p>
                  <p className="mt-0.5 text-[12px] text-slate-400">
                    {exp.period}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="teal" size="md" dot>
                    Active Role
                  </Badge>
                  <Badge variant="coffee" size="md">
                    5.2+ Years
                  </Badge>
                </div>
              </div>

              {/* Summary */}
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  Role Overview
                </h3>
                <p className="text-[14px] leading-7 text-slate-600 dark:text-slate-300">
                  {exp.summary}
                </p>
              </div>

              {/* Key Accomplishments */}
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                  Key Deliverables &amp; Enterprise Impact
                </h3>
                <div className="space-y-3">
                  {exp.bullets.map((bullet, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white-smoke-50 p-3 text-[13px] text-slate-700 dark:border-slate-800/60 dark:bg-slate-900/60 dark:text-slate-300"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-coffee-bean-600 mt-0.5 dark:text-coffee-bean-400"
                      />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Utilized */}
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/80">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                  Tech Stack &amp; Enterprise Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200/80 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications section */}
        <div className="mt-14">
          <SectionHeader
            eyebrow="Microsoft Validated Skills"
            title="Official"
            highlight="Certifications"
            description="Proven credentials in cloud data engineering, business intelligence, and Azure data architectures."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.certifications.map((cert) => (
              <Card key={cert.code} hover className="flex flex-col justify-between">
                <div>
                  <span className="rounded bg-tan-50 px-2 py-0.5 text-[10px] font-bold text-tan-800 dark:bg-tan-950/60 dark:text-tan-200">
                    {cert.code}
                  </span>
                  <h3 className="mt-3 text-[14px] font-bold text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Category: {cert.category}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-semibold text-slate-500">
                  Issuer: {cert.issuer}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
