// Production domain: canonical URL, share cards, robots.txt and sitemap.xml all use it.
export const siteUrl = "https://muhammadk.dev";

export const profile = {
  name: "Muhammad Khan",
  role: "Software Engineer",
  location: "Toronto, ON",
  email: "Muhammadlivee@icloud.com",
  github: "https://github.com/Muhmdk",
  linkedin: "https://www.linkedin.com/in/muhmdk",
  resume: "/Muhammad-Khan-Resume.pdf",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

export const focusAreas = [
  {
    title: "Backend services",
    text: "APIs and services in Python, Go and C#, with FastAPI, ASP.NET Core, PostgreSQL and Redis.",
  },
  {
    title: "AI agents and voice AI",
    text: "Agents that cite their sources and stay inside their tool and token budgets, and voice AI on self-hosted models.",
  },
  {
    title: "Reliability",
    text: "Tests and eval gates, canary releases with automatic rollback, provider failover and tracing.",
  },
];

export const experience = {
  dates: "Dec 2024 – Jun 2025",
  location: "Remote, Toronto",
  company: "Learning Mode AI",
  title: "Software Engineer Intern, AI and Backend",
  points: [
    "Built the Go backend for AI video Q&A, keeping each video's conversation in its own context.",
    "Cut LLM input-token spend about 33% by restructuring prompts for cache reuse, and added multi-provider failover on Amazon Bedrock.",
    "Raised transcription coverage 30% and cut errors 25% with a fault-tolerant AWS transcription pipeline.",
    "Made releases 40% faster with containerized CI/CD to AWS using GitHub Actions.",
  ],
};

export const education = {
  dates: "Graduated June 2026",
  degree: "Bachelor of Engineering (Honours), Computer Engineering",
  specialization: "Specialization in Software Engineering",
  school: "Toronto Metropolitan University",
  courses: "Intelligent Systems, Database Systems, Algorithms and Data Structures, Operating Systems, Software Testing and QA",
  certificate: "/Muhammad-Khan-Degree.pdf",
};

export const facts = [
  { label: "Based in", value: "Toronto, ON" },
  { label: "Degree", value: "B.Eng. (Hons) Computer Engineering, Software Engineering specialization" },
  { label: "School", value: "Toronto Metropolitan University" },
  { label: "Graduated", value: "June 2026" },
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", value: "github.com/Muhmdk", href: profile.github },
  { label: "LinkedIn", value: "linkedin.com/in/muhmdk", href: profile.linkedin },
];

// Skill bars in the Skills section. `level` is a percentage (0–100); edit freely.
export const skills = [
  { name: "Python", level: 90 },
  { name: "AI agents & RAG", level: 85 },
  { name: "SQL & PostgreSQL", level: 82 },
  { name: "TypeScript & JavaScript", level: 80 },
  { name: "C# / .NET", level: 80 },
  { name: "Cloud & DevOps (AWS, Docker, CI/CD)", level: 80 },
  { name: "Go", level: 78 },
  { name: "Java", level: 72 },
];

// Shown as one plain line under the skill bars.
export const otherTools = ["FastAPI", "LangGraph", "Pipecat", "Redis", "React", "Kubernetes", "Terraform"];

export type Project = {
  name: string;
  kind: string;
  year: string;
  description: string;
  points: string[];
  stack: string[];
  image?: { src: string; alt: string };
  links: { label: string; href: string }[];
  note?: string;
};

// The four projects on the résumé, in the résumé's order.
export const projects: Project[] = [
  {
    name: "AgentHub",
    kind: "AI agent releases",
    year: "2026",
    description: "A platform to test AI agents and release them safely.",
    points: [
      "5% canary releases with automatic rollback, covered by 366 tests.",
      "A RAG agent that cites its sources and declines when the evidence is thin.",
      "Releases gated on groundedness, tool-accuracy and data-leak evals, with human sign-off for production.",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL"],
    image: { src: "/work-agenthub.jpg", alt: "AgentHub progressive delivery screen with canary controls" },
    links: [
      { label: "Walkthrough", href: "https://muhmdk.github.io/AgentHub/" },
      { label: "Code", href: "https://github.com/Muhmdk/AgentHub" },
    ],
  },
  {
    name: "ElderTech",
    kind: "Voice AI",
    year: "2026",
    description: "Voice AI tech support for elders: it walks them through phone, TV and Wi-Fi fixes.",
    points: [
      "Runs on self-hosted speech and language models, so calls have no per-call AI cost.",
      "Scam guardrails: it never asks for money, gift cards, passwords or codes, even when pushed.",
      "Signed Twilio webhooks, short-lived tokens and a keypad fallback when speech isn't clear.",
    ],
    stack: ["Python", "Pipecat", "FastAPI", "Twilio"],
    image: { src: "/eldertech-cover.webp", alt: "Illustration of an older man on a landline phone" },
    links: [],
    note: "Private repository",
  },
  {
    name: "Tadabbur",
    kind: "Live captions",
    year: "2026",
    description: "Live English captions for Arabic sermons, on the projector and on phones in the room.",
    points: [
      "Matches quoted verses against all 6,236 in the Quran and shows a published translation, not a machine guess.",
      "A review tool lets volunteers fix translations before prayers; live captions show their edits.",
      "Fails over across 3 translation services when one is slow or down.",
    ],
    stack: ["Python", "FastAPI", "Redis", "React", "TypeScript"],
    image: { src: "/work-tadabbur.jpg", alt: "Tadabbur projector view showing an Arabic line and its English translation" },
    links: [{ label: "Code", href: "https://github.com/Muhmdk/Tadabbur" }],
  },
  {
    name: "SakinaAI",
    kind: "Student wellness",
    year: "2025–26",
    description:
      "A mental wellness app for students, built by a team of four. My part was the model and the API that serves it.",
    points: [
      "Curated 6.9K training dialogues from 22K in 3 public datasets, removing unsafe replies and duplicates.",
      "Fine-tuned Llama 3.1 8B with QLoRA, then quantized it to run on a low-cost self-hosted model.",
      "Built the ASP.NET Core API between app and model, with API keys, rate limits and 33 xUnit tests.",
    ],
    stack: ["Python", "Llama 3.1", "QLoRA", "ASP.NET Core"],
    links: [{ label: "Code", href: "https://github.com/Verifiedz/AI-Wellness-Platform" }],
  },
];

// Older projects, listed quietly under the featured work.
export const moreProjects = [
  {
    name: "AirOps AI",
    text: "Rule-based airline disruption simulator with an ASP.NET Core API and an Angular console.",
    href: "https://github.com/Muhmdk/AirOps-AI",
  },
  {
    name: "Air Traffic Control",
    text: "Course project in a team of four: Toronto Pearson air traffic simulated across Python services.",
    href: "https://github.com/Muhmdk/Air-Traffic-Control",
  },
  {
    name: "Parking Spot Detector",
    text: "YOLOv8 and OpenCV tool that marks parking spots as free or occupied.",
    href: "https://github.com/Muhmdk/Parking-Spot-Detector",
  },
];
