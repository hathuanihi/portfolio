import {
  web,
  backend,
  mobile,
  javascript,
  typescript,
  reactjs,
  next,
  tailwind,
  redux,
  nodejs,
  java,
  spring,
  docker,
  git,
  html,
  css,
  vite,
  monnes,
  metro,
  karafun,
  zentra,
  cellex,
} from "../assets";

export interface NavLink {
  id: string;
  title: string;
}

export interface CoreStrength {
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

export interface WorkExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  project: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "featured" | "academic";
  badge: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  icon?: string;
  iconBg?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillItem {
  name: string;
  icon?: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: SkillItem[];
}

export interface AchievementItem {
  year: string;
  title: string;
  organization: string;
  type: "award" | "leadership" | "certification";
}

export const profile = {
  name: "Phạm Hà Anh Thư",
  brand: "HATHU",
  role: "Fullstack Developer",
  focus: "Frontend & Production Web Applications",
  tagline:
    "Fullstack Developer focused on building fast, maintainable web applications with React, TypeScript, and Next.js — backed by reliable RESTful APIs and cloud workflows.",
  aboutSummary:
    "Final-year Software Engineering student at UIT with a year of production experience progressing from Frontend Intern to Fullstack Developer at NCCPLUS. I focus on clean UI architecture, seamless API integration, and delivering end-to-end features that scale.",
  email: "hathu20905@gmail.com",
  phone: "0945 771 705",
  dob: "20/09/2005",
  location: "Thủ Đức City, Hồ Chí Minh City",
  github: "https://github.com/hathuanihi",
  linkedin: "https://www.linkedin.com/in/hathuanihi",
  website: "https://hathu-portfolio.vercel.app/",
};

export const navLinks: NavLink[] = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "skills", title: "Skills" },
  { id: "education", title: "Education" },
  { id: "contact", title: "Contact" },
];

export const coreStrengths: CoreStrength[] = [
  {
    title: "Frontend Engineering",
    subtitle: "Primary Focus",
    description:
      "Production React, Next.js & TypeScript apps with Redux Toolkit, RTK Query, theming, i18n, and maintainable UI systems.",
    icon: web,
  },
  {
    title: "Backend & Cloud",
    subtitle: "Fullstack Delivery",
    description:
      "RESTful APIs and async services using FastAPI, NestJS & Spring Boot with PostgreSQL, Redis, Docker, and GCP workers.",
    icon: backend,
  },
  {
    title: "Cross-Platform & Teamwork",
    subtitle: "End-to-End Ownership",
    description:
      "Flutter & React Native experience alongside strong OOP/DSA fundamentals, component refactoring, and team leadership.",
    icon: mobile,
  },
];

export const workExperiences: WorkExperienceItem[] = [
  {
    id: "nccplus-fullstack",
    role: "Fullstack Developer",
    company: "NCCPLUS VIET NAM JSC",
    period: "03/2026 – 10/2026",
    project: "ST-XAutomation",
    summary:
      "Built web-based social media automation products spanning admin dashboards, async backend services, and cloud task workers.",
    highlights: [
      "Developed admin dashboards and frontend workflows for managing bot accounts and automation schedules.",
      "Implemented Google Cloud-based workers to execute automated interactions and background tasks reliably.",
      "Built FastAPI RESTful APIs, optimized async SQLAlchemy/PostgreSQL access, and benchmarked Docker worker resource usage.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "GCP",
      "Docker",
    ],
  },
  {
    id: "nccplus-intern",
    role: "Frontend Developer Intern",
    company: "NCCPLUS VIET NAM JSC",
    period: "10/2025 – 02/2026",
    project: "Mezon Top Board",
    summary:
      "Developed user-facing interfaces for the Mezon ecosystem app discovery platform, improving UX and frontend maintainability.",
    highlights: [
      "Shipped core discovery flows including search, multi-criteria filtering, pagination, and multilingual support.",
      "Implemented dark/light mode with dynamic themes and refactored legacy UI components for reusability.",
      "Integrated RESTful APIs and managed client/server state using Redux Toolkit and RTK Query.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Redux Toolkit",
      "RTK Query",
      "Ant Design",
      "SCSS",
    ],
    liveUrl: "https://top.mezon.ai/",
    githubUrl: "https://github.com/mezonai/mezon-top-board",
  },
];

