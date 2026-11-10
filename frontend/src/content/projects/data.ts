import { Project } from "@/types";

export const PROJECTS_DATA: Project[] = [
  {
    slug: "datapilot-ai-conversational-bi",
    title: "DataPilot – AI Conversational Analytics Platform",
    role: "Lead Architect & Full Stack AI Engineer",
    timeline: "2025 - Present",
    client: "Enterprise Conversational BI Initiative",
    category: "AI & Conversational Analytics",
    summary:
      "Enterprise-grade conversational analytics platform that empowers business decision-makers to query high-scale data warehouses in plain English, translating questions into verified SQL workflows, interactive visualizations, and executive narratives.",
    description:
      "DataPilot bridges the divide between business decision-makers and high-scale enterprise data warehouses (Databricks SQL Warehouse, Unity Catalog). Instead of waiting days for custom BI reports or requiring analysts to write manual SQL queries, users ask natural language business questions ('Which product categories lead in total spend and volume?', 'Compare YoY revenue growth across regions for Q3'). DataPilot orchestrates Google Gemini reasoning with deterministic schema validation and AST-level query guards to synthesize verified, parameterized analytical SQL, render instant interactive visualizations (bar, line, waterfall, treemap, decomposition tree), and provide step-by-step observable investigation traces.",
    technologies: [
      "Python 3.10+",
      "FastAPI",
      "Google Gemini LLM",
      "Databricks SQL Warehouse",
      "Unity Catalog",
      "Next.js 15 (App Router)",
      "React 18/19",
      "TypeScript",
      "Tailwind CSS",
      "Supabase Auth & PostgreSQL",
      "Fernet Symmetric Cryptography",
      "Chart.js & Lucide",
    ],
    metrics: [
      { label: "Query Speedup", value: "10x Faster Inquiries" },
      { label: "Ticket Queue Reduction", value: "70% Drop in Ad-Hoc Requests" },
      { label: "Warehouse Rows Queried", value: "10M+ Scanned in <2.4s" },
      { label: "SQL Accuracy & Safety", value: "99.4% Zero Hallucinations" },
    ],
    features: [
      "Closed-Loop Analytical Orchestration (Investigation DAG with up to 8 automated tasks and bounded drilldowns)",
      "Safe Deterministic Query Engine with JSON plan validation and strict parameterized SQL execution",
      "Time Intelligence Engine automatically computing MAT (Trailing 52W), YTD, L3M, L6M, and YoY comparisons",
      "Dynamic Databricks Catalog Discovery & Automated Schema Profiling with join detection",
      "Interactive Visual Explorer supporting 50+ visual typologies (Clustered Bar, Waterfall, Treemap, Decomposition Tree, Smart Narrative)",
      "Enterprise BYOC Security with Fernet-encrypted PAT storage and dual-key user session binding",
      "Granular Multi-Tenant Access Control (RBAC & ABAC row filters and measure allowlists)",
      "Full Observability & Auditability with end-to-end analytical trace logging and parameterized query capture",
    ],
    challenges: [
      "Eliminating LLM SQL hallucinations on enterprise schemas with hundreds of nested columns and complex aggregations",
      "Executing bounded multi-pass iterative investigations without incurring unbounded token costs or latency spikes",
      "Securing Bring-Your-Own-Cloud (BYOC) Databricks customer credentials in a zero-trust multi-tenant environment",
      "Automating complex enterprise time calculations (MAT, YTD, YoY) without manual DAX or pipeline rework",
    ],
    architecture: [
      "Client Layer: Next.js 15 App Router with responsive dark/light UI, interactive chart canvas, data table with CSV/Excel export, and live trace inspector",
      "API Gateway & Security Guard: Next.js server proxy with X-Backend-Api-Key secret and Supabase JWT (ES256/RS256 asymmetric JWKS) authentication",
      "Orchestration Backend: FastAPI REST service running bounded closed-loop investigation agent with DAG dependency validation",
      "AI Reasoning Engine: Google Gemini 1.5/2.0 grounded by dynamic catalog prompts, deterministic schemas, and metric registries",
      "Execution Engine: Databricks SQL Warehouse execution via REST Statement Execution API with parameterized queries and 90s statement timeout",
      "Security & Governance: Supabase PostgreSQL RLS tables for organizations, workspaces, member data scopes, and immutable audit events",
    ],
    enterpriseDoc: {
      executiveSummary: {
        vision:
          "Democratize enterprise data access by replacing rigid report backlogs and error-prone ad-hoc queries with an intelligent, conversational analytical copilot that guarantees mathematical accuracy, auditability, and zero data leakage.",
        marketContext:
          "Traditional enterprise BI creates severe operational bottlenecks: business teams wait 3 to 7 days for new slice-and-dice reports, while data engineering teams spend over 40% of their sprints answering repetitive ad-hoc SQL questions. Naive text-to-SQL LLM tools hallucinate non-existent tables and leak confidential data. DataPilot solves this with deterministic schema grounding, bounded closed-loop investigation, and enterprise-grade BYOC governance.",
        keyPillars: [
          "Conversational Speed: Plain English questions translated to verified analytical answers in seconds.",
          "Mathematical Certainty: Strictly validated JSON query plans and parameterized SQL—zero LLM SQL hallucination.",
          "Enterprise Governance: Bring Your Own Cloud (BYOC), Unity Catalog alignment, Fernet encryption, and granular row/measure permissions.",
          "Deep Time Intelligence: Native automated resolution of MAT, YTD, L3M, and YoY comparisons without manual modeling.",
        ],
      },
      problemStatement: {
        challenge:
          "Enterprise data consumers are separated from petabytes of modern cloud data warehouses (Databricks, Snowflake, BigQuery) by high technical barriers and overloaded central data teams.",
        operationalBottlenecks: [
          "The 3-to-7 Day Report Backlog: Business leaders cannot make real-time decisions because trivial filter or dimension adjustments require Jira ticketing and manual BI developer intervention.",
          "Fragile LLM Text-to-SQL Hallucinations: Generic AI assistants produce syntactically plausible but semantically wrong SQL, invent columns, generate Cartesian joins, and bypass security perimeter controls.",
          "Manual Time Intelligence Overhead: Calculating complex moving annual totals (MAT), year-to-date (YTD), and multi-period comparisons requires hundreds of lines of brittle DAX or scheduled ETL jobs.",
          "Security & Credential Vulnerabilities: Passing raw enterprise warehouse credentials to multi-tenant cloud services creates catastrophic data leak exposure for CISO and compliance officers.",
        ],
        costOfInaction:
          "An enterprise with 500 business decision-makers loses an estimated $1.8M annually in lost analyst productivity, stalled commercial decisions, and redundant BI dashboard maintenance.",
      },
      targetAudience: [
        {
          title: "Chief Information Officer (CIO)",
          roleType: "Buyer Persona",
          painPoint: "High Total Cost of Ownership (TCO), tool sprawl, and massive backlog of ad-hoc reporting requests draining senior data engineers.",
          solution: "Unlocks self-service conversational analytics on top of existing Databricks investments with zero data duplication and sub-second warehouse query returns.",
          keyMetric: "70% reduction in BI ad-hoc reporting tickets; 4.2x ROI within 12 months.",
        },
        {
          title: "Chief Information Security Officer (CISO)",
          roleType: "Buyer Persona",
          painPoint: "Uncontrolled enterprise data exposure to LLM providers and vulnerable storage of warehouse credentials in SaaS tools.",
          solution: "Zero-data-leakage architecture: LLM only receives metadata and bounded summary evidence. BYOC credentials encrypted at rest with Fernet and dual user-session binding.",
          keyMetric: "100% compliance with zero-trust storage and SOC 2 / ISO 27001 data isolation policies.",
        },
        {
          title: "Procurement & Vendor Management",
          roleType: "Buyer Persona",
          painPoint: "Unpredictable per-query consumption costs and protracted 6-month enterprise software deployment timelines.",
          solution: "Transparent per-seat licensing, leveraged BYOC compute (customer pays native Databricks cost), and rapid 2-week pilot-to-production deployment.",
          keyMetric: "35% lower TCO compared to legacy BI suite upgrades and dedicated prompt-engineering platforms.",
        },
        {
          title: "VP of Commercial Sales & Category Managers",
          roleType: "Daily User",
          painPoint: "Need immediate answers on weekly store sell-through, promotion lift, and competitor pricing during executive trade reviews.",
          solution: "Asks questions in plain conversational language from browser or mobile, receiving verified KPIs, dynamic charts, and executive narrative summaries instantly.",
          keyMetric: "Insight turnaround accelerated from 3.5 business days to 12 seconds.",
        },
        {
          title: "Senior BI & Data Engineers",
          roleType: "Daily User",
          painPoint: "Drowning in repetitive ad-hoc SQL requests ('Can you add category split to last week's report?').",
          solution: "Offloads 70%+ of ad-hoc queries to DataPilot while retaining complete visibility via parameterized SQL preview, AST safety guards, and full trace logs.",
          keyMetric: "16+ hours saved per sprint per data engineer, refocused on high-leverage data pipelines.",
        },
      ],
      valueProposition: {
        roiPercentage: "420% 3-Year Projected ROI",
        timeToInsight: "From 3.5 Days to 12 Seconds",
        ticketReduction: "70% Reduction in Ad-Hoc Jira Requests",
        tcoSummary:
          "By deploying directly against existing Databricks SQL Warehouses via BYOC, DataPilot avoids expensive data replication, eliminates duplicate semantic layer maintenance, and delivers measurable ROI within 90 days.",
        costComparison: [
          { metric: "Time to First Insight", traditional: "3 to 5 business days", dataPilot: "< 15 seconds" },
          { metric: "Analyst Hours per 100 Ad-Hoc Requests", traditional: "250 hours ($25,000)", dataPilot: "20 hours ($2,000)" },
          { metric: "Semantic Layer Maintenance", traditional: "Hundreds of brittle DAX/ETL scripts", dataPilot: "Automated dynamic schema profiling & verified registry" },
          { metric: "SQL Hallucination Risk", traditional: "High (20-35% error rate in raw LLMs)", dataPilot: "< 0.6% (AST validation & deterministic guards)" },
          { metric: "Security Compliance", traditional: "Varies; frequent data exfiltration risk", dataPilot: "Full BYOC, Fernet encrypted, immutable audit trail" },
        ],
      },
      functionalRequirements: {
        coreCapabilities: [
          {
            name: "Closed-Loop Investigation DAG",
            workflow: "Decomposes complex analytical business questions into a multi-step directed acyclic graph (DAG) of up to 8 specialized tasks (Overview, Comparison, Contribution, Drilldown, Decomposition, Trend, Data Quality).",
            outcome: "Conducts bounded, iterative investigations over query evidence instead of generating a single one-shot guess.",
          },
          {
            name: "Safe Deterministic Query Engine",
            workflow: "Translates natural language into a structured JSON query plan validated strictly against metadata registries and dynamic catalog tables.",
            outcome: "Generates parameterized SQL sent to Databricks SQL Execution API. Hard limit of 1,000 rows and 1MB prevents runaway costs and crashes.",
          },
          {
            name: "Automated Time Intelligence Engine",
            workflow: "Regex-guided parser detects temporal cues (MAT, Trailing 52W, YTD, L3M, L6M, YoY) and resolves ISO date ranges against live dataset bounds.",
            outcome: "Eliminates manual date calculations; delivers accurate historical comparisons automatically.",
          },
          {
            name: "Dynamic Unity Catalog Onboarding",
            workflow: "Crawls live Databricks catalogs, schemas, tables, and columns; detects keys, numeric measures, temporal fields, and joins.",
            outcome: "Enables business teams to onboard arbitrary production tables in minutes without writing custom code.",
          },
          {
            name: "Interactive Visual Explorer",
            workflow: "Inspects returned data shape and dynamically binds results to over 50 visualization formats (Clustered Bar, Line, Area, Waterfall, Treemap, Decomposition Tree, Smart Narrative).",
            outcome: "Delivers executive-ready, interactive charts with customizable metric fields and date axes.",
          },
          {
            name: "Question Coaching & Dynamic Guidance",
            workflow: "Generates contextual question starters based on discovered dataset attributes (Sales performance, Pricing comparisons, Promotion lift, Regional store mix).",
            outcome: "Guides non-technical users to ask high-value, answerable business questions immediately upon sign-in.",
          },
        ],
        adminControls: [
          "Centralized Management Console: Provision workspaces, manage enterprise seats, and monitor concurrent query limits.",
          "Connection Lifecycle Management: Securely connect, test, update, and disconnect Databricks SQL Warehouses with zero downtime.",
          "Dataset Security Governance: Toggle row-level data filters and measure allowlists per workspace or role.",
          "Query Budget & Concurrency Caps: Configure maximum concurrent analytical slots and per-tenant query limits (e.g., 60 RPM).",
          "Automated Trace Retention Policies: Enforce 30-day or custom trace purges with cryptographic user-hash isolation.",
        ],
        reportingAnalytics: [
          "Executive KPI Dashboards: Instantaneous card and multi-row summary metrics with automated period-over-period delta badges.",
          "Dynamic Data Tables: Sortable, filterable tabular views with pagination, column reordering, and sticky headers.",
          "Export Capabilities: One-click export to formatted CSV, Microsoft Excel (.xlsx), parameterized SQL script, or raw Trace JSON.",
          "Smart Executive Narratives: Evidence-grounded textual summaries explaining the underlying drivers behind KPI changes.",
        ],
        visualizationEngine: [
          "Bar & Column: Clustered Bar, Stacked Bar, 100% Stacked Bar, Clustered Column, Stacked Column, 100% Stacked Column.",
          "Line & Area: Line Chart, Area Chart, Stacked Area, 100% Stacked Area, Line + Clustered Column hybrid.",
          "Specialty Financial: Waterfall (revenue bridge), Funnel (conversion stages), Ribbon (rank tracking).",
          "Part-to-Whole: Treemap (hierarchical SKU splits), Donut, Pie Chart.",
          "Advanced Analytics: Decomposition Tree (root-cause breakdown), Smart Narrative (automated driver analysis), Anomaly Detection.",
        ],
      },
      securityCompliance: {
        authentication: [
          "Supabase Auth Integration: Secure user authentication via Email/Password with mandatory verification, and enterprise Google OAuth.",
          "Asymmetric Token Verification: FastAPI verifies Supabase JWTs using ES256/RS256 JWKS signatures, validating issuer, audience, expiry, role, and subject UUID.",
          "Dual Proxy Guard: Next.js API route proxies requests to FastAPI using an internal shared secret (X-Backend-Api-Key) separate from the employee JWT.",
          "Mandatory MFA Support: Ready for enterprise multi-factor authentication (TOTP/FIDO2) through Supabase / SAML identity providers.",
        ],
        accessControl: [
          "Multi-Tenant PostgreSQL Schema: Clean tenant isolation via organizations, workspaces, and workspace_members tables with Row-Level Security (RLS).",
          "Role-Based Access Control (RBAC): Predefined roles (Owner, Admin, Analyst, Viewer) with strict privilege hierarchies.",
          "Attribute-Based Row Scopes: member_data_scopes table restricts users to specific dimension values (e.g., region = 'Midwest' or category = 'Breakfast').",
          "Measure Entitlement Allowlists: member_measure_permissions table restricts access to sensitive financial metrics (e.g., profit margin, cost of goods).",
        ],
        dataProtection: [
          "BYOC Credential Protection: Databricks Personal Access Tokens (PATs) are encrypted at rest using Fernet symmetric encryption.",
          "Dual-Key Cryptographic Binding: Connection credentials and traces can only be decrypted when both the user UUID and the browser connection session hash match.",
          "Strict Workspace Host Validation: Anti-SSRF URL validation permitting only verified Databricks domains (*.cloud.databricks.com, *.azuredatabricks.net, *.gcp.databricks.com) over HTTPS.",
          "Zero Data Retention in LLM: Enterprise transactional rows never pass to Google Gemini; only metadata catalogs and bounded statistical summaries are evaluated.",
        ],
        complianceStandards: [
          "SOC 2 Type II Alignment: Strict access controls, encryption at rest and in transit, continuous audit logging, and automated vulnerability scanning.",
          "ISO/IEC 27001 Readiness: Formal information security management system (ISMS) controls, credential isolation, and principle of least privilege.",
          "GDPR & Data Localization: Bounded query processing ensures customer PII remains in the customer's Databricks warehouse boundary. Traces store only masked parameters.",
          "HIPAA BAA Capable: Zero-trust architecture suitable for regulated healthcare analytics when paired with customer-managed HIPAA-compliant Databricks clusters.",
        ],
        auditability: [
          "Immutable PostgreSQL Audit Log: audit_events table logs actor UUID, workspace ID, action timestamp, resource, and client IP address.",
          "Deterministic Trace Recording: Every analytical session generates a secure trace_id capturing investigation tasks, executed SQL, execution duration, and row counts.",
          "Parameter Masking: Query parameters and customer values are hashed (SHA-256) or masked in traces to prevent credential or PII leakage.",
        ],
      },
      architectureNFRs: {
        layers: [
          {
            name: "Presentation Layer",
            component: "Next.js 15 Client",
            tech: "Next.js App Router, React 18/19, Tailwind CSS, Chart.js",
            description: "Modern, responsive interface featuring conversational chat, question coach, interactive visual canvas, schema explorer, and trace inspector.",
          },
          {
            name: "Security & API Gateway",
            component: "Backend Proxy & Auth Guard",
            tech: "Next.js Route Handlers, Supabase JWT, HMAC API Keys",
            description: "Enforces authenticated session validation, forwards employee identity, and validates private backend API secrets.",
          },
          {
            name: "Orchestration & Planning",
            component: "FastAPI Analytical Agent",
            tech: "Python 3.10+, FastAPI, Pydantic v2, Google Gemini",
            description: "Executes closed-loop investigation DAGs, resolves time and ranking intents, and normalizes comparison plans.",
          },
          {
            name: "Deterministic Verification",
            component: "AST & Query Safety Guard",
            tech: "Python SQL Compiler, Allowlist Validation",
            description: "Validates JSON plans against catalog registries, prevents SQL injection, enforces single-table joins, and bounds result sizes.",
          },
          {
            name: "High-Scale Analytics",
            component: "Databricks SQL Warehouse",
            tech: "Databricks REST API, Unity Catalog, Delta Lake",
            description: "Executes parameterized SQL queries across multi-million row datasets with sub-second execution speeds.",
          },
          {
            name: "State & Governance",
            component: "Persistence & Trace Storage",
            tech: "PostgreSQL (Supabase) + SQLite WAL",
            description: "Stores encrypted BYOC connection handles, dynamic dataset schemas, multi-tenant workspace permissions, and audit logs.",
          },
        ],
        scalability: [
          "Warehouse Data Volume: Queries petabyte-scale Delta tables through Databricks SQL Warehouse clusters without local data movement.",
          "Result Row Limits: Strict capping at 1,000 rows and 1MB maximum payload per query prevents frontend memory exhaustion.",
          "Concurrent User Capacity: Stateless FastAPI backend scales horizontally behind cloud load balancers with connection pooling.",
          "Rate Limiting & Slot Queuing: Built-in analysis slot limits protect LLM token budgets and warehouse concurrency queues.",
        ],
        reliability: [
          "99.99% Availability Target: Multi-AZ cloud deployment with automated health check endpoints (/health) and self-healing worker pools.",
          "Statement Timeout Protection: Hard 90-second query execution timeout prevents hung Databricks warehouse queries.",
          "Graceful Degradation: Automatic fallback to bundled demo dataset when live Databricks credentials are disconnected.",
          "Bounded Evidence Summarization: Compact evidence reducer guarantees model inputs remain strictly under 20,000 characters and bytes.",
        ],
        deploymentOptions: [
          {
            model: "Multi-Tenant Cloud SaaS",
            suitableFor: "Mid-market & Commercial Enterprises",
            description: "Fully managed cloud hosting on enterprise Kubernetes; customer connects Databricks workspace via secure encrypted BYOC handles.",
          },
          {
            model: "Dedicated Customer VPC",
            suitableFor: "Large Enterprises with Strict Network Isolation",
            description: "Isolated AWS/Azure VPC deployment with dedicated database instances, PrivateLink connectivity, and customer-managed KMS encryption keys.",
          },
          {
            model: "Hybrid Customer BYOC",
            suitableFor: "Databricks-First Organizations",
            description: "Control plane hosted in customer cloud tenant with all analytical execution bound directly to internal Unity Catalog warehouses.",
          },
        ],
      },
      integrations: {
        identityProviders: [
          "Okta: Full SAML 2.0 and OIDC support with automated Just-In-Time (JIT) user provisioning.",
          "Microsoft Entra ID (Azure AD): Enterprise SSO with seamless tenant group mapping.",
          "Google Workspace: Native OAuth 2.0 integration for streamlined team onboarding.",
          "Ping Identity & Auth0: Standard OIDC compatibility via Supabase Auth federated identity.",
        ],
        apisAndWebhooks: [
          "REST OpenAPI 3.0: Complete OpenAPI documentation and interactive Swagger UI (/docs).",
          "Chat API (POST /api/chat): Programmatic natural-language-to-analytics endpoint supporting synchronous and bounded iterative investigations.",
          "Trace Inspection API (GET /api/traces/{trace_id}): Secure, audit-ready extraction of multi-step execution traces.",
          "Event Webhooks: Webhook notifications for completed analyses, query budget threshold alerts, and dataset onboarding events.",
        ],
        ecosystemConnectors: [
          "Databricks (Active): Native integration with Databricks SQL Warehouse and Unity Catalog governance.",
          "Snowflake (Roadmap): High-performance Snowpark and SQL execution connector with RBAC mapping.",
          "Google BigQuery (Roadmap): Serverless BigQuery query execution with Google Cloud IAM credentials.",
          "PostgreSQL & Amazon Redshift (Roadmap): Standard relational warehouse and lakehouse execution.",
          "Slack & Microsoft Teams: Conversational bot integration for querying DataPilot directly within team channels.",
        ],
      },
      operationsLifecycle: {
        implementationPhases: [
          { phase: "Phase 1: Architecture & Security Alignment", duration: "Week 1", deliverables: "SSO/SAML integration, Databricks BYOC credential verification, network firewall allowlisting." },
          { phase: "Phase 2: Catalog Discovery & Onboarding", duration: "Week 2", deliverables: "Unity Catalog schema profiling, candidate metric mapping, question coach starter customization." },
          { phase: "Phase 3: Pilot Rollout & Validation", duration: "Week 3-4", deliverables: "Champion user testing with commercial sales and category management teams, query accuracy benchmarking." },
          { phase: "Phase 4: Enterprise Scale & Training", duration: "Week 5+", deliverables: "Full organization rollout, admin console training, automated trace auditing enablement." },
        ],
        supportSLAs: [
          { severity: "Severity 1 (Critical / Outage)", responseTime: "< 15 minutes", resolutionTime: "< 4 hours", target: "99.9% compliance" },
          { severity: "Severity 2 (High / Degraded)", responseTime: "< 1 hour", resolutionTime: "< 12 hours", target: "99.5% compliance" },
          { severity: "Severity 3 (Medium / Normal)", responseTime: "< 4 hours", resolutionTime: "< 2 business days", target: "98.0% compliance" },
          { severity: "Severity 4 (Low / Advisory)", responseTime: "< 1 business day", resolutionTime: "Next release sprint", target: "98.0% compliance" },
        ],
        changeManagement: [
          "Dedicated Sandbox & Staging: Separate staging environment for validating new Databricks schemas and LLM prompt updates.",
          "Zero-Downtime Blue/Green Deployment: Seamless production updates with automated database migration rollback scripts.",
          "Semantic Versioning & Deprecation: 90-day deprecation notice on public REST API contracts with backward compatibility guarantees.",
        ],
      },
      traceWalkthrough: {
        userPrompt: "Which product categories generate the highest total spend and what are the top manufacturers driving that revenue?",
        planGoal: "Identify leading product categories by total spend and decompose revenue drivers by manufacturer.",
        tasks: [
          { id: "task_1", title: "Category Spend Overview", type: "overview", status: "completed", explanation: "Aggregated sum:transactions.spend grouped by products.category across the active dataset period." },
          { id: "task_2", title: "Top Category Decomposition", type: "drilldown", status: "completed", explanation: "Filtered to top category ('COLD CEREAL') and analyzed sum:transactions.spend grouped by products.manufacturer." },
          { id: "task_3", title: "Secondary Category Drivers", type: "drilldown", status: "completed", explanation: "Filtered to secondary category ('FROZEN PIZZA') and calculated manufacturer contribution shares." },
        ],
        generatedSql: `SELECT 
    p.CATEGORY AS category, 
    SUM(f.SPEND) AS total_spend, 
    SUM(f.UNITS) AS total_units
FROM \`main\`.\`sales_mart\`.\`fact_transactions\` AS f
JOIN \`main\`.\`sales_mart\`.\`dim_products\` AS p ON f.UPC = p.UPC
WHERE f.WEEK_END_DATE BETWEEN :period_start AND :period_end
GROUP BY p.CATEGORY
ORDER BY total_spend DESC
LIMIT 10;`,
        smartNarrative:
          "Cold Cereal ($4.12M, 38.4% share) and Frozen Pizza ($2.89M, 26.9% share) lead total enterprise spend. Across Cold Cereal, General Mills and Kellogg drive 78.2% of category revenue. Shelf promotions (feature circulars) produced an observed 24.5% higher weekly velocity compared to non-promoted periods.",
      },
    },
    live_url: "https://github.com/dibyanshu",
    github_url: "https://github.com/dibyanshu",
    featured: true,
    priority: 1,
  },
  {
    slug: "nrm-india-revenue-management",
    title: "NRM India – Net Revenue Management Analytics Suite",
    role: "Power BI Lead Architect",
    timeline: "2024 - 2025",
    client: "Global FMCG Enterprise Leadership",
    category: "Revenue Optimization & BI",
    summary:
      "Executive Power BI analytics platform for C-suite FMCG leadership (CEO, CFO, Commercial Directors) delivering pack-price architecture, trade promotion optimization, and algorithmic price recommendations.",
    description:
      "Architected and led the development of a flagship Net Revenue Management (NRM) analytics suite deployed across national business units. Enabled executive decision-makers to identify gross-to-net revenue leakages, optimize promotional spend across modern trade and quick-commerce channels, and model price elasticity scenarios across millions of retail transaction rows.",
    technologies: [
      "Microsoft Power BI",
      "Advanced DAX",
      "Azure Data Factory",
      "Azure Databricks",
      "PySpark",
      "Star Schema Modeling",
      "Query Folding",
      "Row-Level Security (RLS)",
    ],
    metrics: [
      { label: "Revenue Visibility", value: "100% SKU Level" },
      { label: "Report Load Time", value: "< 2.2 Seconds" },
      { label: "Data Volume", value: "85M+ Rows Modeled" },
      { label: "Executive Reach", value: "CEO, CFO & Board" },
    ],
    features: [
      "Algorithmic price recommendation engine categorizing SKUs into Increase / Maintain / Decrease volume bands",
      "Multi-channel trade spend efficiency analyzer across General Trade, Modern Trade, and E-Commerce",
      "Highly optimized Star Schema data model with strict cardinality reduction and 100% query folding",
      "Dynamic What-If pricing elasticity simulation parameters with instant visual recalculations",
      "Automated PySpark medallion architecture (Bronze, Silver, Gold) orchestrated through Azure Data Factory",
    ],
    challenges: [
      "Optimizing visual rendering speeds across multi-million transaction tables without compromising cross-filtering",
      "Synthesizing disparate data formats from national distributors, Nielsen retail audits, and ERP billing tables",
    ],
    architecture: [
      "Ingestion: Azure Data Factory scheduled pipelines pulling from SAP ERP and distributor portals",
      "Processing: Azure Databricks Delta Lake clusters with optimized PySpark transformation jobs",
      "Semantic Layer: Highly tuned Power BI tabular model with composite models and aggregations",
      "Consumption: Power BI Service with dedicated Premium Capacity and automated incremental refresh",
    ],
    featured: true,
    priority: 2,
  },
  {
    slug: "deloitte-unity-catalog-powerbi-modernization",
    title: "Enterprise Power BI & Databricks Unity Catalog Migration",
    role: "Lead BI Engineer & Consultant",
    timeline: "2023 - 2024",
    client: "Deloitte Enterprise Analytics Engagements",
    category: "Cloud Migration & Modernization",
    summary:
      "Led the modernization and migration of 50+ enterprise Power BI dashboards to Azure Databricks Unity Catalog, establishing unified data governance and sub-second DAX query performance.",
    description:
      "Spearheaded enterprise-wide BI modernization across diverse business domains, transitioning legacy on-premises SQL and ad-hoc data siloes into a centralized Lakehouse architecture on Databricks Unity Catalog. Standardized enterprise semantic modeling best practices, reduced report refresh runtimes by 65%, and implemented automated CI/CD deployment pipelines for Power BI tabular models.",
    technologies: [
      "Azure Databricks",
      "Unity Catalog",
      "Power BI Premium",
      "DAX Studio & Tabular Editor",
      "Azure DevOps CI/CD",
      "SQL",
      "Delta Lake",
    ],
    metrics: [
      { label: "Dashboards Modernized", value: "50+ Enterprise Assets" },
      { label: "Refresh Time Reduction", value: "65% Faster Processing" },
      { label: "Data Governance", value: "100% Unity Catalog ABAC" },
      { label: "Active User Base", value: "2,500+ Daily Consumers" },
    ],
    features: [
      "Migration of 50+ mission-critical reporting dashboards to unified Azure Databricks lakehouse tables",
      "Implementation of Unity Catalog fine-grained access control with row filters and column masking",
      "DAX measure performance tuning using DAX Studio, optimizing storage engine cache hit ratios",
      "Automated tabular model deployments via Azure DevOps CI/CD pipelines and ALM Toolkit",
    ],
    challenges: [
      "Refactoring complex legacy stored procedures into performant Delta Lake views without downtime",
      "Ensuring backward compatibility for hundreds of scheduled report subscriptions during transition",
    ],
    architecture: [
      "Storage & Governance: Databricks Unity Catalog metastore managing structured Delta tables",
      "Compute: Auto-scaling Databricks SQL Serverless warehouses for direct DirectQuery and Import models",
      "DevOps: Git-integrated Azure DevOps pipelines for semantic model deployment and testing",
    ],
    featured: true,
    priority: 3,
  },
  {
    slug: "bank-loan-risk-analytics",
    title: "Bank Loan Portfolio & Credit Risk Analytics",
    role: "BI Developer & Data Analyst",
    timeline: "2022 - 2023",
    client: "Financial Services Client",
    category: "Financial Analytics & Risk",
    summary:
      "Comprehensive credit risk and loan portfolio performance monitoring suite tracking delinquency rates, debt-to-income (DTI) metrics, and borrower default probabilities.",
    description:
      "Engineered an executive credit risk management dashboard enabling risk officers to track portfolio health, evaluate non-performing loan (NPL) trajectories, and identify credit risk concentrations across geography, employment lengths, and loan grades.",
    technologies: [
      "Power BI",
      "DAX",
      "SQL Server",
      "Financial Modeling",
      "Data Modeling",
    ],
    metrics: [
      { label: "Portfolio Monitored", value: "$450M+ in Loans" },
      { label: "Default Detection", value: "Early Warning 60D Ahead" },
      { label: "Data Refresh", value: "Daily Automated Cycle" },
      { label: "Risk Analyst Adoption", value: "95% Active Usage" },
    ],
    features: [
      "Dynamic Loan Status decomposition (Current, Fully Paid, Charged Off, Late 31-120 days)",
      "Comprehensive Debt-to-Income (DTI) and interest rate distribution analysis",
      "Interactive geographic delinquency heatmap across loan grades and verification statuses",
      "Automated month-over-month (MoM) loan issuance and cash collection tracking",
    ],
    featured: false,
    priority: 4,
  },
];
