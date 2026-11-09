import { ExperienceItem, SkillCategory } from "@/types";

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: "deloitte-consultant",
    role: "Consultant (BI & Analytics Lead)",
    company: "Deloitte",
    location: "Pune, Maharashtra, India",
    period: "Nov 2021 – Present (5.2+ Years)",
    current: true,
    summary:
      "Leading and maintaining enterprise-grade BI solutions across international accounts. Overseeing 50+ transitioned dashboards, re-architecting complex data models, and optimizing DAX query performance.",
    bullets: [
      "Led transition of 50+ Power BI dashboards across multiple countries and ensured smooth BAU operations.",
      "Led migration of multiple Power BI reports from various sources to Unity Catalog.",
      "Built multiple Power BI reports from scratch and re-architected underperforming dashboards by optimizing data models and rewriting inefficient DAX, significantly improving performance, scalability, and load times.",
      "Over the span of 5 years, built 30+ enterprise-grade Power BI dashboards end-to-end.",
      "Handle daily BAU activities including incidents, service requests, and change requests, while supporting both frontend and backend issues to ensure smooth operations.",
      "Work closely with business teams to provide data extracts and reporting solutions, improving efficiency through automation.",
    ],
    technologies: [
      "Power BI",
      "DAX",
      "Databricks",
      "Unity Catalog",
      "Microsoft Fabric",
      "Direct Lake",
      "Azure Data Factory",
      "PySpark",
      "SQL Server / SSMS",
      "Power Automate",
      "Translation Builder",
    ],
    badges: [
      "50+ Dashboards Transitioned",
      "30+ Enterprise Dashboards Built",
      "Unity Catalog Migration",
      "Direct Lake Specialist",
      "FMCG & Supply Chain",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "BI & Visualization",
    icon: "BarChart3",
    description: "Enterprise dashboards, DAX optimization, and semantic data models.",
    skills: [
      { name: "Power BI", level: "Expert", highlight: true },
      { name: "DAX (Iterators & Time Intelligence)", level: "Expert", highlight: true },
      { name: "Power Query (M Language)", level: "Expert" },
      { name: "Semantic Modeling (Star Schema)", level: "Expert", highlight: true },
      { name: "Microsoft Fabric", level: "Advanced", highlight: true },
      { name: "Direct Lake Mode", level: "Advanced" },
      { name: "Translation Builder", level: "Proficient" },
    ],
  },
  {
    title: "Data Engineering & Cloud",
    icon: "Database",
    description: "Lakehouses, ETL pipelines, and high-performance analytical storage.",
    skills: [
      { name: "Databricks & Delta Lake", level: "Expert", highlight: true },
      { name: "Unity Catalog", level: "Expert", highlight: true },
      { name: "SQL & Query Optimization", level: "Expert", highlight: true },
      { name: "PySpark", level: "Advanced", highlight: true },
      { name: "Azure Data Factory (ADF)", level: "Advanced" },
      { name: "Azure Synapse / ADLS Gen2", level: "Advanced" },
      { name: "SSMS & SQL Server", level: "Advanced" },
    ],
  },
  {
    title: "AI & Full Stack Development",
    icon: "Sparkles",
    description: "Generative AI orchestration, conversational analytics, and modern web apps.",
    skills: [
      { name: "Python", level: "Expert", highlight: true },
      { name: "FastAPI", level: "Advanced", highlight: true },
      { name: "Google Gemini & LLM Orchestration", level: "Advanced", highlight: true },
      { name: "Next.js (App Router)", level: "Advanced" },
      { name: "React.js & TypeScript", level: "Advanced" },
      { name: "Supabase & PostgreSQL", level: "Advanced" },
      { name: "REST APIs & Pydantic", level: "Advanced" },
      { name: "Power Automate", level: "Advanced" },
    ],
  },
  {
    title: "Domain & Delivery",
    icon: "Briefcase",
    description: "Industry expertise and operational delivery excellence.",
    skills: [
      { name: "Net Revenue Management (NRM)", level: "Expert", highlight: true },
      { name: "FMCG Analytics", level: "Expert" },
      { name: "Supply Chain & Operations", level: "Expert" },
      { name: "BAU Operations & Incident Mgmt", level: "Expert" },
      { name: "Client Consulting & Stakeholders", level: "Expert" },
      { name: "Performance Tuning & Scalability", level: "Expert" },
    ],
  },
];
