import Image from "next/image";
import {
  ExternalLink,
  BookOpen,
  Clock,
  Calendar,
  Sparkles,
} from "lucide-react";
import { BlogPost } from "@/types";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

interface MediumArticleCardProps {
  post: BlogPost;
}

export function MediumArticleCard({ post }: MediumArticleCardProps) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_2px_12px_rgba(25,35,70,0.02)] transition duration-200 hover:-translate-y-1 hover:border-coffee-bean-300 hover:shadow-[0_12px_28px_rgba(94,24,8,0.08)] dark:border-slate-800 dark:bg-ebony-900 dark:hover:border-coffee-bean-500/40">
      <div>
        {/* Thumbnail Header */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          {post.thumbnail ? (
            <img
              src={post.thumbnail}
              alt={post.title}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-coffee-bean-600/10 via-tan-500/10 to-white-smoke-100 dark:to-ebony-800">
              <BookOpen size={36} className="text-violet-400 opacity-60" />
            </div>
          )}

          {/* Medium Tag overlay */}
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur">
              <span className="font-serif font-black">M</span> Medium
            </span>
          </div>

          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-[10px] font-medium text-slate-200 backdrop-blur">
              <Clock size={11} /> {post.reading_time_minutes} min read
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {/* Metadata row */}
          <div className="mb-3 flex items-center gap-3 text-[11px] text-slate-400 dark:text-slate-500">
            <span className="inline-flex items-center gap-1">
              <Calendar size={12} />
              {formatDate(post.pub_date)}
            </span>
            <span>·</span>
            <span>By {post.author}</span>
          </div>

          {/* Title */}
          <h3 className="text-base font-bold tracking-tight text-slate-900 group-hover:text-coffee-bean-600 transition dark:text-white dark:group-hover:text-coffee-bean-400">
            <a
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="focus:outline-none"
            >
              {post.title}
            </a>
          </h3>

          {/* Excerpt */}
          <p className="mt-2.5 text-[13px] leading-6 text-slate-600 line-clamp-3 dark:text-slate-400">
            {post.excerpt}
          </p>

          {/* Categories */}
          {post.categories && post.categories.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {post.categories.slice(0, 3).map((category) => (
                <span
                  key={category}
                  className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                >
                  #{category}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Link */}
      <div className="border-t border-slate-100 px-6 py-4 dark:border-slate-800/80">
        <a
          href={post.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-coffee-bean-600 transition hover:text-coffee-bean-700 dark:text-coffee-bean-400 dark:hover:text-coffee-bean-300"
        >
          <span>Read Full Article on Medium</span>
          <ExternalLink size={13} />
        </a>
      </div>
    </article>
  );
}
