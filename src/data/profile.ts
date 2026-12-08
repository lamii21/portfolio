/**
 * Profile — single source of truth for every fact that also appears on the
 * CV (public/resume.pdf), the GitHub profile README and LinkedIn.
 *
 * If one of those changes, change it here too so the four stay identical.
 */

export const availability = {
  short: "PFE internship · Feb 2027",
  long: "Available for a 6-month end-of-studies internship (PFE) from February 1, 2027",
  roles: ["AI Software Engineer", "Full-Stack Engineer", "Software Engineer"],
  workModes: "On-site · Hybrid",
  base: "Rabat, Morocco",
} as const;

export const pitch = {
  eyebrow: "AI Software Engineer · EMSI Rabat · Class of 2027",
  summary:
    "Fifth-year software engineering student. I build AI-integrated products end to end — the model, the API and the interface: computer vision, explainable AI and data pipelines.",
} as const;

/** The four numbers used on the CV, the GitHub README and LinkedIn. */
export const impact = [
  { value: "8 h → 4 min", label: "Weekly BOM cycle at Yazaki Morocco", detail: "FlowForge ETL replaced a manual Excel process" },
  { value: "0 / 270",     label: "Errors on the held-out test set",   detail: "Industrial Vision AI · steel defect detection" },
  { value: "26 ms",       label: "Per image, on CPU",                 detail: "Industrial Vision AI · MobileNetV2" },
  { value: "650",         label: "Automated tests",                   detail: "MeowVerse AI · 457 backend + 193 frontend" },
] as const;

export interface Experience {
  role: string;
  company: string;
  place?: string;
  period: string;
  points: string[];
  stack: string[];
  project?: string; // project id on this site
}

export const experience: Experience[] = [
  {
    role: "Freelance Full-Stack Developer",
    company: "Annassim2",
    place: "Rabat",
    period: "Nov 2025 – Sep 2026",
    points: [
      "Real-estate website in Next.js: dynamic listings with server-side rendering for SEO and search filters kept in the URL.",
      "Proposed and built ANNASSIM SMART RH as my end-of-year project (PFA, team of two): a SaaS HR platform for recruiting, leave and reviews.",
    ],
    stack: ["Next.js", "Spring Boot", "PostgreSQL"],
    project: "smart-rh",
  },
  {
    role: "Software Engineering Intern",
    company: "Yzy Digital Technologies",
    period: "Jul – Sep 2026",
    points: [
      "Built the Next.js (TypeScript) interfaces of OrderHub, a platform that centralizes orders from Shopify, WooCommerce, YouCan and Google Sheets stores.",
      "Express.js, Supabase and webhook integrations; order automation with Google Apps Script.",
    ],
    stack: ["Next.js", "TypeScript", "Express.js", "Supabase"],
    project: "orderhub",
  },
  {
    role: "Data Analyst Intern, Quality Department",
    company: "Yazaki Morocco",
    place: "Kénitra",
    period: "Jul – Aug 2025",
    points: [
      "Designed FlowForge ETL to replace a manual Excel process for bills of materials (BOM): weekly cycle cut from 8 h to under 4 min.",
      "Versioned master BOMs, automated part matching, role-based access and a full audit trail.",
    ],
    stack: ["FastAPI", "React", "PostgreSQL", "Pandas"],
    project: "flowforge-etl",
  },
];

export const education = [
  { title: "Engineering degree — Digital Development and Information Systems (DDSI)", org: "EMSI Rabat", period: "2022 – 2027" },
  { title: "Moroccan Baccalaureate, Mathematical Sciences A", org: "Lycée Palestine, Jorf El Melha", period: "2022" },
] as const;

export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  /** Shown on the CV as well. */
  onCv?: boolean;
  url?: string;
}

export const certifications: Certification[] = [
  { title: "Oracle Cloud Infrastructure Certified AI Foundations Associate", issuer: "Oracle", date: "Aug 2026", onCv: true },
  { title: "Microsoft DevOps Engineering Professional Certificate", issuer: "Microsoft · Coursera", date: "Oct 2026", onCv: true },
  { title: "Machine Learning with Python", issuer: "IBM · Coursera", date: "Jul 2026", onCv: true },
  { title: "Generative AI & AI for Machine Learning", issuer: "Microsoft" },
  { title: "Python for Data Science", issuer: "IBM · Coursera" },
  { title: "Google Project Management Professional Certificate", issuer: "Google · Coursera" },
  { title: "BPMN Process Management", issuer: "IBM · Coursera" },
];

/** Same groups and order as the CV "Skills" block. */
export const skills = [
  { group: "Languages",       items: ["Python", "TypeScript", "Java", "SQL", "C#"] },
  { group: "AI & ML",         items: ["PyTorch", "TensorFlow / Keras", "scikit-learn", "OpenCV", "Grad-CAM", "FAISS", "LLMs", "spaCy"] },
  { group: "Data",            items: ["Pandas", "Apache Spark", "Kafka", "Delta Lake", "GraphFrames", "MinIO"] },
  { group: "Backend & APIs",  items: ["FastAPI", "Django REST", "Spring Boot", "Express.js", "REST APIs", "Webhooks"] },
  { group: "Frontend & DBs",  items: ["React", "Next.js", "Tailwind CSS", "PostgreSQL", "MySQL", "MongoDB", "Supabase", "Redis"] },
  { group: "Tools & methods", items: ["Docker", "Git", "GitHub Actions", "Linux", "Agile / Scrum"] },
] as const;

export const languages = [
  { name: "Arabic",  level: "Native" },
  { name: "French",  level: "B2" },
  { name: "English", level: "B2" },
] as const;

/** Sections reachable from the star menu, in page order. */
export const sections = [
  { id: "hero",           label: "Home",           short: "Home" },
  { id: "impact",         label: "Impact",         short: "Impact" },
  { id: "work",           label: "Selected work",  short: "Work" },
  { id: "experience",     label: "Experience",     short: "Experience" },
  { id: "more-work",      label: "More projects",  short: "Projects" },
  { id: "story",          label: "About",          short: "About" },
  { id: "skills",         label: "Skills",         short: "Skills" },
  { id: "certifications", label: "Certifications", short: "Certifs" },
  { id: "messages",       label: "Kind words",     short: "Messages" },
  { id: "contact",        label: "Contact",        short: "Contact" },
] as const;
