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
    text: "APIs and services in Go, C# and Python, backed by PostgreSQL, Redis and message queues.",
  },
  {
    title: "AI features",
    text: "LLM features that hold up in use: prompt caching, provider failover and safety tests before release.",
  },
  {
    title: "Shipping safely",
    text: "CI/CD, canary releases, tracing and alerts, so changes go out often and roll back cleanly.",
  },
];

export const experience = {
  dates: "Dec 2024 – Jun 2025",
  company: "Learning Mode AI",
  title: "Software Engineer Intern, AI & Backend",
  summary:
    "Built the Go service that answers questions about a video, with each video's chat kept in its own thread. Cut billed input tokens by about a third with prompt caching, added Amazon Bedrock failover, built an AWS Transcribe fallback that raised transcription coverage 30%, and set up Docker and GitHub Actions deploys that made releases 40% faster.",
};

export const education = {
  dates: "Graduated June 2026",
  degree: "Bachelor of Engineering (Honours), Computer Engineering",
  specialization: "Specialization in Software Engineering",
  school: "Toronto Metropolitan University",
  courses: "Machine Learning, Distributed Systems, Algorithms, Databases, Software Architecture",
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
  { name: "C# / .NET", level: 85 },
  { name: "AI & LLM integration", level: 85 },
  { name: "SQL & PostgreSQL", level: 82 },
  { name: "TypeScript & JavaScript", level: 80 },
  { name: "Cloud & DevOps (AWS, Docker, CI/CD)", level: 80 },
  { name: "Go", level: 78 },
  { name: "Java", level: 72 },
];

// Shown as one plain line under the skill bars.
export const otherTools = ["React", "Angular", "FastAPI", "Redis", "RabbitMQ", "Kubernetes", "Terraform", "OpenTelemetry", "YOLOv8"];

export type Project = {
  name: string;
  kind: string;
  year: string;
  description: string;
  stack: string[];
  image?: { src: string; alt: string };
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "AgentHub",
    kind: "AI agent operations",
    year: "2026",
    description:
      "A local-first control plane for AI agents: evaluation gates, policy checks, canary releases, tracing and automatic rollback.",
    stack: ["Python", "FastAPI", "PostgreSQL", "OpenTelemetry", "Terraform"],
    image: { src: "/work-agenthub.jpg", alt: "AgentHub progressive delivery screen with canary controls" },
    links: [
      { label: "Walkthrough", href: "https://muhmdk.github.io/AgentHub/" },
      { label: "Code", href: "https://github.com/Muhmdk/AgentHub" },
    ],
  },
  {
    name: "Tadabbur",
    kind: "Live captions",
    year: "2026",
    description:
      "Live English captions for the Arabic part of a Friday khutbah, streamed to the projector and to phones in the room.",
    stack: ["FastAPI", "Next.js", "Redis", "WebSockets", "Speechmatics"],
    image: { src: "/work-tadabbur.jpg", alt: "Tadabbur projector view showing an Arabic line and its English translation" },
    links: [{ label: "Code", href: "https://github.com/Muhmdk/Tadabbur" }],
  },
  {
    name: "AirOps AI",
    kind: "Airline operations",
    year: "2026",
    description:
      "An airline disruption and recovery platform. Shows how one delay spreads across flights, crews and passengers, then ranks recovery plans.",
    stack: ["C#", "ASP.NET Core", "Angular", "PostgreSQL", "SignalR"],
    links: [{ label: "Code", href: "https://github.com/Muhmdk/AirOps-AI" }],
  },
  {
    name: "SakinaAI",
    kind: "Student wellness",
    year: "2025–26",
    description:
      "A wellness app for students with journaling and a self-hosted AI chat, built by a team of four as six ASP.NET Core services.",
    stack: ["C#", "ASP.NET Core", "PostgreSQL", "Llama 3.1", "React Native"],
    links: [{ label: "Code", href: "https://github.com/Verifiedz/AI-Wellness-Platform" }],
  },
  {
    name: "Air Traffic Control",
    kind: "Distributed systems",
    year: "2026",
    description:
      "A group project simulating Toronto Pearson air traffic: seven Python services passing events over RabbitMQ, with a live map dashboard.",
    stack: ["Python", "RabbitMQ", "Redis", "PostgreSQL", "Docker"],
    links: [{ label: "Code", href: "https://github.com/Muhmdk/Air-Traffic-Control" }],
  },
  {
    name: "Parking Spot Detector",
    kind: "Computer vision",
    year: "2025",
    description:
      "Marks parking spots as empty or occupied with a YOLOv8 model trained on PKLot, on single images or live video.",
    stack: ["Python", "YOLOv8", "OpenCV"],
    links: [{ label: "Code", href: "https://github.com/Muhmdk/Parking-Spot-Detector" }],
  },
];
