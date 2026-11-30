"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Menu,
  X,
  FileDown,
  ArrowUpRight,
  Sparkles,
  BookOpen,
} from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-ebony-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-coffee-bean-600 to-tan-500 text-white shadow-md shadow-coffee-bean-950/20 transition group-hover:scale-105">
            <BarChart3 size={18} strokeWidth={2.4} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[14px] font-bold tracking-tight text-slate-900 dark:text-white">
                {siteConfig.name}
              </span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500">
              BI Engineer &amp; Consultant
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {siteConfig.navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            const isBlog = item.href === "/blog";

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-lg px-3 py-1.5 text-[12px] font-medium transition duration-150",
                  isActive
                    ? "bg-slate-100 font-semibold text-slate-900 dark:bg-slate-800 dark:text-white"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200"
                )}
              >
                {item.label}
                {isBlog && (
                  <span className="ml-1.5 inline-flex items-center rounded bg-coffee-bean-100 px-1 py-0.2 text-[9px] font-semibold text-coffee-bean-700 dark:bg-coffee-bean-950/60 dark:text-coffee-bean-300">
                    Medium
                  </span>
                )}
                {isActive && (
                  <span className="absolute inset-x-2 -bottom-[19px] h-[2px] bg-coral-500 dark:bg-coral-400" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <a
            href={siteConfig.resumePath}
            download="Dibyanshu_Sharma_Resume.pdf"
            className="hidden items-center gap-1.5 rounded-xl bg-coffee-bean-600 px-3.5 py-2 text-[12px] font-medium text-white shadow-sm transition hover:bg-coffee-bean-700 sm:inline-flex dark:bg-coffee-bean-400 dark:text-coffee-bean-950 dark:hover:bg-coffee-bean-300"
          >
            <FileDown size={14} />
            <span>Resume</span>
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 md:hidden dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="border-b border-slate-200/80 bg-white/98 px-4 py-4 md:hidden dark:border-slate-800 dark:bg-ebony-900/98 backdrop-blur">
          <div className="flex flex-col space-y-1">
            {siteConfig.navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-2.5 text-[13px] font-medium transition",
                    isActive
                      ? "bg-coral-50 font-semibold text-coffee-bean-700 dark:bg-coral-950/40 dark:text-coffee-bean-300"
                      : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                  )}
                >
                  <span>{item.label}</span>
                  {item.href === "/blog" && (
                    <span className="rounded bg-coffee-bean-100 px-1.5 py-0.5 text-[9px] font-semibold text-coffee-bean-700 dark:bg-coffee-bean-900 dark:text-coffee-bean-200">
                      Medium Dynamic
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
            <a
              href={siteConfig.resumePath}
              download="Dibyanshu_Sharma_Resume.pdf"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-coffee-bean-500 px-3 py-2.5 text-[12px] font-semibold text-white shadow-sm"
            >
              <FileDown size={15} /> Download Full Resume
            </a>
            <a
              href={siteConfig.links.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[12px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              <BookOpen size={15} /> Read on Medium <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
