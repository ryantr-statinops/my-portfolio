export const experiences = [
  {
    company: "MINI HIPPO",
    role: "Business Tools Developer",
    period: "Sep 2025 – Feb 2026",
    highlights: [
      "Architected custom CRM system on Google Sheets and Apps Script.",
      "Managed sales and operations pipeline for an 8-member team.",
      "Developed and managed sales dashboards, heatmaps, and commission tracking.",
      "Automated reporting workflows and data collection in Google Sheets.",
    ],
  },
  {
    company: "Ho Chi Minh City Statistics Office",
    role: "Statistical Survey Assistant",
    period: "Jan 2026 – May 2026",
    highlights: [
      "Conducted statistical data collection across municipal sectors.",
      "Assisted survey execution, sampling checks, and data handling.",
      "Processed and analyzed structured statistical databases.",
      "Analyzed and verified financial statement data reports.",
    ],
  },
] as const;

export const organizations = [
  {
    name: "HUB Network",
    role: "Startup Growth / HR",
    period: "Feb 2025 – May 2026",
  },
  {
    name: "Ton Duc Thang University Startup Club",
    role: "Member / Contributor",
    period: "2024 - Present",
  },
] as const;

export const focusAreas = [
  {
    title: "Backend Engineering",
    description: "APIs & robust distributed system architecture",
    tags: ["Python", "FastAPI", "Go", "Traefik", "REST", "System Design"],
  },
  {
    title: "Data Engineering",
    description: "Scalable data pipelines & database infrastructure",
    tags: ["PostgreSQL", "Data Pipelines", "Databases", "ETL", "Supabase"],
  },
  {
    title: "AI Infrastructure",
    description: "Harnesses, model orchestration & autonomous agents",
    tags: ["MCP", "AI Agents", "Model Routing", "Harnesses", "Dev Tooling"],
  },
  {
    title: "Infrastructure",
    description: "Containerization, networking & service orchestration",
    tags: ["Linux", "Docker", "Networking", "Service Orchestration", "CI/CD"],
  },
  {
    title: "Quantitative Analytics",
    description: "Statistical modeling & data-driven algorithmic research",
    tags: ["Statistical Modeling", "Quant Research", "Data Analysis", "Python"],
  },
  {
    title: "Statistics → Engineering",
    description: "Applying rigorous mathematical thinking to software",
    tags: ["Mathematical Statistics", "Probability", "Algorithms", "Optimization"],
  },
] as const;

export const aboutContacts = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ryan-tr/", external: true },
  { label: "GitHub", href: "https://github.com/ryantr-statinops", external: true },
  { label: "trankhang2856@gmail.com", href: "mailto:trankhang2856@gmail.com", external: false },
  { label: "0987 357 707", href: "tel:+84987357707", external: false },
] as const;
