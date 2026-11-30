import Link from "next/link";
import {
  BarChart3,
  Github,
  Linkedin,
  BookOpen,
  Mail,
  MapPin,
  Heart,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-ebony-950 transition-colors">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:gap-12">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-coffee-bean-600 to-tan-500 text-white shadow-md shadow-coffee-bean-950/20">
                <BarChart3 size={16} strokeWidth={2.4} />
              </div>
              <span className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
                {siteConfig.name}
              </span>
            </div>
            <p className="max-w-md text-[13px] leading-6 text-slate-500 dark:text-slate-400">
              BI Engineer with 5.2+ years of experience leading and maintaining
              enterprise-grade BI solutions. Passionate about building solutions
              that are visually impactful, technically robust, scalable, and easy to maintain.
            </p>
            <div className="flex items-center gap-4 text-[12px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-slate-400" />
                {siteConfig.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail size={13} className="text-slate-400" />
                {siteConfig.email}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
              Navigation
            </p>
            <ul className="mt-4 space-y-2 text-[13px]">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-600 hover:text-coffee-bean-600 transition dark:text-slate-400 dark:hover:text-coffee-bean-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Integrations */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
              Connect &amp; Publications
            </p>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-600 hover:text-coffee-bean-600 transition dark:text-slate-400 dark:hover:text-coffee-bean-400"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn Profile</span>
                  <ExternalLink size={12} className="opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-600 hover:text-coffee-bean-600 transition dark:text-slate-400 dark:hover:text-coffee-bean-400"
                >
                  <BookOpen size={15} />
                  <span>Medium Blog Posts</span>
                  <ExternalLink size={12} className="opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-600 hover:text-coffee-bean-600 transition dark:text-slate-400 dark:hover:text-coffee-bean-400"
                >
                  <Github size={15} />
                  <span>GitHub Repositories</span>
                  <ExternalLink size={12} className="opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-slate-600 hover:text-coffee-bean-600 transition dark:text-slate-400 dark:hover:text-coffee-bean-400"
                >
                  <Mail size={15} />
                  <span>Send Direct Email</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 text-[12px] text-slate-400 sm:flex-row dark:border-slate-800 dark:text-slate-500">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Powered by Next.js, React, TypeScript &amp; FastAPI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
