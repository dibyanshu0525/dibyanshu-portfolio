import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gradient";
  size?: "sm" | "md" | "lg";
  href?: string;
  isExternal?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      href,
      isExternal,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 select-none disabled:opacity-50 disabled:pointer-events-none rounded-xl";

    const variants = {
      primary:
        "bg-coffee-bean-600 text-white hover:bg-coffee-bean-700 shadow-sm dark:bg-coffee-bean-400 dark:text-coffee-bean-950 dark:hover:bg-coffee-bean-300",
      secondary:
        "bg-white border border-ebony-200 text-ebony-800 hover:bg-tan-50 dark:bg-ebony-800 dark:border-ebony-700 dark:text-white-smoke-200 dark:hover:bg-ebony-700",
      outline:
        "border border-ebony-200 text-ebony-700 hover:border-coffee-bean-300 hover:bg-coffee-bean-50/60 dark:border-ebony-700 dark:text-white-smoke-200 dark:hover:border-coffee-bean-500/40 dark:hover:bg-coffee-bean-950/30",
      ghost:
        "text-ebony-700 hover:bg-white-smoke-100 dark:text-white-smoke-300 dark:hover:bg-ebony-800 dark:hover:text-white-smoke-100",
      gradient:
        "bg-gradient-to-r from-coffee-bean-500 to-coffee-bean-700 text-white hover:from-coffee-bean-400 hover:to-coffee-bean-600 shadow-md shadow-coffee-bean-950/20 hover:shadow-coffee-bean-950/30 hover:-translate-y-0.5",
    };

    const sizes = {
      sm: "text-[11px] px-3 py-1.5 gap-1.5 h-8",
      md: "text-[13px] px-4 py-2 gap-2 h-10",
      lg: "text-[14px] px-5 py-2.5 gap-2.5 h-11",
    };

    const classes = cn(baseStyles, variants[variant], sizes[size], className);

    if (href) {
      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={classes}
          >
            {children}
          </a>
        );
      }
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
