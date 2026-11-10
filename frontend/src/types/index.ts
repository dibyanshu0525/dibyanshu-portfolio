export interface ProjectMetric {
  label: string;
  value: string;
}

export interface PersonaDetail {
  title: string;
  roleType: "Buyer Persona" | "Daily User";
  painPoint: string;
  solution: string;
  keyMetric: string;
}

export interface EnterpriseDocumentation {
  executiveSummary: {
    vision: string;
    marketContext: string;
    keyPillars: string[];
  };
  problemStatement: {
    challenge: string;
    operationalBottlenecks: string[];
    costOfInaction: string;
  };
  targetAudience: PersonaDetail[];
  valueProposition: {
    roiPercentage: string;
    timeToInsight: string;
    ticketReduction: string;
    tcoSummary: string;
    costComparison: { metric: string; traditional: string; dataPilot: string }[];
  };
  functionalRequirements: {
    coreCapabilities: { name: string; workflow: string; outcome: string }[];
    adminControls: string[];
    reportingAnalytics: string[];
    visualizationEngine: string[];
  };
  securityCompliance: {
    authentication: string[];
    accessControl: string[];
    dataProtection: string[];
    complianceStandards: string[];
    auditability: string[];
  };
  architectureNFRs: {
    layers: { name: string; component: string; tech: string; description: string }[];
    scalability: string[];
    reliability: string[];
    deploymentOptions: { model: string; suitableFor: string; description: string }[];
  };
  integrations: {
    identityProviders: string[];
    apisAndWebhooks: string[];
    ecosystemConnectors: string[];
  };
  operationsLifecycle: {
    implementationPhases: { phase: string; duration: string; deliverables: string }[];
    supportSLAs: { severity: string; responseTime: string; resolutionTime: string; target: string }[];
    changeManagement: string[];
  };
  traceWalkthrough?: {
    userPrompt: string;
    planGoal: string;
    tasks: { id: string; title: string; type: string; status: string; explanation: string }[];
    generatedSql: string;
    smartNarrative: string;
  };
}

export interface Project {
  slug: string;
  title: string;
  role: string;
  timeline: string;
  client?: string;
  category: string;
  summary: string;
  description: string;
  technologies: string[];
  metrics: { label: string; value: string }[];
  features: string[];
  challenges?: string[];
  architecture?: string[];
  enterpriseDoc?: EnterpriseDocumentation;
  live_url?: string;
  github_url?: string;
  featured: boolean;
  priority: number;
}

export interface BlogPost {
  id: string;
  title: string;
  link: string;
  pub_date: string;
  author: string;
  thumbnail?: string;
  excerpt: string;
  content?: string;
  categories: string[];
  reading_time_minutes: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  summary: string;
  bullets: string[];
  technologies: string[];
  badges: string[];
}

export interface CertificationItem {
  code: string;
  title: string;
  issuer: string;
  category: string;
  link?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  description: string;
  skills: { name: string; level: "Expert" | "Advanced" | "Proficient"; highlight?: boolean }[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  status: "success" | "error";
}
