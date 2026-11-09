from typing import List, Optional
from app.schemas.project import ProjectResponse, ProjectMetric


PROJECTS_DB: List[ProjectResponse] = [
    ProjectResponse(
        slug="datapilot-ai-conversational-bi",
        title="DataPilot – AI Conversational BI Platform",
        role="Full Stack & AI Engineer",
        timeline="2025 - Present",
        client="Enterprise Analytics Initiative",
        category="AI & Conversational Analytics",
        summary="An enterprise-grade conversational BI system enabling business users to query retail and sales data using natural language, translating prompts to validated SQL, and rendering interactive insights.",
        description=(
            "DataPilot eliminates the friction between non-technical stakeholders and enterprise databases. "
            "By pairing Google Gemini's reasoning with Databricks SQL Warehouse execution, it translates complex "
            "business inquiries (e.g. pricing anomalies, weekly sales trends, promotion efficacy) into optimized queries. "
            "The system includes a resilient Next.js/React frontend with real-time dataset discovery, query explanations, "
            "and candidate measure suggestions."
        ),
        technologies=[
            "Python",
            "FastAPI",
            "Google Gemini LLM",
            "Databricks SQL Warehouse",
            "Supabase",
            "Next.js",
            "React.js",
            "TypeScript",
            "Tailwind CSS",
            "SQL",
        ],
        metrics=[
            ProjectMetric(label="Query Speedup", value="10x Faster Inquiries"),
            ProjectMetric(label="Self-Service Adoption", value="85%"),
            ProjectMetric(label="SQL Accuracy", value="94%+"),
            ProjectMetric(label="API Latency", value="<450ms"),
        ],
        features=[
            "Natural language to SQL orchestration with schema-aware LLM prompt chains",
            "Direct integration with Databricks SQL Warehouse for low-latency analytical queries",
            "Dual-mode architecture: synthetic demo catalog and authenticated live Unity Catalog",
            "Interactive chat composer with suggested questions based on discovered schema dimensions",
            "Automated fallback handling and execution safety guards against destructive queries",
        ],
        challenges=[
            "Preventing SQL hallucination over high-cardinality retail datasets",
            "Preserving low-latency round trips across LLM synthesis and database execution",
            "Designing a seamless UX for both exploratory ad-hoc questions and deep drill-downs",
        ],
        architecture=[
            "Frontend: Next.js 14 App Router, TypeScript, Tailwind CSS, Lucide icons",
            "Backend Gateway: FastAPI asynchronous REST endpoints with Pydantic validation",
            "Intelligence Layer: Google Gemini LLM with context-injected schema semantics",
            "Analytics Engine: Databricks SQL Warehouse and Unity Catalog governance",
            "Persistence & Session: Supabase PostgreSQL for saved datasets and chat histories",
        ],
        live_url="https://github.com/dibyanshu",
        github_url="https://github.com/dibyanshu",
        featured=True,
        priority=1,
    ),
    ProjectResponse(
        slug="nrm-india-revenue-management",
        title="NRM India – Net Revenue Management Dashboard",
        role="Power BI Lead",
        timeline="Dec 2025",
        client="FMCG Client Engagement",
        category="Revenue Optimization & BI",
        summary="Executive-facing Power BI analytics suite for FMCG leadership (CEO, CFO) featuring automated price recommendation modeling, SKU profitability tracking, and regional elasticity.",
        description=(
            "Designed and delivered an end-to-end Net Revenue Management dashboard tailored for C-suite executives "
            "and national brand managers in the FMCG sector. The solution tracks revenue leakage, trade spend efficiency, "
            "and pack-price architecture across multiple sales channels. An algorithmic price recommendation engine "
            "suggests optimal actions (increase / decrease / maintain) based on historical volume elasticity."
        ),
        technologies=[
            "Power BI",
            "DAX",
            "Azure Data Factory",
            "Databricks",
            "PySpark",
            "Star Schema",
            "Semantic Modeling",
            "Query Folding",
        ],
        metrics=[
            ProjectMetric(label="Revenue Visibility", value="100% SKU Level"),
            ProjectMetric(label="Dashboard Load Time", value="<2.5s"),
            ProjectMetric(label="Data Volume Processed", value="Millions of Records"),
            ProjectMetric(label="Executive Reach", value="C-Suite & Board"),
        ],
        features=[
            "Dynamic price recommendation engine (increase / decrease / maintain) factoring volume elasticity",
            "Strict star schema data model with optimized table cardinality and query folding",
            "Comprehensive KPI scorecards for gross revenue, net revenue, margins, and pack-price mix",
            "Cross-channel benchmarking across modern trade, general trade, and quick-commerce",
            "High-performance PySpark preprocessing pipelines orchestrated in Azure Data Factory",
        ],
        challenges=[
            "Managing large-scale data volumes with complex M-query and DAX calculations without compromising report speed",
            "Aligning diverse executive KPIs between financial controllers and supply chain directors",
            "Ensuring robust row-level security across confidential brand pricing structures",
        ],
        architecture=[
            "Data Lake: Azure Data Lake Storage Gen2 with raw and curated delta tables",
            "Processing: Azure Databricks with PySpark transformations and aggregation jobs",
            "Orchestration: Azure Data Factory pipeline triggers and dependency scheduling",
            "Semantic Layer: Power BI Premium semantic model with composite models and aggregations",
        ],
        live_url=None,
        github_url=None,
        featured=True,
        priority=2,
    ),
    ProjectResponse(
        slug="deloitte-enterprise-bi-modernization",
        title="Enterprise BI Modernization & Unity Catalog Migration",
        role="Consultant / Lead BI Engineer",
        timeline="Nov 2021 - Present",
        client="Deloitte Global Engagements",
        category="Enterprise BI & Data Governance",
        summary="Transitioned 50+ global Power BI dashboards, migrated legacy sources to Databricks Unity Catalog, and engineered 30+ enterprise-grade reporting solutions with optimized DAX models.",
        description=(
            "Serving as lead BI Consultant at Deloitte, steering modernization across multinational BI footprints. "
            "Spearheaded the migration of distributed Power BI reports to centralized Databricks Unity Catalog assets, "
            "improving data lineage, access governance, and security audits. Re-architected mission-critical reports "
            "by refactoring inefficient DAX measures and restructuring data models for global supply chain and FMCG clients."
        ),
        technologies=[
            "Power BI",
            "DAX",
            "Unity Catalog",
            "Microsoft Fabric",
            "Direct Lake",
            "Databricks",
            "SSMS",
            "Power Automate",
            "Translation Builder",
        ],
        metrics=[
            ProjectMetric(label="Dashboards Transitioned", value="50+ Global"),
            ProjectMetric(label="End-to-End Builds", value="30+ Reports"),
            ProjectMetric(label="Experience", value="5.2+ Years"),
            ProjectMetric(label="Performance Gain", value="60%+ Faster Load"),
        ],
        features=[
            "Seamless transition of 50+ Power BI dashboards across multiple international geos with zero business downtime",
            "Enterprise data governance migration to Unity Catalog and Fabric Direct Lake mode",
            "Refactored complex DAX calculations into optimized iterators and pre-computed measures",
            "Automated BAU operations and report distribution pipelines using Power Automate",
            "Multi-language reporting localization deployed using Translation Builder",
        ],
        challenges=[
            "Ensuring 24/7 business continuity for mission-critical BAU reporting across varying time zones",
            "Migrating heterogenous legacy databases to a unified Databricks catalog without reporting drift",
        ],
        architecture=[
            "Source Systems: SAP, Oracle, SQL Server, and Cloud Data Warehouses",
            "Governance: Databricks Unity Catalog with fine-grained access policies",
            "Reporting Tier: Microsoft Fabric & Power BI Service with Direct Lake & Import models",
            "Automation: Power Automate cloud flows for operational exception reporting",
        ],
        live_url=None,
        github_url=None,
        featured=True,
        priority=3,
    ),
    ProjectResponse(
        slug="automated-data-ingestion-lake",
        title="Automated Multi-Source Data Lake Ingestion",
        role="Data Engineer",
        timeline="2023 - 2024",
        client="Enterprise Data Platform",
        category="Data Engineering & ETL",
        summary="Automated ingestion of multi-format enterprise data (CSV, JSON, SQL) into Azure Data Lake Gen2, slashing reporting latency by 24 hours and reducing pipeline failures by 30%.",
        description=(
            "Designed and orchestrated enterprise ETL/ELT pipelines using Azure Data Factory, SSIS Integration Runtimes, "
            "and Azure Databricks. Engineered incremental change-data-capture (CDC) loading strategies that ensured high "
            "data freshness for downstream Power BI reports while drastically cutting cloud compute costs."
        ),
        technologies=[
            "Azure Data Factory",
            "Azure Data Lake Gen2",
            "Databricks",
            "PySpark",
            "SSIS",
            "SQL Server",
            "Python",
        ],
        metrics=[
            ProjectMetric(label="Data Freshness", value="+24h Improvement"),
            ProjectMetric(label="Failure Reduction", value="-30% Daily Incidents"),
            ProjectMetric(label="Data Formats", value="CSV, JSON, SQL"),
            ProjectMetric(label="Throughput", value="Terabyte-Scale"),
        ],
        features=[
            "Dynamic metadata-driven copy activities supporting automated schema evolution",
            "Incremental data ingestion pattern utilizing watermarking and delta lake table merges",
            "Automated alert dispatchers and self-healing retries for transient cloud connection drops",
            "End-to-end integration with downstream Power BI semantic models for automatic refresh triggering",
        ],
        challenges=[
            "Handling schema drift in unstandardized supplier JSON feeds",
            "Minimizing API rate limits when extracting from legacy source systems",
        ],
        architecture=[
            "Ingestion: Azure Data Factory pipeline parameters & SSIS Integration Runtime",
            "Storage: Azure Data Lake Storage Gen2 (Bronze, Silver, Gold medallion architecture)",
            "Transformation: Databricks PySpark notebooks with Delta Lake optimization",
        ],
        live_url=None,
        github_url=None,
        featured=False,
        priority=4,
    ),
]


class ProjectRepository:
    def get_all(self) -> List[ProjectResponse]:
        return sorted(PROJECTS_DB, key=lambda p: p.priority)

    def get_by_slug(self, slug: str) -> Optional[ProjectResponse]:
        for project in PROJECTS_DB:
            if project.slug.lower() == slug.lower():
                return project
        return None

    def get_featured(self) -> List[ProjectResponse]:
        return [p for p in self.get_all() if p.featured]


project_repo = ProjectRepository()
