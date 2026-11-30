"use client";

import { RefreshCw, BookOpen, ExternalLink, Sparkles, AlertCircle } from "lucide-react";
import { useMediumBlog } from "@/hooks/useMediumBlog";
import { MediumArticleCard } from "./MediumArticleCard";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function MediumFeedList() {
  const {
    posts,
    loading,
    source,
    categories,
    selectedCategory,
    setSelectedCategory,
    refreshPosts,
  } = useMediumBlog();

  return (
    <div>
      {/* Feed Status and Controls Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_10px_rgba(25,35,70,0.02)] sm:p-5 dark:border-slate-800 dark:bg-ebony-900">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-coffee-bean-50 text-coffee-bean-700 dark:bg-coffee-bean-950/50 dark:text-coffee-bean-300">
            <BookOpen size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-bold text-slate-900 dark:text-white">
                Medium Live Feed Integration
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider",
                  source === "medium_live" || source === "backend"
                    ? "bg-muted-teal-50 text-muted-teal-700 dark:bg-muted-teal-950/60 dark:text-muted-teal-300"
                    : "bg-tan-50 text-tan-800 dark:bg-tan-950/60 dark:text-tan-200"
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    source === "medium_live" || source === "backend"
                      ? "bg-muted-teal-500 animate-pulse"
                      : "bg-tan-500"
                  )}
                />
                {source === "backend"
                  ? "FastAPI Synced"
                  : source === "medium_live"
                  ? "Direct Medium Synced"
                  : "Static Cache"}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              Dynamically pulling stories from{" "}
              <a
                href={siteConfig.links.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-coffee-bean-600 dark:hover:text-coffee-bean-400"
              >
                medium.com/@{siteConfig.author.replace(" ", "")}
              </a>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => refreshPosts()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            title="Fetch latest posts from Medium"
          >
            <RefreshCw
              size={13}
              className={cn("text-slate-500", loading && "animate-spin")}
            />
            <span>{loading ? "Checking Medium..." : "Sync Feed"}</span>
          </button>

          <a
            href={siteConfig.links.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-coffee-bean-600 px-3.5 py-2 text-[11px] font-semibold text-white shadow-sm transition hover:bg-coffee-bean-700 dark:bg-coffee-bean-400 dark:text-coffee-bean-950 dark:hover:bg-coffee-bean-300"
          >
            <span>Follow on Medium</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {/* Category Filter Pills */}
      {categories.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "rounded-xl px-3.5 py-1.5 text-[12px] font-medium capitalize transition duration-150",
                selectedCategory === cat
                  ? "bg-coffee-bean-600 text-white shadow-sm dark:bg-coffee-bean-400 dark:text-coffee-bean-950"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              )}
            >
              {cat === "all" ? "All Stories" : cat.replace("-", " ")}
            </button>
          ))}
        </div>
      )}

      {/* Articles Grid */}
      {loading && posts.length === 0 ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 p-12 text-center dark:border-slate-800">
          <RefreshCw size={24} className="animate-spin text-violet-600 mb-3" />
          <p className="text-[13px] font-medium text-slate-600 dark:text-slate-300">
            Fetching articles from Medium...
          </p>
        </div>
      ) : posts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 p-12 text-center dark:border-slate-800">
          <AlertCircle size={28} className="mx-auto text-slate-400 mb-2" />
          <p className="text-[14px] font-semibold text-slate-700 dark:text-slate-300">
            No articles found for category &ldquo;{selectedCategory}&rdquo;
          </p>
          <button
            onClick={() => setSelectedCategory("all")}
            className="mt-3 text-[12px] font-semibold text-violet-600 underline"
          >
            View all stories
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <MediumArticleCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
