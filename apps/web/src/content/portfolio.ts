export const profile = {
  name: "Kaushal Kumar",
  role: "Full-Stack Software Engineer",
  focus: "React · TypeScript · Python · GenAI",
  location: "Bengaluru, India",
  email: "fde.kaushal@gmail.com",
  phone: "+91 7970513448",
  linkedin: "https://linkedin.com/in/im-kaushal",
  github: "https://github.com/im-kaushal",
  tagline: "Read less. Learn more. Ship what matters.",
  summary:
    "Full-stack engineer with 3.5+ years shipping production web and mobile applications. I build React and TypeScript frontends, Python and FastAPI backends, and production GenAI systems with LLM agents, RAG, tool calling, guardrails and per-request cost tracking.",
};

export const metrics = [
  { value: "3.5+", label: "years shipping production software" },
  { value: "~57%", label: "Largest Contentful Paint reduction" },
  { value: "70%", label: "manual trade-matching QA effort cut" },
  { value: "180+", label: "UI and API defects resolved at Colina" },
];

export const experience = [
  {
    company: "HashedIn by Deloitte",
    title: "Software Engineer I",
    period: "Jul 2024 — Present",
    projects: [
      {
        name: "Incident Management Platform — Marriott International",
        period: "Mar 2026 — Nov 2026",
        stack: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "ServiceNow APIs", "LLM APIs", "RAG", "Tool Calling"],
        points: [
          "Built the platform from scratch across frontend and backend, turning stakeholder requirements into production incident workflows.",
          "Developed FastAPI endpoints integrating ServiceNow APIs with workflow-specific filtering and business logic.",
          "Added LLM-powered incident insights using RAG over a vector store, plus stakeholder suggestions and draft emails for user review.",
          "Built an AI agent chat interface that tracks and updates incidents through tool calling, with guardrails, prompt caching and token/cost tracking.",
          "Cut Largest Contentful Paint by about 57% through code splitting, lazy loading, dynamic imports and asset optimisation.",
        ],
      },
      {
        name: "Financial Trade-Settlement Application — Citi Bank",
        period: "Aug 2024 — Feb 2026",
        stack: ["Angular", "TypeScript", "RxJS", "Python", "Airflow", "Kafka", "Flink", "Helm", "Gherkin/BDD", "Harness"],
        points: [
          "Built an AI-assisted Python and React utility to auto-match inbound and outbound trades, cutting manual QA effort by 70%.",
          "Developed trade-settlement interfaces for large datasets, including bulk Excel processing in 1,000-row batches.",
          "Wrote Kafka producers and consumers and maintained Helm-deployed Airflow workflows.",
          "Migrated repositories from Bitbucket to GitHub and wrote BDD scenarios across component, template and integration levels.",
        ],
      },
    ],
  },
  {
    company: "Damco Solutions",
    title: "Software Engineer Trainee",
    period: "Jan 2023 — Feb 2024",
    projects: [
      {
        name: "Insurance Mobile Application — Colina Insurance",
        period: "Jul 2023 — Feb 2024",
        stack: ["React Native", "TypeScript", "Redux Toolkit", "Firebase", "JWT"],
        points: [
          "Built cross-platform insurance features with Firebase authentication, JWT and offline data sync.",
          "Contributed to App Store and Google Play releases.",
          "Resolved 180+ UI and REST API integration defects across development and UAT.",
        ],
      },
    ],
  },
];

export const skillGroups = [
  { title: "Frontend & Mobile", skills: ["React", "Angular", "React Native", "TypeScript", "JavaScript", "RxJS", "Redux Toolkit", "Tailwind CSS", "Performance Optimisation"] },
  { title: "Backend & Data", skills: ["Python", "FastAPI", "REST APIs", "PostgreSQL", "ServiceNow APIs", "Kafka", "Flink", "Airflow", "Firebase", "JWT"] },
  { title: "GenAI", skills: ["LLM APIs", "RAG", "Vector Databases", "AI Agents", "Tool Calling", "MCP", "LangGraph", "Guardrails", "Prompt Caching", "Cost Tracking"] },
  { title: "Cloud & Quality", skills: ["AWS EC2", "AWS S3", "AWS Lambda", "Helm", "Harness", "CI/CD", "Jasmine", "Karma", "Gherkin/BDD", "Code Reviews"] },
];

export const certifications = [
  { name: "Claude Certified Architect — Foundations", issuer: "Anthropic", date: "Jun 2026" },
  { name: "AWS Certified Developer — Associate", issuer: "Amazon Web Services", date: "Apr 2026" },
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "May 2025" },
];

export const awards = [
  { name: "Excellence Award — Deloitte", date: "Jun 2026", detail: "Owned incident-management features end to end through an on-time, client-appreciated release." },
  { name: "Excellence Award — Deloitte", date: "Jan 2026", detail: "Moved across frontend, backend and CI/CD to keep Citi deliveries on track while training 50+ interns in Angular." },
  { name: "Rising Star Award — HashedIn by Deloitte", date: "May 2025", detail: "AI-assisted trade-matching utility that cut manual QA effort by 70%." },
];
