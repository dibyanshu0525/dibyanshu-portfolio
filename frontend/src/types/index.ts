export interface ProjectMetric {
  label: string;
  value: string;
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
