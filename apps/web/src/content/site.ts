export const site = {
  name: "Kaushal Kumar",
  callsign: "KK.FE",
  title: "Full-Stack Software Engineer · React, TypeScript & Python",
  headline:
    "Software Engineer I @ HashedIn by Deloitte, building full-stack web apps for Citi and Marriott",
  employer: "HashedIn by Deloitte",
  role: "Software Engineer",
  location: "Bengaluru, India",
  years: "3.5+",
  publicEmail: "heyyy.kaushal@gmail.com",
  phoneDisplay: "+91 7970513448",
  phoneTel: "+917970513448",
  whatsapp: "https://wa.me/917970513448",
  whatsappLinks: {
    general:
      "https://wa.me/917970513448?text=Hi%20Kaushal%2C%20saw%20your%20portfolio%20and%20wanted%20to%20say%20hello!",
    recruiter:
      "https://wa.me/917970513448?text=Hi%20Kaushal%2C%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20Senior%20Engineering%20role%20at%20%5BCompany%5D.",
    techChat:
      "https://wa.me/917970513448?text=Hi%20Kaushal%2C%20saw%20your%20work%20on%20virtualized%20data%20grids%20and%20wanted%20to%20connect%20regarding%20architecture.",
    coffee:
      "https://wa.me/917970513448?text=Hi%20Kaushal%2C%20loved%20your%20work%20and%20JavaScript%20guide!%20Would%20love%20to%20connect%20for%20a%20virtual%20coffee.",
  },
  nowStatus: {
    headline: "Engineering coordinator workflows @ Deloitte",
    exploring: "React 19 Server Actions & Micro-Frontend isolation",
    location: "Bengaluru, India (IST)",
  },
  instagram: "https://www.instagram.com/kausal.in",
  instagramHandle: "@kausal.in",
  linkedin: "https://www.linkedin.com/in/im-kaushal",
  github: "https://github.com/im-kaushal",
  portfolio: "https://kausal.in",
  resumeHref: "/Kaushal_Kumar_Resume.pdf",
  headshotSrc: "/kaushal-headshot.png",
  summary:
    "Full-stack Software Engineer with 3.5+ years building production web and mobile applications with React, Angular, TypeScript and Python/FastAPI. Built the Coordinator dashboard of Marriott's incident-management platform end to end, including LLM features, and cut manual QA effort on a Citi trade-settlement project by 70%.",
  openToWork: {
    headline: "Frontend & Mobile Engineering",
    detail: "Based in Bengaluru, India · Open for technical discussions & collaborations",
  },
  bookCall: {
    label: "Connect on WhatsApp",
    href: "https://wa.me/917970513448?text=Hi%20Kaushal%2C%20I%20came%20across%20your%20portfolio%20and%20wanted%20to%20connect.",
    hint: "WhatsApp · Instant connect",
  },
} as const;

