"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink, Sparkles } from "lucide-react";
import { useMediumBlog } from "@/hooks/useMediumBlog";
import { MediumArticleCard } from "@/features/blog/MediumArticleCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export default function MediumBlogSection() {
  const { posts, loading } = useMediumBlog();

  const previewPosts = posts.slice(0, 3);

  return (
    <section className="py-16 md:py-20 bg-slate-50/60 dark:bg-[#0B0F19]/40 border-t border-slate-200/60 dark:border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <SectionHeader
            eyebrow="Dynamic Medium Feed"
            title="Insights &amp;"
            highlight="Publications"
            description="Technical perspectives on Modern BI architecture, Power BI vs Tableau comparisons, and high-performance data engineering."
            className="mb-0"
          />
          <div className="mt-4 md:mt-0 flex items-center gap-2">
            <Button href="/blog" variant="outline" size="sm" className="gap-1.5">
              <span>View Blog Page</span>
              <ArrowRight size={14} />
            </Button>
            <Button
              href={siteConfig.links.medium}
              isExternal
              variant="secondary"
              size="sm"
              className="gap-1.5"
            >
              <span>Medium.com</span>
              <ExternalLink size={12} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {previewPosts.map((post) => (
            <MediumArticleCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
