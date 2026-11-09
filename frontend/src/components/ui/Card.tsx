import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function Card({
  className,
  hover = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_12px_rgba(25,35,70,0.02)] transition dark:border-slate-800 dark:bg-[#111827] dark:shadow-none",
        hover &&
          "hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-[0_8px_24px_rgba(40,35,90,0.06)] dark:hover:border-violet-500/30",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
