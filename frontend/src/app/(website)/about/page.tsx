import { Metadata } from "next";
import {
  GraduationCap,
  Award,
  Briefcase,
  CheckCircle2,
  FileDown,
  Sparkles,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: `About ${siteConfig.name} | BI Engineer & Consultant`,
  description:
    "Learn about Dibyanshu Sharma's career journey at Deloitte, engineering education at Savitribai Phule Pune University, and Microsoft certifications.",
});

export default function AboutPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Background & Philosophy"
          title="About"
          highlight="Dibyanshu"
          description="BI Engineer with 5.2+ years leading and maintaining enterprise-grade BI solutions. Passionate about building solutions that are not only visually impactful but also technically robust, scalable, and easy to maintain."
        />

        {/* Bio Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main Story */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Engineering High-Impact Analytics
              </h3>
              <p className="text-[14px] leading-7 text-slate-600 dark:text-slate-400">
                Over the past 5.2+ years as a Consultant at Deloitte, I have specialized in
                architecting resilient business intelligence ecosystems for global FMCG,
                supply chain, and enterprise clients.
              </p>
              <p className="text-[14px] leading-7 text-slate-600 dark:text-slate-400">
                I believe that impactful BI is not just about crafting appealing visuals;
                it is about establishing a rock-solid semantic layer, optimizing DAX iterators
                and memory storage, and ensuring reliable data ingestion. My work bridges traditional
                lakehouse architectures with modern Generative AI—empowering business stakeholders
                to ask questions in natural language and receive audited, low-latency insights.
              </p>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-[13px] font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                  Core Principles
                </h4>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-[13px] text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-muted-teal-600" />
                    <span>Star Schema &amp; Cardinality Reduction</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-muted-teal-600" />
                    <span>Query Folding &amp; Direct Lake Mode</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-muted-teal-600" />
                    <span>Governance via Databricks Unity Catalog</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-muted-teal-600" />
                    <span>AI-Driven Query Orchestration</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Education */}
            <Card>
              <div className="flex items-center gap-2.5 mb-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coffee-bean-50 text-coffee-bean-700 dark:bg-coffee-bean-950/60 dark:text-coffee-bean-300">
                  <GraduationCap size={18} />
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Academic Background
                </h3>
              </div>

              <div className="space-y-6">
                {siteConfig.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="relative pl-6 border-l-2 border-coffee-bean-200 dark:border-coffee-bean-900/60 last:border-l-0"
                  >
                    <span className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-coffee-bean-500 dark:bg-coffee-bean-400" />
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h4 className="text-[14px] font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h4>
                      <span className="text-[11px] font-semibold text-tan-700 dark:text-tan-300 bg-tan-50 dark:bg-tan-950/60 px-2 py-0.5 rounded">
                        {edu.grade}
                      </span>
                    </div>
                    <p className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                      {edu.institution} · {edu.period}
                    </p>
                    <p className="mt-1.5 text-[13px] text-slate-600 dark:text-slate-400">
                      {edu.details}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar Info & Certifications */}
          <div className="space-y-6">
            <Card>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
                Quick Facts
              </h3>
              <div className="space-y-3 text-[13px]">
                <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">Location</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{siteConfig.location}</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">Current Role</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{siteConfig.currentRole}</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">Experience</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{siteConfig.experienceYears} Years</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">Dashboards Migrated</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{siteConfig.dashboardsCount}</span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-slate-500">Email</span>
                  <a href={siteConfig.links.email} className="font-semibold text-coffee-bean-600 hover:underline">
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <a
                  href={siteConfig.resumePath}
                  download="Dibyanshu_Sharma_Resume.pdf"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-coffee-bean-600 py-2.5 text-[12px] font-semibold text-white shadow-sm hover:bg-coffee-bean-700 dark:bg-coffee-bean-400 dark:text-coffee-bean-950 dark:hover:bg-coffee-bean-300"
                >
                  <FileDown size={15} /> Download Resume PDF
                </a>
              </div>
            </Card>

            <Card>
              <div className="flex items-center gap-2 mb-4">
                <Award size={18} className="text-coffee-bean-600 dark:text-coffee-bean-400" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Microsoft Credentials
                </h3>
              </div>

              <div className="space-y-3">
                {siteConfig.certifications.map((cert) => (
                  <div
                    key={cert.code}
                    className="rounded-xl border border-slate-100 bg-white-smoke-50/80 p-3 dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <span className="rounded bg-coral-100 px-1.5 py-0.5 text-[9px] font-bold text-coral-700 dark:bg-coral-950 dark:text-coral-300">
                      {cert.code}
                    </span>
                    <p className="mt-1 text-[12px] font-bold text-slate-800 dark:text-slate-200">
                      {cert.title}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {cert.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
