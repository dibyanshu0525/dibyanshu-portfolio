"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Cpu,
  Database,
  DollarSign,
  ExternalLink,
  Eye,
  FileSpreadsheet,
  FileText,
  Globe,
  Layers,
  Lock,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Tag,
  Terminal,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { EnterpriseDocumentation } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface DataPilotDeepDiveProps {
  doc: EnterpriseDocumentation;
}

type TabKey =
  | "overview"
  | "problem-personas"
  | "architecture"
  | "security"
  | "functional"
  | "roi"
  | "trace-inspector"
  | "lifecycle";

export default function DataPilotDeepDive({ doc }: DataPilotDeepDiveProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [copiedSql, setCopiedSql] = useState(false);

  const handleCopySql = () => {
    if (doc.traceWalkthrough?.generatedSql) {
      navigator.clipboard.writeText(doc.traceWalkthrough.generatedSql);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    }
  };

  const tabs: { key: TabKey; label: string; icon: typeof Sparkles }[] = [
    { key: "overview", label: "Executive Summary", icon: Sparkles },
    { key: "problem-personas", label: "Personas & Problems", icon: Users },
    { key: "architecture", label: "Architecture & NFRs", icon: Layers },
    { key: "security", label: "Security & Compliance", icon: ShieldCheck },
    { key: "functional", label: "Core Capabilities", icon: Cpu },
    { key: "roi", label: "ROI & TCO Value", icon: DollarSign },
    { key: "trace-inspector", label: "Live Trace Inspector", icon: Terminal },
    { key: "lifecycle", label: "Operations & SLAs", icon: Clock },
  ];

  return (
    <div className="mt-8 space-y-8">
      {/* Interactive Tab Navigation Bar */}
      <div className="sticky top-16 z-30 -mx-4 overflow-x-auto border-b border-slate-200/90 bg-white/95 px-4 py-2.5 backdrop-blur-md dark:border-slate-800 dark:bg-ebony-950/95 sm:mx-0 sm:rounded-2xl sm:border sm:px-3">
        <nav className="flex space-x-1.5 min-w-max" aria-label="Documentation sections">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-[12px] font-semibold transition-all ${
                  isActive
                    ? "bg-violet-600 text-white shadow-md shadow-violet-500/25"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <Icon size={14} className={isActive ? "text-white" : "text-slate-400"} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* TAB 1: EXECUTIVE SUMMARY */}
      {activeTab === "overview" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="rounded-3xl border border-violet-200/70 bg-gradient-to-br from-coffee-bean-500/10 via-tan-500/5 to-transparent p-6 sm:p-8 dark:border-violet-900/50">
            <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1 text-[11px] font-bold text-violet-700 dark:bg-violet-950/80 dark:text-violet-300">
              <Sparkles size={12} /> Product Vision & Strategic Charter
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Conversational Analytics Without The SQL Bottleneck
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-slate-700 dark:text-slate-300">
              {doc.executiveSummary.vision}
            </p>
            <div className="mt-4 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400 border-l-2 border-violet-500 pl-4">
              {doc.executiveSummary.marketContext}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {doc.executiveSummary.keyPillars.map((pillar, idx) => {
              const [title, desc] = pillar.split(": ");
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(25,35,70,0.02)] dark:border-slate-800 dark:bg-ebony-900"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-100 text-[12px] font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                      0{idx + 1}
                    </div>
                    <h3 className="text-[14px] font-bold text-slate-900 dark:text-white">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {desc || title}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Quick Architecture Callout */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800 dark:bg-ebony-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers size={18} className="text-violet-600 dark:text-violet-400" />
              Core Technical Value Proposition
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
              Unlike generic LLM wrappers that blindly generate arbitrary SQL strings, DataPilot acts as a{" "}
              <strong className="text-slate-900 dark:text-white">bounded, closed-loop analytical investigator</strong>. It translates business questions into structured JSON plans, deterministically validates projections and filters against verified catalog schemas, and pushes parameterized queries directly down to Databricks SQL Warehouses.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Deterministic Query Engine", "Closed-Loop Multi-Task DAG", "Bring-Your-Own-Cloud (BYOC)", "Zero Raw SQL Hallucinations", "MAT & YTD Time Intelligence"].map((badge) => (
                <span
                  key={badge}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  ✓ {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PROBLEM STATEMENT & PERSONAS */}
      {activeTab === "problem-personas" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Problem Statement Card */}
          <div className="rounded-3xl border border-amber-200/80 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent p-6 sm:p-8 dark:border-amber-900/40">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              <AlertTriangle size={12} /> The Enterprise Challenge
            </div>
            <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              Why Traditional Business Intelligence Fails Modern Decision-Makers
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-700 dark:text-slate-300">
              {doc.problemStatement.challenge}
            </p>

            <div className="mt-6 space-y-3">
              {doc.problemStatement.operationalBottlenecks.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-amber-200/50 bg-white/70 p-3.5 text-[13px] leading-relaxed text-slate-700 dark:border-amber-900/30 dark:bg-slate-900/60 dark:text-slate-300"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-200 text-[10px] font-bold text-amber-900 dark:bg-amber-900/80 dark:text-amber-200 mt-0.5">
                    !
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-rose-200/60 bg-rose-50/50 p-4 text-[13px] text-rose-900 dark:border-rose-900/40 dark:bg-rose-950/20 dark:text-rose-200">
              <strong className="font-bold">Quantified Cost of Inaction: </strong>
              {doc.problemStatement.costOfInaction}
            </div>
          </div>

          {/* Persona Alignment Matrix */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Users size={18} className="text-violet-600 dark:text-violet-400" />
              Target Audience: Buyer Personas vs Daily Users
            </h3>
            <p className="text-[13px] text-slate-600 dark:text-slate-400">
              DataPilot was intentionally architected to resolve distinct strategic priorities for enterprise executive buyers while dramatically simplifying daily workflows for operational users.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              {doc.targetAudience.map((persona, idx) => {
                const isBuyer = persona.roleType === "Buyer Persona";
                return (
                  <div
                    key={idx}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(25,35,70,0.02)] dark:border-slate-800 dark:bg-ebony-900"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-[14px] font-bold text-slate-900 dark:text-white">
                          {persona.title}
                        </h4>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                            isBuyer
                              ? "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
                              : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                          }`}
                        >
                          {persona.roleType}
                        </span>
                      </div>

                      <div className="mt-3.5 space-y-2 text-[12px] leading-relaxed">
                        <div className="text-rose-700 dark:text-rose-300">
                          <strong className="font-semibold text-rose-800 dark:text-rose-200">
                            Operational Pain Point:{" "}
                          </strong>
                          {persona.painPoint}
                        </div>
                        <div className="text-slate-700 dark:text-slate-300">
                          <strong className="font-semibold text-slate-900 dark:text-white">
                            DataPilot Solution:{" "}
                          </strong>
                          {persona.solution}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/80 p-2.5 text-[11px] font-semibold text-violet-700 dark:border-slate-800 dark:bg-slate-900 dark:text-violet-300">
                      ⭐ Target KPI: {persona.keyMetric}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TECHNICAL ARCHITECTURE & NFRS */}
      {activeTab === "architecture" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-ebony-900">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl flex items-center gap-2">
              <Layers size={22} className="text-violet-600 dark:text-violet-400" />
              End-to-End Enterprise System Architecture
            </h2>
            <p className="mt-2 text-[13px] text-slate-600 dark:text-slate-300">
              DataPilot adopts a defense-in-depth, 6-tier architecture that guarantees mathematical accuracy, strict AST safety, and zero data leakage to public model providers.
            </p>

            {/* Architecture Flow Diagram */}
            <div className="mt-6 rounded-2xl border border-slate-200/90 bg-ebony-950 p-5 text-slate-200 dark:border-slate-800">
              <div className="text-[11px] font-mono uppercase tracking-wider text-violet-400 mb-3">
                System Interaction Pipeline
              </div>
              <div className="grid gap-2 text-xs font-mono sm:grid-cols-3">
                <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3">
                  <span className="text-violet-400 font-bold">1. User Question</span>
                  <p className="text-[11px] text-slate-400 mt-1">Natural language via Next.js chat or Question Coach</p>
                </div>
                <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3">
                  <span className="text-violet-400 font-bold">2. Auth & Proxy</span>
                  <p className="text-[11px] text-slate-400 mt-1">Supabase JWT verification + X-Backend-Api-Key secret</p>
                </div>
                <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3">
                  <span className="text-violet-400 font-bold">3. Closed-Loop Agent</span>
                  <p className="text-[11px] text-slate-400 mt-1">Formulates 8-task Investigation DAG with Gemini 1.5/2.0</p>
                </div>
                <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3">
                  <span className="text-emerald-400 font-bold">4. Deterministic Guard</span>
                  <p className="text-[11px] text-slate-400 mt-1">AST schema validation, single-table joins, parameterized SQL</p>
                </div>
                <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3">
                  <span className="text-emerald-400 font-bold">5. Databricks SQL</span>
                  <p className="text-[11px] text-slate-400 mt-1">Direct execution against Unity Catalog (max 1000 rows)</p>
                </div>
                <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3">
                  <span className="text-emerald-400 font-bold">6. Visual Explorer</span>
                  <p className="text-[11px] text-slate-400 mt-1">Auto-selects best chart from 50+ types + Smart Narrative</p>
                </div>
              </div>
            </div>

            {/* Itemized Architectural Layers */}
            <div className="mt-6 space-y-3">
              {doc.architectureNFRs.layers.map((layer, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 dark:border-slate-800/80 dark:bg-slate-900/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-600 text-[11px] font-bold text-white">
                        {idx + 1}
                      </span>
                      <h4 className="text-[13px] font-bold text-slate-900 dark:text-white">
                        {layer.name} <span className="font-normal text-slate-500">({layer.component})</span>
                      </h4>
                    </div>
                    <span className="rounded-md bg-violet-100 px-2 py-0.5 text-[10px] font-mono font-semibold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                      {layer.tech}
                    </span>
                  </div>
                  <p className="mt-2 text-[12px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {layer.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Scalability & Reliability Benchmarks */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-ebony-900">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Zap size={18} className="text-amber-500" />
                Scalability & Performance Targets
              </h3>
              <ul className="mt-4 space-y-2 text-[12px] text-slate-600 dark:text-slate-300">
                {doc.architectureNFRs.scalability.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-ebony-900">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Activity size={18} className="text-emerald-500" />
                Reliability & SLA Guarantees
              </h3>
              <ul className="mt-4 space-y-2 text-[12px] text-slate-600 dark:text-slate-300">
                {doc.architectureNFRs.reliability.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Deployment Options */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800 dark:bg-ebony-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Server size={18} className="text-violet-600 dark:text-violet-400" />
              Enterprise Deployment Topologies
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {doc.architectureNFRs.deploymentOptions.map((dep, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <h4 className="text-[13px] font-bold text-slate-900 dark:text-white">
                    {dep.model}
                  </h4>
                  <p className="mt-1 text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                    Best For: {dep.suitableFor}
                  </p>
                  <p className="mt-2 text-[12px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {dep.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SECURITY, PRIVACY & COMPLIANCE */}
      {activeTab === "security" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent p-6 sm:p-8 dark:border-emerald-900/40">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              <ShieldCheck size={12} /> Zero-Trust Security Foundation
            </div>
            <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              Enterprise Governance, Zero-Trust Storage & Compliance Readiness
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-slate-700 dark:text-slate-300">
              DataPilot was engineered from the ground up for heavily regulated environments (financial services, healthcare, defense, global retail). Transactional records never leave the customer's cloud boundary; credentials are encrypted with Fernet symmetric keys; and all analytical decisions are immutably logged.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Authentication & Identity */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-ebony-900">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Lock size={18} className="text-violet-600 dark:text-violet-400" />
                Authentication & Token Verification
              </h3>
              <ul className="mt-4 space-y-2.5 text-[12px] text-slate-600 dark:text-slate-300">
                {doc.securityCompliance.authentication.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Granular Access Control (RBAC & ABAC) */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-ebony-900">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Users size={18} className="text-emerald-500" />
                Granular RBAC & ABAC Scopes
              </h3>
              <ul className="mt-4 space-y-2.5 text-[12px] text-slate-600 dark:text-slate-300">
                {doc.securityCompliance.accessControl.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Data Protection & BYOC Security */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-ebony-900">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Database size={18} className="text-muted-teal-500" />
                Data Protection & Credential Isolation
              </h3>
              <ul className="mt-4 space-y-2.5 text-[12px] text-slate-600 dark:text-slate-300">
                {doc.securityCompliance.dataProtection.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Compliance Standards & Certifications */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-ebony-900">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Globe size={18} className="text-indigo-500" />
                Compliance Standards & Auditability
              </h3>
              <ul className="mt-4 space-y-2.5 text-[12px] text-slate-600 dark:text-slate-300">
                {doc.securityCompliance.complianceStandards.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Audit Log Schema Highlight */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-ebony-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText size={18} className="text-violet-600 dark:text-violet-400" />
              Immutable Audit Events Schema (001_security_foundation.sql)
            </h3>
            <p className="mt-1 text-[13px] text-slate-600 dark:text-slate-400">
              Captures all administrative and user actions with actor UUIDs, target workspaces, and client IPs:
            </p>
            <div className="mt-3 rounded-xl border border-slate-800 bg-ebony-950 p-4 text-[12px] font-mono text-emerald-400">
              CREATE TABLE public.audit_events (<br />
              &nbsp;&nbsp;id bigint generated always as identity primary key,<br />
              &nbsp;&nbsp;workspace_id uuid references public.workspaces(id),<br />
              &nbsp;&nbsp;actor_user_id uuid references auth.users(id),<br />
              &nbsp;&nbsp;action text not null,<br />
              &nbsp;&nbsp;entity_type text not null,<br />
              &nbsp;&nbsp;created_at timestamptz not null default now()<br />
              );
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: FUNCTIONAL REQUIREMENTS & VISUAL EXPLORER */}
      {activeTab === "functional" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-ebony-900">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl flex items-center gap-2">
              <Cpu size={22} className="text-violet-600 dark:text-violet-400" />
              Itemized Functional Capabilities & Workflows
            </h2>
            <p className="mt-2 text-[13px] text-slate-600 dark:text-slate-300">
              Every feature in DataPilot is explicitly mapped to enterprise business workflows, ensuring measurable operational outcomes.
            </p>

            <div className="mt-6 space-y-4">
              {doc.functionalRequirements.coreCapabilities.map((cap, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4.5 dark:border-slate-800/80 dark:bg-slate-900/40"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-600 text-[11px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <h3 className="text-[14px] font-bold text-slate-900 dark:text-white">
                      {cap.name}
                    </h3>
                  </div>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2 text-[12px]">
                    <div className="rounded-xl border border-slate-200/60 bg-white p-3 dark:border-slate-800 dark:bg-slate-950/60">
                      <span className="font-semibold text-slate-900 dark:text-white">Enterprise Workflow: </span>
                      <span className="text-slate-600 dark:text-slate-300">{cap.workflow}</span>
                    </div>
                    <div className="rounded-xl border border-emerald-200/60 bg-emerald-50/40 p-3 dark:border-emerald-900/30 dark:bg-emerald-950/20">
                      <span className="font-semibold text-emerald-900 dark:text-emerald-200">Measurable Outcome: </span>
                      <span className="text-emerald-800 dark:text-emerald-300">{cap.outcome}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Explorer Engine Showcase */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800 dark:bg-ebony-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart3 size={18} className="text-violet-600 dark:text-violet-400" />
              Dynamic Visual Explorer Engine (50+ Visual Typologies)
            </h3>
            <p className="mt-1 text-[13px] text-slate-600 dark:text-slate-400">
              DataPilot dynamically maps the dimensional shape of returned query records to optimal business visual formats:
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {doc.functionalRequirements.visualizationEngine.map((vis, idx) => {
                const [group, items] = vis.split(": ");
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-[12px] dark:border-slate-800 dark:bg-slate-900/50"
                  >
                    <span className="font-bold text-violet-700 dark:text-violet-300">{group}</span>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{items}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Admin Controls & Reporting */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-ebony-900">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck size={18} className="text-violet-600 dark:text-violet-400" />
                Centralized Admin Controls
              </h3>
              <ul className="mt-3 space-y-2 text-[12px] text-slate-600 dark:text-slate-300">
                {doc.functionalRequirements.adminControls.map((ctrl, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{ctrl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-ebony-900">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileSpreadsheet size={18} className="text-emerald-500" />
                Reporting &amp; Data Export Capabilities
              </h3>
              <ul className="mt-3 space-y-2 text-[12px] text-slate-600 dark:text-slate-300">
                {doc.functionalRequirements.reportingAnalytics.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: ROI & TOTAL COST OF OWNERSHIP (TCO) */}
      {activeTab === "roi" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="rounded-3xl border border-violet-200/80 bg-gradient-to-br from-coffee-bean-500/10 via-tan-500/5 to-transparent p-6 sm:p-8 dark:border-violet-900/40">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-[11px] font-bold text-violet-800 dark:bg-violet-950 dark:text-violet-300">
              <DollarSign size={12} /> Executive ROI & Economic Value
            </div>
            <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              Quantifiable Business Impact & Total Cost of Ownership
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-slate-700 dark:text-slate-300">
              {doc.valueProposition.tcoSummary}
            </p>

            {/* Headline ROI Badges */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-violet-200 bg-white p-4 text-center dark:border-violet-900/60 dark:bg-slate-900">
                <div className="text-2xl font-bold text-violet-600 dark:text-violet-400">
                  {doc.valueProposition.roiPercentage}
                </div>
                <div className="mt-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Projected 3-Year Return
                </div>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-white p-4 text-center dark:border-emerald-900/60 dark:bg-slate-900">
                <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {doc.valueProposition.timeToInsight}
                </div>
                <div className="mt-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Time to Actionable Insight
                </div>
              </div>
              <div className="rounded-2xl border border-indigo-200 bg-white p-4 text-center dark:border-indigo-900/60 dark:bg-slate-900">
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  {doc.valueProposition.ticketReduction}
                </div>
                <div className="mt-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Ad-Hoc Jira Backlog Elimination
                </div>
              </div>
            </div>
          </div>

          {/* Cost Comparison Table */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800 dark:bg-ebony-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp size={18} className="text-violet-600 dark:text-violet-400" />
              Comparative Economics: Traditional BI vs DataPilot Platform
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="pb-3 font-semibold">Evaluation Metric</th>
                    <th className="pb-3 font-semibold text-rose-600 dark:text-rose-400">Traditional BI / Manual SQL</th>
                    <th className="pb-3 font-semibold text-emerald-600 dark:text-emerald-400">DataPilot Conversational Platform</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {doc.valueProposition.costComparison.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                      <td className="py-3 font-medium text-slate-900 dark:text-white">{row.metric}</td>
                      <td className="py-3 text-slate-500 dark:text-slate-400">{row.traditional}</td>
                      <td className="py-3 font-semibold text-emerald-600 dark:text-emerald-400">{row.dataPilot}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: LIVE TRACE INSPECTOR & SQL SIMULATOR */}
      {activeTab === "trace-inspector" && doc.traceWalkthrough && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="rounded-3xl border border-slate-800 bg-ebony-950 p-6 sm:p-8 text-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-violet-950/80 px-3 py-1 text-[11px] font-mono font-bold text-violet-300 border border-violet-800/50">
                <Terminal size={12} /> Closed-Loop Investigation Trace Simulator
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                Trace ID: trace_7f9b8c2a-9411-4a1e-b816
              </span>
            </div>

            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Simulated Business User Prompt:
              </span>
              <p className="mt-1 text-sm font-semibold text-violet-300">
                &ldquo;{doc.traceWalkthrough.userPrompt}&rdquo;
              </p>
              <p className="mt-2 text-xs text-slate-400">
                <strong className="text-slate-300">Investigation Goal: </strong>
                {doc.traceWalkthrough.planGoal}
              </p>
            </div>

            {/* Investigation Tasks Flow */}
            <div className="mt-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Formulated Investigation Task Graph (DAG)
              </h4>
              <div className="mt-3 space-y-2.5">
                {doc.traceWalkthrough.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex flex-wrap items-start justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/50 p-3.5 text-xs font-mono"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-violet-900/60 px-1.5 py-0.5 text-[10px] text-violet-300">
                          {task.id}
                        </span>
                        <span className="font-bold text-slate-200">{task.title}</span>
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[9px] text-slate-400">
                          type: {task.type}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[11px] text-slate-400">{task.explanation}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-950/80 px-2 py-0.5 text-[10px] font-semibold text-emerald-400 border border-emerald-800/40">
                      <CheckCircle2 size={10} /> {task.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Parameterized SQL Preview */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Verified Parameterized Databricks SQL (Zero Injection)
                </h4>
                <button
                  type="button"
                  onClick={handleCopySql}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] font-mono text-slate-300 hover:bg-slate-700 transition"
                >
                  {copiedSql ? "✓ Copied" : "Copy SQL"}
                </button>
              </div>
              <pre className="mt-2 overflow-x-auto rounded-xl border border-slate-800 bg-ebony-950 p-4 text-[12px] font-mono leading-5 text-emerald-400">
                {doc.traceWalkthrough.generatedSql}
              </pre>
            </div>

            {/* Synthesized Smart Narrative */}
            <div className="mt-6 rounded-xl border border-violet-900/50 bg-violet-950/30 p-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-violet-300 flex items-center gap-1.5">
                <Sparkles size={12} /> Synthesized Executive Narrative
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-200">
                {doc.traceWalkthrough.smartNarrative}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 8: OPERATIONS, LIFECYCLE & SUPPORT SLAS */}
      {activeTab === "lifecycle" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-ebony-900">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl flex items-center gap-2">
              <Clock size={22} className="text-violet-600 dark:text-violet-400" />
              Implementation Lifecycle & Enterprise Support SLAs
            </h2>
            <p className="mt-2 text-[13px] text-slate-600 dark:text-slate-300">
              Structured 4-week rollout methodology backed by binding contractual Service Level Agreements.
            </p>

            {/* Implementation Phases */}
            <div className="mt-6 space-y-3">
              {doc.operationsLifecycle.implementationPhases.map((phase, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <div>
                    <span className="text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                      {phase.duration}
                    </span>
                    <h4 className="text-[13px] font-bold text-slate-900 dark:text-white">
                      {phase.phase}
                    </h4>
                    <p className="mt-1 text-[12px] text-slate-600 dark:text-slate-300">
                      {phase.deliverables}
                    </p>
                  </div>
                  <ChevronRight size={18} className="text-slate-400 hidden sm:block shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* SLA Table */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-slate-800 dark:bg-ebony-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck size={18} className="text-emerald-500" />
              Contractual Support SLAs & Severity Matrix
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-[12px]">
                <thead>
                  <tr className="border-b border-slate-200 text-[10px] uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="pb-3 font-semibold">Severity Level</th>
                    <th className="pb-3 font-semibold">Response Guarantee</th>
                    <th className="pb-3 font-semibold">Resolution Target</th>
                    <th className="pb-3 font-semibold">Target SLA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-mono">
                  {doc.operationsLifecycle.supportSLAs.map((sla, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                      <td className="py-2.5 font-sans font-bold text-slate-900 dark:text-white">{sla.severity}</td>
                      <td className="py-2.5 text-violet-600 dark:text-violet-400 font-semibold">{sla.responseTime}</td>
                      <td className="py-2.5 text-slate-600 dark:text-slate-300">{sla.resolutionTime}</td>
                      <td className="py-2.5 text-emerald-600 dark:text-emerald-400 font-bold">{sla.target}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Change Management Policies */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-ebony-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <RefreshCw size={18} className="text-violet-600 dark:text-violet-400" />
              Change Management & Deprecation Policy
            </h3>
            <ul className="mt-3 space-y-2 text-[12px] text-slate-600 dark:text-slate-300">
              {doc.operationsLifecycle.changeManagement.map((cm, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>{cm}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
