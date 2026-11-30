import React from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "mb-10 sm:mb-14",
        isCenter ? "text-center mx-auto max-w-2xl" : "max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3.5 inline-flex items-center gap-2 rounded-full border border-coffee-bean-100 bg-white-smoke-50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-coffee-bean-700 shadow-[0_2px_10px_rgba(94,24,8,0.05)] dark:border-coffee-bean-900/60 dark:bg-ebony-900 dark:text-coffee-bean-300",
            isCenter && "justify-center"
          )}
        >
          <Sparkles size={11} className="text-coffee-bean-600 dark:text-coffee-bean-400" />
          {eyebrow}
        </div>
      )}
      <h2 className="text-2xl font-bold tracking-[-0.035em] text-slate-900 sm:text-3xl md:text-4xl dark:text-white">
        {title}{" "}
        {highlight && (
          <span className="bg-gradient-to-r from-coffee-bean-600 to-tan-500 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-3.5 text-[13px] leading-6 text-slate-500 sm:text-[14px] dark:text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}
