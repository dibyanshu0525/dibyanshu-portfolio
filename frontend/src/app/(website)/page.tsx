import HeroSection from "@/components/sections/HeroSection";
import FeaturedProjectsSection from "@/components/sections/FeaturedProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import MediumBlogSection from "@/components/sections/MediumBlogSection";
import { Button } from "@/components/ui/Button";
import { Mail, ArrowRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <HeroSection />

      {/* Featured Projects */}
      <FeaturedProjectsSection />

      {/* Experience & Work History */}
      <ExperienceSection />

      {/* Skills Matrix */}
      <SkillsSection />

      {/* Dynamic Medium Blog Integration */}
      <MediumBlogSection />

      {/* Direct Contact Banner */}
      <section className="py-16 md:py-20 border-t border-slate-200/60 dark:border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white via-white to-violet-50/40 p-8 sm:p-12 text-center shadow-[0_4px_24px_rgba(25,35,70,0.03)] dark:border-slate-800 dark:bg-gradient-to-br dark:from-[#111827] dark:via-[#111827] dark:to-violet-950/20">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-violet-700 shadow-sm dark:border-violet-900/60 dark:bg-slate-900 dark:text-violet-300">
              <Sparkles size={12} />
              <span>Let&apos;s Build Together</span>
            </div>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Ready to Accelerate Your Enterprise Analytics?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-[14px] leading-6 text-slate-600 dark:text-slate-400">
              Whether you need to re-architect an underperforming Power BI dashboard,
              migrate to Databricks Unity Catalog, or build custom conversational AI tools,
              I am open to exciting opportunities and consulting discussions.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="/contact" variant="gradient" size="lg" className="gap-2">
                <Mail size={16} />
                <span>Get in Touch</span>
              </Button>

              <Button
                href={siteConfig.links.linkedin}
                isExternal
                variant="secondary"
                size="lg"
                className="gap-2"
              >
                <span>Connect on LinkedIn</span>
                <ArrowRight size={15} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
