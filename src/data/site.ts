/**
 * Site configuration — single source of truth for all metadata,
 * navigation, and personal information.
 *
 * Update this file to change any personal details across the entire portfolio.
 */

export const siteConfig = {
  name: "Lamiae El Jabri",
  role: "AI Software Engineer",
  headline: "I build from both ends.",
  subHeadline: "The seams are where software breaks.",
  description:
    "Fifth-year software engineering student at EMSI Rabat building AI-integrated products end to end: computer vision, explainable AI and data pipelines. Available for a 6-month PFE internship from February 1, 2027 as an AI Software Engineer, Full-Stack Engineer or Software Engineer.",
  location: "Rabat, Morocco",
  school: "EMSI — École Marocaine des Sciences de l'Ingénieur",
  program: "DDSI — Développement Digital et Systèmes d'Informations",
  yearOfGraduation: "2027",
  availableFrom: "February 1, 2027",

  // ── URLs ────────────────────────────────────────────────────────────────────
  /** Update with deployed URL */
  url: "https://lamiae-eljabri.vercel.app",
  ogImage: "/og-image.jpg",
  resumePath: "/resume.pdf",

  // ── Contact ─────────────────────────────────────────────────────────────────
  email: "lamiaeeljabri00@gmail.com",
  phone: "+212 664 470 516",

  // ── Social ──────────────────────────────────────────────────────────────────
  links: {
    github: "https://github.com/lamii21",
    linkedin: "https://www.linkedin.com/in/lamiae-eljabri/",
  },

  // ── SEO ─────────────────────────────────────────────────────────────────────
  keywords: [
    "AI Software Engineer",
    "AI Engineer",
    "Software Engineer",
    "Full Stack Engineer",
    "Full Stack Developer",
    "Backend Developer",
    "React Developer",
    "Next.js Developer",
    "Python Developer",
    "Django Developer",
    "TypeScript Developer",
    "Machine Learning Engineer",
    "Computer Vision",
    "NLP Engineer",
    "OpenCV",
    "PyTorch",
    "FastAPI",
    "Apache Spark",
    "PFE internship",
    "Stage PFE",
    "Junior AI Engineer",
    "Junior Software Engineer",
    "Morocco",
    "Rabat",
    "EMSI",
    "DDSI",
  ],
} as const;

// ── Navigation ───────────────────────────────────────────────────────────────

export const navItems = [
  { label: "Work",           href: "#work"           },
  { label: "Experience",     href: "#experience"     },
  { label: "About",          href: "#story"          },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact",        href: "#contact"        },
] as const;
