import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "coffee" | "teal" | "tan" | "smoke" | "coral" | "emerald" | "amber" | "sky" | "outline";
  size?: "sm" | "md";
  dot?: boolean;
}

export function Badge({
  className,
  variant = "default",
  size = "md",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const base =
    "inline-flex items-center font-semibold uppercase tracking-[0.12em] rounded-full transition";

  const variants = {
    default:
      "bg-ebony-50 text-ebony-700 dark:bg-ebony-800 dark:text-white-smoke-200",
    coffee:
      "bg-coffee-bean-50 text-coffee-bean-700 border border-coffee-bean-200/60 dark:bg-coffee-bean-950/40 dark:text-coffee-bean-300 dark:border-coffee-bean-800/50",
    teal:
      "bg-muted-teal-50 text-muted-teal-700 border border-muted-teal-200/60 dark:bg-muted-teal-950/40 dark:text-muted-teal-300 dark:border-muted-teal-800/50",
    tan:
      "bg-tan-50 text-tan-800 border border-tan-200/70 dark:bg-tan-950/40 dark:text-tan-200 dark:border-tan-800/50",
    smoke:
      "bg-white-smoke-50 text-white-smoke-700 border border-white-smoke-200/70 dark:bg-white-smoke-950/40 dark:text-white-smoke-200 dark:border-white-smoke-800/50",
    coral:
      "bg-coffee-bean-50 text-coffee-bean-700 border border-coffee-bean-200/60 dark:bg-coffee-bean-950/40 dark:text-coffee-bean-300 dark:border-coffee-bean-800/50",
    emerald:
      "bg-muted-teal-50 text-muted-teal-700 border border-muted-teal-200/60 dark:bg-muted-teal-950/40 dark:text-muted-teal-300 dark:border-muted-teal-800/50",
    amber:
      "bg-tan-50 text-tan-800 border border-tan-200/70 dark:bg-tan-950/40 dark:text-tan-200 dark:border-tan-800/50",
    sky:
      "bg-white-smoke-50 text-white-smoke-700 border border-white-smoke-200/70 dark:bg-white-smoke-950/40 dark:text-white-smoke-200 dark:border-white-smoke-800/50",
    outline:
      "border border-ebony-200 text-ebony-700 bg-white dark:border-ebony-700 dark:bg-ebony-900 dark:text-white-smoke-200",
  };

  const sizes = {
    sm: "text-[9px] px-2 py-0.5 gap-1",
    md: "text-[10px] px-2.5 py-1 gap-1.5",
  };

  const dotColors = {
    default: "bg-ebony-500",
    coffee: "bg-coffee-bean-500",
    teal: "bg-muted-teal-500",
    tan: "bg-tan-500",
    smoke: "bg-white-smoke-500",
    coral: "bg-coffee-bean-500",
    emerald: "bg-muted-teal-500",
    amber: "bg-tan-500",
    sky: "bg-white-smoke-500",
    outline: "bg-ebony-400",
  };

  return (
    <span
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {dot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full shrink-0", dotColors[variant])}
        />
      )}
      {children}
    </span>
  );
}