export const projects: ProjectItem[] = [
  // Featured (Latest CV: Graduation Thesis + Production)
  {
    id: "green-mobility",
    title: "Green Mobility — Electric Ride-hailing Platform",
    category: "featured",
    badge: "Graduation Thesis",
    role: "Fullstack Developer",
    period: "09/2026 – Present",
    summary:
      "Cross-platform electric ride-hailing ecosystem uniting customer & driver mobile apps with a real-time operations portal.",
    highlights: [
      "Built the Next.js Web Admin portal for driver management, KYC verification, real-time trip monitoring, and fleet operations.",
      "Contributed to Flutter customer and driver mobile flows covering authentication, trip lifecycle, and payments.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Flutter",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    githubUrl: "https://github.com/hathuanihi/green-mobility",
  },
  {
    id: "st-xautomation",
    title: "ST-XAutomation",
    category: "featured",
    badge: "Production · NCCPLUS",
    role: "Fullstack Developer",
    period: "03/2026 – 10/2026",
    summary:
      "Social media automation platform for managing bot accounts and orchestrating background interaction workflows at scale.",
    highlights: [
      "Owned admin dashboard interfaces and FastAPI backend endpoints with optimized async PostgreSQL queries.",
      "Deployed GCP & Docker-based background workers with resource usage benchmarking.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "GCP",
      "Docker",
    ],
  },
  {
    id: "mezon-top-board",
    title: "Mezon Top Board",
    category: "featured",
    badge: "Production · NCCPLUS",
    role: "Frontend Developer",
    period: "10/2025 – 02/2026",
    summary:
      "Web directory for discovering, filtering, and managing applications across the Mezon ecosystem.",
    highlights: [
      "Built search, filtering, pagination, i18n, and dynamic dark/light theming with refactored Ant Design components.",
      "Managed API caching and application state cleanly with Redux Toolkit and RTK Query.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Redux Toolkit",
      "RTK Query",
      "Ant Design",
      "SCSS",
    ],
    liveUrl: "https://top.mezon.ai/",
    githubUrl: "https://github.com/mezonai/mezon-top-board",
  },

  // Academic / Course Projects (Concise highlights)
  {
    id: "cellex",
    title: "Cellex — Multi-Vendor E-Commerce Platform",
    category: "academic",
    badge: "Course Project",
    role: "Main Frontend Developer",
    period: "09/2025 – 06/2026",
    summary:
      "Multi-role e-commerce marketplace for customers, vendors, and admins featuring livestream shopping, AI chat, and personalized recommendations.",
    highlights: [
      "Built Customer, Vendor, and Admin portals with shopfront drag-and-drop theming, cart/checkout, orders, warranty, and Recharts analytics.",
      "Integrated ZegoCloud livestreaming, STOMP/WebSocket real-time chat, AI chat, and SVD++ ML recommendations backed by Spring Boot & FastAPI.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Redux Toolkit",
      "Ant Design",
      "Tailwind CSS",
      "Spring Boot",
      "FastAPI",
      "MongoDB",
    ],
    icon: cellex,
    iconBg: "#181d38",
    liveUrl: "https://cellex-uit.vercel.app",
    githubUrl: "https://github.com/cellex-webapp",
  },
  {
    id: "monnes",
    title: "Monnes — Savings Book Management",
    category: "academic",
    badge: "Course Project",
    role: "Team Lead (3 members)",
    period: "04/2025 – 06/2025",
    summary:
      "Fullstack web app for savings books, interest calculation, deposits/withdrawals, and analytics dashboards.",
    highlights: [
      "Designed MySQL schema and Spring Boot REST APIs for transaction and interest workflows.",
      "Built responsive admin & client interfaces with interactive analytics charts in Next.js.",
    ],
    technologies: ["Next.js", "TypeScript", "Spring Boot", "MySQL"],
    icon: monnes,
    iconBg: "#262040",
    githubUrl: "https://github.com/hathuanihi/MonNes_Web",
  },
  {
    id: "zentra",
    title: "Zentra — AI Expense Tracker",
    category: "academic",
    badge: "Course Project",
    role: "Team Lead (4 members)",
    period: "06/2025 – 07/2025",
    summary:
      "Cross-platform personal finance mobile app featuring AI monthly insights and automated invoice categorization.",
    highlights: [
      "Integrated Google Gemini API for monthly spending insights and a Python model for invoice image parsing.",
      "Built React Native tracking/analytics views backed by Node.js, Firebase, and Cloudinary.",
    ],
    technologies: ["React Native", "Node.js", "Python", "Gemini API", "Firebase"],
    icon: zentra,
    iconBg: "#262040",
    githubUrl: "https://github.com/savings-app-uit",
  },
  {
    id: "karafun",
    title: "KaraFun — AI-Scored Karaoke Platform",
    category: "academic",
    badge: "Course Project",
    role: "Main Frontend & UI/UX",
    period: "04/2025 – 06/2025",
    summary:
      "Cross-platform karaoke system with AI vocal scoring, performance-sharing forum, and role-based moderation.",
    highlights: [
      "Designed UI/UX and led frontend development for the Vite admin portal and React Native app features.",
      "Built role-based community forum and admin controls backed by Node.js and PostgreSQL.",
    ],
    technologies: ["Vite", "React Native", "TypeScript", "Node.js", "PostgreSQL"],
    icon: karafun,
    iconBg: "#ebe7f5",
    githubUrl: "https://github.com/manoke-uit",
  },
  {
    id: "metro",
    title: "Metro Ticket Booking App",
    category: "academic",
    badge: "Course Project",
    role: "Team Lead (4 members)",
    period: "04/2025 – 06/2025",
    summary:
      "Android app for urban metro ticketing, QR boarding validation, VNPay payments, and rider community updates.",
    highlights: [
      "Implemented role-based admin/client workflows with Firebase auth, realtime data, and notifications.",
      "Integrated QR ticket validation and VNPay gateway for end-to-end checkout.",
    ],
    technologies: ["Java", "Android XML", "Firebase", "VNPay"],
    icon: metro,
    iconBg: "#ebe7f5",
    githubUrl: "https://github.com/SangHq005/SE114_METRO_APP",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    description: "Core specialty — responsive interfaces, state management & design systems",
    items: [
      { name: "TypeScript", icon: typescript },
      { name: "JavaScript", icon: javascript },
      { name: "React", icon: reactjs },
      { name: "Next.js", icon: next },
      { name: "Redux Toolkit", icon: redux },
      { name: "Tailwind CSS", icon: tailwind },
      { name: "Vite", icon: vite },
      { name: "Ant Design" },
      { name: "SCSS" },
      { name: "HTML5", icon: html },
      { name: "CSS3", icon: css },
      { name: "Flutter" },
    ],
  },
  {
    category: "Backend & Database",
    description: "Scalable RESTful services, async processing & relational data modeling",
    items: [
      { name: "Python" },
      { name: "FastAPI" },
      { name: "Node.js", icon: nodejs },
      { name: "NestJS" },
      { name: "Java", icon: java },
      { name: "Spring Boot", icon: spring },
      { name: "RESTful APIs" },
      { name: "PostgreSQL" },
      { name: "Redis" },
      { name: "SQL" },
    ],
  },
  {
    category: "Cloud, Tools & CS Fundamentals",
    description: "Containerized deployments, cloud workers & software engineering foundations",
    items: [
      { name: "Docker", icon: docker },
      { name: "Google Cloud Platform" },
      { name: "Git & GitHub", icon: git },
      { name: "Linux" },
      { name: "OOP" },
      { name: "Data Structures & Algorithms" },
    ],
  },
];

export const educationInfo = {
  university: "University of Information Technology – VNU-HCM (UIT)",
  degree: "Bachelor of Engineering in Software Engineering",
  period: "2023 – 2027",
  graduation: "Expected Graduation: 2027",
  gpa: "8.74 / 10",
  languages: ["Vietnamese", "English"],
};

export const achievements: AchievementItem[] = [
  {
    year: "2025",
    title: "Excellent Academic & Personal Development Scholarship",
    organization: "UIT – VNU-HCM",
    type: "award",
  },
  {
    year: "2025",
    title: "Top 24 Student Leaders",
    organization: "UIT – VNU-HCM",
    type: "leadership",
  },
  {
    year: "2024 – 2025",
    title: "Vice President — LOSSLESS Art Club",
    organization: "UIT – VNU-HCM",
    type: "leadership",
  },
  {
    year: "2024",
    title: "Finalist — Innovative Startup Idea Contest",
    organization: "UIT – VNU-HCM",
    type: "award",
  },
  {
    year: "2022",
    title: "IELTS 6.0",
    organization: "English Proficiency Certification",
    type: "certification",
  },
  {
    year: "2021",
    title: "3rd Prize — Provincial Informatics Contest",
    organization: "Quang Ngai Province",
    type: "award",
  },
];

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/hathuanihi" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/hathuanihi" },
  { name: "Facebook", url: "https://www.facebook.com/hathuani" },
  { name: "Instagram", url: "https://www.instagram.com/hathuani_hi" },
  { name: "TikTok", url: "https://tiktok.com/@kekeuku" },
] as const;
