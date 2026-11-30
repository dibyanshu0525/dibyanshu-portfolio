import Link from "next/link";
import {
  ArrowRight,
  FileDown,
  Sparkles,
  BarChart3,
  Database,
  BrainCircuit,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-coffee-bean-500/10 via-tan-500/10 to-transparent blur-3xl dark:from-coffee-bean-500/15 dark:via-tan-500/15" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Eyebrow badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-coffee-bean-100 bg-white-smoke-50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-coffee-bean-700 shadow-[0_2px_12px_rgba(94,24,8,0.06)] dark:border-coffee-bean-800/60 dark:bg-ebony-900/80 dark:text-coffee-bean-300">
            <span className="flex h-2 w-2 rounded-full bg-muted-teal-500 animate-pulse" />
            <span>Consultant @ Deloitte Pune · 5.2+ Years Experience</span>
          </div>

          {/* Main Title */}
          <h1 className="max-w-4xl text-3xl font-bold tracking-[-0.04em] text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
            Engineering Enterprise BI &amp;{" "}
            <span className="bg-gradient-to-r from-coffee-bean-600 via-tan-500 to-coffee-bean-700 bg-clip-text text-transparent">
              AI Solutions
            </span>{" "}
            That Scale.
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-2xl text-[14px] leading-7 text-slate-600 sm:text-[16px] dark:text-slate-400">
            Hi, I&apos;m <span className="font-semibold text-slate-800 dark:text-slate-200">Dibyanshu Sharma</span>.
            I lead and architect enterprise-grade Power BI, Databricks, and Generative AI platforms.
            From optimizing high-cardinality DAX models to building conversational analytics engines,
            I craft data systems that are visually impactful, technically robust, and lightning-fast.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              href="/projects"
              variant="gradient"
              size="lg"
              className="gap-2"
            >
              <span>Explore Projects</span>
              <ArrowRight size={16} />
            </Button>

            <Button
              href="/blog"
              variant="secondary"
              size="lg"
              className="gap-2"
            >
              <BookOpen size={16} className="text-coffee-bean-600 dark:text-coffee-bean-400" />
              <span>Read Medium Articles</span>
            </Button>

            <a
              href={siteConfig.resumePath}
              download="Dibyanshu_Sharma_Resume.pdf"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-[14px] font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-ebony-900 dark:text-white-smoke-200 dark:hover:bg-ebony-800"
            >
              <FileDown size={16} />
              <span>Resume PDF</span>
            </a>
          </div>

          {/* Quick stats cards */}
          <div className="mt-14 grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 text-center backdrop-blur shadow-[0_2px_10px_rgba(25,35,70,0.02)] dark:border-slate-800 dark:bg-ebony-900/60">
              <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                5.2+
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
                Years Experience
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 text-center backdrop-blur shadow-[0_2px_10px_rgba(25,35,70,0.02)] dark:border-slate-800 dark:bg-ebony-900/60">
              <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                50+
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
                Dashboards Transitioned
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 text-center backdrop-blur shadow-[0_2px_10px_rgba(25,35,70,0.02)] dark:border-slate-800 dark:bg-ebony-900/60">
              <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                30+
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
                Dashboards Built E2E
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 text-center backdrop-blur shadow-[0_2px_10px_rgba(25,35,70,0.02)] dark:border-slate-800 dark:bg-ebony-900/60">
              <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                4x
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
                Microsoft Certified
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