export const nav = [
  { id: "overview", label: "Overview", href: "/#overview" },
  { id: "impact", label: "Impact", href: "/#impact" },
  { id: "kind-words", label: "Kind words", href: "/#kind-words" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "stack", label: "Skills", href: "/#stack" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export type CaseStudy = {
  slug: "marriott" | "citi" | "colina";
  code: string;
  client: string;
  title: string;
  blurb: string;
  stack: string[];
  outcomes: string[];
  architecture: string[];
  highlights: string[];
  role: string;
  period: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "marriott",
    code: "CASE-01",
    client: "Marriott International",
    title: "Incident Management Application: Coordinator Dashboard",
    blurb:
      "Built the Coordinator dashboard of a multi-role incident-management platform from scratch, across the React/TypeScript frontend and the Python/FastAPI backend, including LLM-powered insights and an AI agent chat.",
    stack: ["React.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "ServiceNow REST APIs", "LLM APIs", "RAG"],
    outcomes: [
      "Built the Coordinator dashboard from scratch, turning stakeholder requirements into production workflows.",
      "Cut Largest Contentful Paint from ~13–14 s to ~5.8 s with route-based code splitting, lazy loading, dynamic imports and asset optimization.",
      "Shipped AI Insights for SERs, parent SERs and SER stages using RAG over a vector store.",
      "Built an AI agent chat that tracks and updates incidents through ServiceNow using LLM tool calling.",
    ],
    architecture: [
      "React/TypeScript frontend on a Python/FastAPI backend with PostgreSQL.",
      "FastAPI REST endpoints integrating ServiceNow APIs with Coordinator-specific filtering and business logic.",
      "Contact Requester workflow that suggests stakeholders and drafts emails for the user to review before sending.",
      "Agent chat with guardrails, prompt caching and per-request token and cost tracking.",
    ],
    highlights: [
      "Built the Coordinator dashboard end to end, frontend and backend, within a multi-role incident-management platform.",
      "Integrated LLM features (RAG insights and a tool-calling agent) into production workflows, with guardrails and cost tracking.",
      "Brought LCP down from ~13–14 s to ~5.8 s. Recognised with a Deloitte Excellence Award (Jun 2026).",
    ],
    role: "Software Engineer I · Full-Stack",
    period: "Mar 2026 — Nov 2026",
  },
  {
    slug: "citi",
    code: "CASE-02",
    client: "Citi",
    title: "Financial Trade-Settlement Application",
    blurb:
      "Angular trade-settlement interfaces for large exchange and clearing-house datasets flowing through Kafka, plus pipeline, data and test-automation work around them.",
    stack: ["Angular", "TypeScript", "RxJS", "Python", "Airflow", "Apache Kafka", "Helm", "Harness", "OpenShift", "Gherkin/BDD"],
    outcomes: [
      "Built Angular interfaces handling hundreds of rows and columns, including bulk Excel processing in 1,000-row batches.",
      "Built an AI-assisted Python/React utility that auto-matches inbound and outbound trades, cutting manual QA effort by 70% (Rising Star Award).",
      "Migrated CI/CD from Bitbucket and Jenkins/TeamCity to GitHub with Harness and uDeploy across DEV and UAT.",
      "Led 2 production releases as the team's first owner and wrote the runbooks (Deloitte Excellence Award, Jan 2026).",
    ],
    architecture: [
      "Angular (TypeScript, RxJS) settlement screens on exchange and clearing-house data flowing through Kafka and Flink.",
      "Kafka producers and consumers, and Helm-deployed Python Airflow DAGs that I monitored and restarted.",
      "Gherkin BDD scenarios (component, template, integration) run by Harness post-deployment test hooks.",
      "CI/CD on GitHub, Harness and uDeploy, deployed to OpenShift.",
    ],
    highlights: [
      "Built Angular trade-settlement interfaces for large datasets, with bulk Excel processing in 1,000-row batches.",
      "Cut manual QA effort by 70% with an AI-assisted trade-matching utility (Rising Star Award, May 2025).",
      "Owned 2 production releases, wrote runbooks, and trained the team and 50+ interns.",
    ],
    role: "Software Engineer I · Frontend & Data Pipelines",
    period: "Aug 2024 — Feb 2026",
  },
  {
    slug: "colina",
    code: "CASE-03",
    client: "Colina Insurance",
    title: "Cross-Platform Insurance Mobile App",
    blurb:
      "React Native (TypeScript) features for a cross-platform insurance app, with Redux Toolkit, Firebase authentication, JWT and offline data sync.",
    stack: ["React Native", "TypeScript", "Redux Toolkit", "Firebase", "JWT Authentication"],
    outcomes: [
      "Built React Native features with Redux Toolkit, Firebase authentication, JWT and offline data sync.",
      "Contributed to the app's releases on the App Store and Google Play.",
      "Resolved 180+ UI and REST API integration defects across development and UAT.",
    ],
    architecture: [
      "Cross-platform React Native app in TypeScript with Redux Toolkit for state.",
      "Firebase authentication with JWT-secured REST APIs.",
      "Offline data sync so agents can keep working without a connection.",
    ],
    highlights: [
      "Built features for a cross-platform insurance app with offline data sync.",
      "Resolved 180+ UI and API integration defects across development and UAT.",
      "Contributed to App Store and Google Play releases.",
    ],
    role: "Software Engineer Trainee · Mobile",
    period: "Jul 2023 — Feb 2024",
  },
];

export type PersonalProject = {
  id: string;
  code: string;
  name: string;
  title: string;
  blurb: string;
  stack: string[];
  liveHref: string;
  repoHref: string;
};

export const personalProjects: PersonalProject[] = [
  {
    id: "huntai",
    code: "BUILD-01",
    name: "HuntAI",
    title: "Job Search Command Center",
    blurb:
      "Job search app for matching roles, tracking applications, and preparing application notes.",
    stack: ["TypeScript", "Node", "Vercel"],
    liveHref: "https://huntai-kappa.vercel.app",
    repoHref: "https://github.com/im-kaushal/HuntAI",
  },
  {
    id: "code-review-agent",
    code: "BUILD-02",
    name: "code-review-agent",
    title: "Pull Request Review Tool",
    blurb:
      "Reviews pull request diffs and surfaces security issues, test gaps, and common code-quality problems with inline feedback.",
    stack: ["TypeScript", "Node.js", "GitHub Actions", "LLM APIs"],
    liveHref: "https://github.com/im-kaushal/code-review-agent",
    repoHref: "https://github.com/im-kaushal/code-review-agent",
  },
  {
    id: "pdf-bot-web",
    code: "BUILD-03",
    name: "pdf-bot-web",
    title: "Conversational PDF Document Assistant",
    blurb:
      "Web-based interactive assistant for PDF documents featuring vector retrieval, contextual Q&A, multi-page summarization, citation tracing, and reactive client-side rendering.",
    stack: ["React", "TypeScript", "Tailwind CSS", "RAG Pipeline"],
    liveHref: "https://studio--pdf-chat-assistant-ld77i.us-central1.hosted.app/chat",
    repoHref: "https://github.com/im-kaushal/pdf-bot-web",
  },
  {
    id: "portfolio-site",
    code: "BUILD-04",
    name: "Engineering Portfolio",
    title: "High-Performance Portfolio & UI System",
    blurb:
      "Modern, accessible frontend engineering portfolio featuring custom interactive UI primitives, Lenis smooth scrolling, sub-second Vite production builds, and full mobile-first responsiveness.",
    stack: ["React 18", "TypeScript", "Tailwind CSS", "Lenis", "Vite", "Framer Motion"],
    liveHref: "https://kausal.in",
    repoHref: "https://github.com/im-kaushal/portfolio-site",
  },
];

export type Role = {
  id: string;
  org: string;
  title: string;
  dates: string;
  location?: string;
  clientBadge?: string;
  points: string[];
};

export const timeline: Role[] = [
  {
    id: "hashedin",
    org: "HashedIn by Deloitte",
    title: "Software Engineer I",
    dates: "Jul 2024 — Present",
    location: "Bengaluru, India",
    clientBadge: "Citi · Marriott",
    points: [
      "Marriott, incident-management application (Mar–Nov 2026): built the Coordinator dashboard from scratch across a React/TypeScript frontend and a Python/FastAPI + PostgreSQL backend.",
      "Added LLM features: RAG-based AI Insights, a Contact Requester workflow that drafts emails for review, and an agent chat that updates incidents through ServiceNow with tool calling.",
      "Cut Largest Contentful Paint from ~13–14 s to ~5.8 s with code splitting, lazy loading and asset optimization.",
      "Citi, trade-settlement application (Aug 2024–Feb 2026): built Angular interfaces for large datasets, Kafka producers/consumers and Airflow DAGs.",
      "Migrated CI/CD to GitHub with Harness and uDeploy, wrote Gherkin BDD suites, and built a trade-matching utility that cut manual QA effort by 70%.",
    ],
  },
  {
    id: "huntsjob",
    org: "HuntsJob",
    title: "Software Consultant",
    dates: "Mar 2024 — Jun 2024",
    location: "Remote",
    clientBadge: "React Native",
    points: [
      "Built the frontend of the HuntsJob React Native app for Android and iOS from Figma designs.",
      "Integrated push notifications with Firebase Cloud Messaging.",
      "Handled the Google Play Store release.",
      "Mentored 3 junior engineers on Redux Toolkit and mobile debugging.",
    ],
  },
  {
    id: "damco",
    org: "Damco Solutions",
    title: "Software Engineer Trainee",
    dates: "Jan 2023 — Feb 2024",
    location: "Noida, India",
    clientBadge: "Colina Insurance",
    points: [
      "Worked on 3 apps. The main one was Colina Insurance's mobile app (Jul 2023–Feb 2024), where I built React Native (TypeScript) features with Redux Toolkit, Firebase authentication, JWT and offline data sync.",
      "Contributed to releases on the App Store and Google Play.",
      "Resolved 180+ UI and REST API integration defects across development and UAT.",
      "Completed a five-month training programme in advanced JavaScript and React Native.",
    ],
  },
];

export const skillGroups = [
  {
    id: "frontend-mobile",
    label: "Frontend & Mobile",
    resumeCategory: true,
    items: [
      "React.js",
      "Angular",
      "React Native",
      "TypeScript",
      "JavaScript",
      "RxJS",
      "NgRx",
      "Redux Toolkit",
      "TanStack Query",
      "SCSS",
      "Tailwind CSS",
      "Responsive Design",
      "Performance Optimization",
      "WCAG Accessibility",
      "Webpack",
      "App/Play Store Releases",
    ],
  },
  {
    id: "state-backend",
    label: "Backend & APIs",
    resumeCategory: true,
    items: [
      "Python",
      "FastAPI",
      "REST APIs",
      "PostgreSQL",
      "ServiceNow Integration",
      "Airflow",
      "Apache Kafka",
      "JWT Authentication",
    ],
  },
  {
    id: "genai",
    label: "GenAI & LLM",
    resumeCategory: true,
    items: [
      "LLM APIs",
      "RAG",
      "Vector DBs",
      "Tool Calling",
      "AI Agents",
      "Prompt Caching",
      "Guardrails",
      "Ollama",
      "Claude Code",
      "Cursor",
    ],
  },
  {
    id: "cloud-devops",
    label: "Cloud, DevOps & Testing",
    resumeCategory: true,
    items: [
      "AWS (EC2, S3, Lambda)",
      "Docker",
      "Kubernetes",
      "OpenShift",
      "Helm",
      "Harness",
      "CI/CD",
      "Git",
      "ELK",
      "Splunk",
      "Jasmine",
      "Karma",
      "Gherkin/BDD",
      "Agile/Scrum",
    ],
  },
] as const;

export type Award = {
  id: string;
  title: string;
  org: string;
  date: string;
  note: string;
  metric?: string;
  official?: boolean;
};

export const awards: Award[] = [
  {
    id: "excellence-jun-2026",
    title: "Excellence Award",
    org: "Deloitte",
    date: "Jun 2026",
    note: "Owned the Marriott incident-management features end to end, from requirements and challenges to an on-time release. Appreciated by the client.",
    metric: "Marriott · End-to-end ownership",
    official: true,
  },
  {
    id: "excellence-jan-2026",
    title: "Excellence Award",
    org: "Deloitte",
    date: "Jan 2026",
    note: "Led 2 Citi production releases as the team's first owner, created the runbooks, and trained the team and 50+ interns.",
    metric: "Citi · Release ownership",
    official: true,
  },
  {
    id: "rising-star-deloitte",
    title: "Rising Star Award",
    org: "HashedIn by Deloitte",
    date: "May 2025",
    note: "Built an AI-assisted Python/React utility that auto-matches Citi inbound and outbound trades, cutting manual QA effort by 70%.",
    metric: "−70% manual QA effort",
    official: true,
  },
];

export type Cert = {
  id: string;
  code: string;
  title: string;
  issuer: string;
  date: string;
  href: string;
};

export const certs: Cert[] = [
  {
    id: "claude-dev",
    code: "CCDV-F",
    title: "Claude Certified Developer — Foundations",
    issuer: "Anthropic",
    date: "Sep 2026",
    href: "https://www.credly.com/org/anthropic",
  },
  {
    id: "claude-arch",
    code: "CCA-F",
    title: "Claude Certified Architect — Foundations",
    issuer: "Anthropic",
    date: "Jun 2026",
    href: "https://www.credly.com/badges/3eb3db48-57ca-460b-95b8-276e3cbad8a5/public_url",
  },
  {
    id: "dva",
    code: "DVA",
    title: "AWS Certified Developer — Associate",
    issuer: "Amazon Web Services",
    date: "Apr 2026",
    href: "https://cp.certmetrics.com/amazon/en/public/verify/credential/e06c1f6d26b042a486b99c2dfc02935e",
  },
  {
    id: "ccp",
    code: "CCP",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "May 2025",
    href: "https://cp.certmetrics.com/amazon/en/public/verify/credential/2d2646378b4a40ac9d80121ce6009059",
  },
  {
    id: "jss",
    code: "JSSEC",
    title: "JavaScript Security Specialization",
    issuer: "Coursera · Infosec",
    date: "Mar 2025",
    href: "https://www.coursera.org/account/accomplishments/specialization/B3F5X2CVYUG6",
  },
];

export type LearningCert = {
  title: string;
  issuer: string;
  href?: string;
};

const linkedInCertsUrl =
  "https://www.linkedin.com/in/im-kaushal/details/certifications/";

export const learningCerts: LearningCert[] = [
  {
    title: "TypeScript Essential Training",
    issuer: "LinkedIn Learning",
    href: linkedInCertsUrl,
  },
  {
    title: "Become a React Native Developer",
    issuer: "LinkedIn Learning",
    href: linkedInCertsUrl,
  },
  {
    title: "Java Full-Stack",
    issuer: "Certification",
    href: "https://drive.google.com/file/d/1IYyMNcewy_oAE8xdrSD2rvweyCfJIkIm/view",
  },
  {
    title: "Search Engine Optimization",
    issuer: "LinkedIn Learning",
    href: linkedInCertsUrl,
  },
  {
    title: "Git & GitHub",
    issuer: "LinkedIn Learning",
    href: linkedInCertsUrl,
  },
  {
    title: "SQL",
    issuer: "LinkedIn Learning",
    href: linkedInCertsUrl,
  },
];

export type KindWord = {
  id: string;
  channel: string;
  source: string;
  quote: string;
  letterSrc?: string;
  letterAlt?: string;
  variant?: "featured" | "highlight";
};

export const kindWords = {
  intro:
    "What managers, delivery leads and client stakeholders said after working with me.",
  items: [
    {
      id: "coordinator-leads",
      channel: "CH.01",
      source: "Himanshu Mahajan & Amit Bhavikatti · Engineering Leads, Marriott project @ HashedIn by Deloitte",
      variant: "featured",
      quote:
        "Kaushal has demonstrated outstanding ownership and impact on the frontend track, playing an instrumental role in building the enterprise coordinator flow. He consistently drove the work end-to-end, collaborated closely with stakeholders and relevant developers, and ensured alignment across teams to keep delivery on track. His proactive communication, accountability, and ability to translate requirements into a solid, user-focused implementation were critical to the success of this effort.",
    },
    {
      id: "citi-manager",
      channel: "CH.02",
      source: "Engineering Manager Review · Citi engagement",
      variant: "featured",
      quote:
        "Thank you for your contributions towards the success of the organisation. Your continuous efforts on ensuring we stay on track with the project goals have helped the client immensely.",
    },
    {
      id: "citi-overall",
      channel: "CH.03",
      source: "Delivery Leadership Review · Citi engagement",
      variant: "featured",
      quote:
        "Kaushal has consistently demonstrated outstanding performance above role expectations. With an impressive ability to adapt, self-learn, and add value across multiple business streams, he delivered reliably even under challenging circumstances. His initiative in taking on new domains, dedication to high-quality output, and positive influence on teams are strong indicators of potential for higher responsibility and leadership. Kaushal serves as a role model for resilience, technical depth, and cross-functional teamwork.",
    },
    {
      id: "citi-delivery",
      channel: "HL.01",
      source: "Delivery & Process Review · Citi engagement",
      variant: "highlight",
      quote:
        "Consistently delivered on commitments across frontend and backend on core derivative, brokerage, and clearing interfaces with minimal onboarding time.",
    },
    {
      id: "citi-communication",
      channel: "HL.02",
      source: "Business Communication Review · Citi engagement",
      variant: "highlight",
      quote:
        "Provided thorough written updates and regular client and stakeholder meetings; bridged QA, frontend, backend, and clients.",
    },
    {
      id: "citi-leadership",
      channel: "HL.03",
      source: "Engineering Leadership Review · Citi engagement",
      variant: "highlight",
      quote:
        "Volunteered for challenging assignments including backend and DevOps; mentored 10+ developers on setup and tooling.",
    },
    {
      id: "spot-award",
      channel: "CH.04",
      source: "Deloitte Spot Award letter",
      variant: "featured",
      quote:
        "Being a FrontEnd developer who had recently joined, Kaushal takes initiative in BE activities too - and participated in developing a BE utility code, which reduced the manual Testing efforts by 60%, leading to appreciation from client side.",
      letterSrc: "/deloitte-spot-award-letter.png",
      letterAlt:
        "Deloitte Spot Award letter recognizing Kaushal Kumar for frontend initiative and a backend utility that cut manual testing effort by 60 percent. The award value on the letter is redacted.",
    },
  ] satisfies KindWord[],
} as const;

/** 2026 annual review (HashedIn by Deloitte), written by delivery leads after the Marriott coordinator release. */
export const annualReview = {
  title: "2026 annual review",
  context: "Manager & delivery-lead feedback · Marriott incident-management project",
  overall: "Above",
  summary:
    "Kaushal is a dependable, high-performing engineer who delivers under pressure and communicates well across teams. He is ready to take on greater scope.",
  summarySource: "Overall manager assessment",
  pillars: [
    {
      id: "delivery",
      label: "Delivery & process",
      rating: "Above",
      quote:
        "Consistently delivered features, bug fixes, migrations, and testing across multiple workstreams while sustaining sprint velocity. During the 9/30 release he showed exceptional accountability and urgency, resolving critical issues under tight timelines. He single-handedly delivered the Coordinator persona on the front end.",
    },
    {
      id: "communication",
      label: "Business communication",
      rating: "Above",
      quote:
        "Communicates clearly and proactively, and escalates blockers with actionable context. He coordinates well with Design, Backend, QA, and DevOps and contributes to stakeholder demos.",
    },
    {
      id: "expertise",
      label: "Role expertise",
      rating: "Above",
      quote:
        "Shows growing technical depth. He independently resolved performance issues, created reusable component patterns, and advanced test coverage. He picks up new tools quickly and pursues certifications on his own initiative.",
    },
    {
      id: "leadership",
      label: "Leadership & org contribution",
      rating: "Meets Above",
      quote:
        "Created the team's frontend standards document and contributed to organisation-level talent evaluation while keeping up his delivery commitments. He also completed three certifications.",
    },
  ],
} as const;

export type EducationEntry = {
  id: string;
  school: string;
  degree: string;
  period: string;
  score?: string;
  notes?: string;
};

export const educationHistory: EducationEntry[] = [
  {
    id: "lpu",
    school: "Lovely Professional University",
    degree: "Bachelor of Technology (B.Tech) · Computer Science & Engineering",
    period: "2019 — 2023",
    score: "7.61 CGPA",
    notes: "Core disciplines: Algorithms, Data Structures, Mobile & Web Architecture, Operating Systems, Database Management Systems.",
  },
  {
    id: "bseb",
    school: "Bihar School Examination Board",
    degree: "Higher Secondary (10+2) · Science (PCM)",
    period: "2016 — 2018",
    score: "73.8%",
    notes: "Foundation in science, advanced mathematics, and analytical problem-solving.",
  },
  {
    id: "svm",
    school: "Sarashwati Vidya Mandir",
    degree: "Secondary School Certificate (Xth, CBSE)",
    period: "2015 — 2016",
    score: "10 CGPA",
    notes: "Matriculation with academic excellence in mathematics and foundational sciences.",
  },
];

export const languages = [
  { language: "Hindi", proficiency: "Native or Bilingual Proficiency" },
  { language: "English", proficiency: "Full Professional Proficiency" },
] as const;

export const education = educationHistory[0];
