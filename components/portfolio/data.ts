// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change your content. No animation code here.
// ─────────────────────────────────────────────────────────────

export const NAME = 'Lavanya Kunche';
export const EMAIL = 'lavanyakunche23@gmail.com';
export const GITHUB = 'https://github.com/Lavanyakunche76';
export const LINKEDIN = 'https://www.linkedin.com/in/lavanya-kunche-033504368';

// Put a link to your CV here (Google Drive / hosted PDF) and a "Download CV" button appears.
// Leave as '' to hide it.
export const RESUME_URL = '';

// Shown in the hero badge. Edit to match your work-authorisation / availability.
export const AVAILABILITY = 'Open to opportunities · India · UK';

export type CoverKey = 'rag' | 'health' | 'agent' | 'agency' | 'food' | 'shop';

export type Project = {
  id: string;
  title: string;
  kicker: string;
  desc: string;
  roles: string[];
  stack: string[];
  live: string;
  code: string;
  cover: CoverKey;
  accent: string;
  // Optional: put a real screenshot in /public/images/projects/ and set it here
  // (e.g. '/images/projects/ragforge.png'). It replaces the animated cover.
  screenshot?: string;
};

export const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'RAGForge',
    kicker: 'Enterprise Document Intelligence Platform',
    desc: 'Retrieval-grounded application combining document processing, semantic search, vector retrieval and LLM generation — answers are tied back to the source documents.',
    roles: ['AI Engineer', 'Solution Engineer'],
    stack: ['Python', 'FastAPI', 'LangChain', 'ChromaDB'],
    live: 'https://ragforge-frontend.onrender.com',
    code: 'https://github.com/Lavanyakunche76/ragforge',
    cover: 'rag',
    accent: '#4D8BFF',
  },
  {
    id: '02',
    title: 'Health Insights Agent',
    kicker: 'AI-Powered Document Intelligence Application',
    desc: 'Combines document processing, NLP, retrieval and LLM-powered analysis to transform long-form health reports into structured, readable insights.',
    roles: ['AI Application Engineer', 'Full-Stack AI Developer'],
    stack: ['Python', 'FastAPI', 'LangChain'],
    live: 'https://health-insights-agent.onrender.com',
    code: 'https://github.com/Lavanyakunche76/Health-Insights-Agent',
    cover: 'health',
    accent: '#34D399',
  },
  {
    id: '03',
    title: 'AgentPilot Studio',
    kicker: 'Multi-Agent Workflow Automation Platform',
    desc: 'Multi-agent platform for task decomposition, specialised agents, tool calling and coordinated workflow execution.',
    roles: ['AI Systems Engineer', 'Agentic AI Developer'],
    stack: ['Python', 'AutoGen', 'FastAPI', 'Docker'],
    live: 'https://agentpilot-studio.onrender.com',
    code: 'https://github.com/Lavanyakunche76/AgentPilot-Studio',
    cover: 'agent',
    accent: '#A78BFA',
  },
  // ── More builds (descriptions below are short placeholders — edit to match the real projects) ──
  {
    id: '04',
    title: 'Agency AI Website',
    kicker: 'AI Agency Website',
    desc: 'A responsive, modern website for an AI agency, built full-stack and deployed live.',
    roles: ['Full-Stack Developer'],
    stack: ['React', 'Node.js', 'Tailwind CSS'],
    live: 'https://agency-ai-website.onrender.com',
    code: 'https://github.com/Lavanyakunche76/Agency-AI-Website',
    cover: 'agency',
    accent: '#FF7A59',
  },
  {
    id: '05',
    title: 'Food Delivery Menu',
    kicker: 'Food Ordering Interface',
    desc: 'A food menu and ordering interface with a clean browsing and cart experience.',
    roles: ['Full-Stack Developer'],
    stack: ['React', 'Node.js', 'REST APIs'],
    live: 'https://food-frontend-ijfb.onrender.com',
    code: 'https://github.com/Lavanyakunche76/Food-delivery-menu',
    cover: 'food',
    accent: '#FF5A4D',
  },
  {
    id: '06',
    title: 'E-Commerce Dashboard',
    kicker: 'Sales & Inventory Dashboard',
    desc: 'A dashboard for tracking store performance, with interactive charts and KPIs.',
    roles: ['Frontend Engineer'],
    stack: ['React', 'Charts', 'REST APIs'],
    live: 'https://ecommerce-lavanya.netlify.app/',
    code: 'https://github.com/Lavanyakunche76/ecommerce-dashboard',
    cover: 'shop',
    accent: '#38BDF8',
  },
];

export const CAPABILITIES = [
  {
    n: '01',
    title: 'Software Engineering',
    line: 'Reliable foundations.',
    desc: 'Backend services, APIs and full-stack applications — built to be tested, integrated and shipped.',
    chips: ['Python', 'FastAPI', 'REST APIs', 'SQL', 'Full-Stack Apps', 'Git', 'Testing'],
    glow: '#4D8BFF',
  },
  {
    n: '02',
    title: 'AI Engineering',
    line: 'AI that is actually usable.',
    desc: 'LLM applications, RAG pipelines and document intelligence — grounded, validated and wrapped in real interfaces.',
    chips: ['LLMs', 'RAG', 'Prompt Engineering', 'Embeddings', 'Document Intelligence', 'Evaluation'],
    glow: '#34D399',
  },
  {
    n: '03',
    title: 'Agentic Systems',
    line: 'Workflows that reason across steps.',
    desc: 'AI agents with tools, specialised roles and orchestration — decomposing a task and coordinating the work.',
    chips: ['AI Agents', 'Tool Calling', 'Multi-Agent', 'AutoGen', 'Task Decomposition', 'Automation'],
    glow: '#A78BFA',
  },
  {
    n: '04',
    title: 'Solution Engineering',
    line: 'From problem to delivery.',
    desc: 'Understanding a requirement and turning it into a working technical solution, end to end.',
    chips: ['Problem', 'Architecture', 'Implementation', 'Integration', 'Delivery'],
    glow: '#CFFF4A',
  },
];

export const EXPERIENCE = [
  {
    company: 'SmartBridge Pvt. Ltd.',
    role: 'AI Engineer Intern',
    where: 'Hyderabad',
    when: 'May 2025 – Jul 2025',
    summary: 'Worked on AI applications and LLM workflows using Python and FastAPI.',
    tags: ['AI applications', 'Python', 'FastAPI', 'LLM workflows'],
  },
  {
    company: 'Blackbucks Engineers',
    role: 'Backend Engineering Intern',
    where: 'Tirupati',
    when: 'May 2024 – Jul 2024',
    summary: 'Worked on backend services and APIs, including testing and application workflows.',
    tags: ['Backend services', 'APIs', 'Testing', 'Application workflows'],
  },
];

export const TECH_ROW_A = [
  'Python', 'FastAPI', 'LangChain', 'RAG', 'ChromaDB', 'AutoGen', 'LLMs', 'Prompt Engineering', 'Embeddings',
];
export const TECH_ROW_B = [
  'React', 'Next.js', 'Node.js', 'SQL', 'Docker', 'REST APIs', 'Git', 'Tailwind CSS', 'Testing',
];
