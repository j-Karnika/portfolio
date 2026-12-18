export const navItems = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const socials = {
  email: "jayanthk02032000@gmail.com",
  github: "https://github.com/j-Karnika",
  linkedin: "https://linkedin.com/in/jayanthkarnika",
  location: "Hyderabad, India",
};

export const proofPoints = [
  { value: "500K", label: "production records supported" },
  { value: "99%", label: "cache hits in load testing" },
  { value: "49.8K", label: "search events observed" },
  { value: "0%", label: "failed k6 requests" },
];

export const skillGroups = [
  {
    index: "01",
    title: "Backend",
    note: "Services, APIs, auth",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "OAuth 2.0", "TypeScript"],
  },
  {
    index: "02",
    title: "Frontend",
    note: "Interfaces for real workflows",
    skills: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    index: "03",
    title: "Databases & Caching",
    note: "Data access and performance",
    skills: ["PostgreSQL", "Redis", "Supabase", "Upstash"],
  },
  {
    index: "04",
    title: "AI & Search",
    note: "Practical LLM integrations",
    skills: ["MCP", "FastMCP", "Google Vertex AI Search", "Coveo", "Groq", "LLM tool calling", "AI agents"],
  },
  {
    index: "05",
    title: "Cloud & DevOps",
    note: "Shipping and operating software",
    skills: ["Docker", "GitHub Actions", "AWS EC2", "Google Cloud Functions", "Vercel", "Render"],
  },
  {
    index: "06",
    title: "Languages",
    note: "Daily working tools",
    skills: ["JavaScript", "TypeScript", "Python", "SQL"],
  },
];

export const experience = {
  company: "ITD Tech",
  role: "Software Engineer",
  location: "Hyderabad, India",
  period: "November 2023 — Present",
  summary:
    "Building search systems, indexing pipelines, and production interfaces used by thousands of people across enterprise deployments.",
  impact: [
    { value: "500K", label: "records across production indexing deployments" },
    { value: "4,400", label: "unique users served by the search interface" },
    { value: "49.8K", label: "search events recorded from August to October 2026" },
    { value: "17.5K", label: "clicks recorded in the same reporting window" },
  ],
  bullets: [
    {
      title: "Indexing pipeline extensions",
      text: "Developed Python indexing-pipeline extensions that transform, enrich, and validate source data, supporting approximately 500,000 records across production deployments.",
    },
    {
      title: "Document-level authorization",
      text: "Implemented document-level authorization using JWT search tokens, ensuring users retrieve only authorized documents.",
    },
    {
      title: "Full-stack search architecture",
      text: "Architected a full-stack search application using Node.js, Express, Next.js, React, and Google Vertex AI Search.",
    },
    {
      title: "Server-side credential security",
      text: "Isolated OAuth access tokens inside a Python Google Cloud Function so credentials stay on the server side.",
    },
    {
      title: "Production search interface",
      text: "Worked on a production React/TypeScript search interface serving approximately 4,400 unique users, with 49,800 search events and 17,500 clicks recorded between August and October 2026.",
    },
    {
      title: "Team engineering practices",
      text: "Participated in peer code reviews within a 3+ engineer team, using review cycles to keep production changes reliable and maintainable.",
    },
  ],
};

export const urlProject = {
  title: "Full-Stack URL Shortener",
  kicker: "Performance, caching, deployment",
  description:
    "A full-stack URL shortening application for converting long URLs into shareable links and tracking engagement through click analytics.",
  stack: ["Node.js", "Express.js", "PostgreSQL", "Redis", "Next.js", "Docker", "GitHub Actions"],
  demo: "https://url-shortener-ui-beta.vercel.app/",
  frontendRepo: "https://github.com/j-Karnika/url-shortener-ui",
  backendRepo: "https://github.com/j-Karnika/url-shortener-backend",
  highlights: [
    "Built REST APIs using Node.js and Express with PostgreSQL as the primary database.",
    "Implemented Redis cache-aside caching for redirects, avoiding database lookups on cache hits.",
    "Used k6 to conduct load testing with 20 virtual users across three runs, with 0% failed requests.",
    "Recorded 2,893 verified click events in PostgreSQL.",
    "Containerized the application and automated image builds and deployment workflows with GitHub Actions and GitHub Container Registry.",
  ],
  metrics: [
    { value: 99, suffix: "%", label: "cache hits during load testing", decimals: 0 },
    { value: 2893, suffix: "", label: "verified click events in PostgreSQL", decimals: 0 },
    { value: 0, suffix: "%", label: "failed requests across k6 runs", decimals: 0 },
  ],
  latency: [
    { label: "Median latency", before: 1.22, after: 0.66, unit: "s" },
    { label: "p95 latency", before: 1.6, after: 0.69, unit: "s" },
  ],
};

export const mcpProject = {
  title: "MCP-Based DevOps Diagnostics Agent",
  kicker: "AI tooling with operational guardrails",
  description:
    "An MCP-based diagnostics server that lets an AI assistant retrieve production diagnostics and investigate application issues through structured, read-only tools.",
  stack: ["Python", "FastMCP", "MCP", "Claude Desktop", "PostgreSQL", "Redis"],
  repo: "https://github.com/j-Karnika/mcp-aiops-agent",
  highlights: [
    "Built a FastMCP server integrated with Claude Desktop.",
    "Implemented typed tools to retrieve Render application logs.",
    "Added diagnostic capabilities for PostgreSQL and Redis.",
    "Enabled AI agents to retrieve relevant technical information for root-cause analysis.",
    "Enforced read-only access at the tool layer to prevent unintended database or infrastructure mutations.",
  ],
};
