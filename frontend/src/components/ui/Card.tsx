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
        "rounded-2xl border border-ebony-200/80 bg-white p-6 shadow-[0_2px_12px_rgba(28,27,23,0.05)] transition dark:border-ebony-800 dark:bg-ebony-900 dark:shadow-none",
        hover &&
          "hover:-translate-y-0.5 hover:border-coffee-bean-200 hover:shadow-[0_8px_24px_rgba(94,24,8,0.08)] dark:hover:border-coffee-bean-500/30",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
