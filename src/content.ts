type Experience = {
  company: string
  role: string
  period: string
  location: string
  highlights: string[]
}

type Project = {
  name: string
  status: string
  summary: string
  technologies: string[]
  href: string
  linkLabel: string
}

export const profile = {
  name: 'Daniel Amayaenvbo',
  email: 'danoa.dev@gmail.com',
  github: 'https://github.com/danielamayaenvbo',
  linkedin: 'https://www.linkedin.com/in/amayaenvbo',
}

export const highlights = [
  { value: '27', label: 'MCP tools shipped for LLM agents at Bentley' },
  { value: '30%', label: 'Revenue lift from ML pricing at Starr Transit' },
  { value: '89%', label: 'mAP on campus-safety detection' },
]

export const experience: Experience[] = [
  {
    company: 'Bentley Systems',
    role: 'Software Engineer Co-op · OpenFlows AI Copilot Team',
    period: 'Mar 2026 — Sep 2026',
    location: 'Philadelphia, PA',
    highlights: [
      'Built 27 Model Context Protocol (MCP) tools giving LLM agents a reliable interface to query and act on engineering application data in a production C#/TypeScript codebase.',
      'Designed context-aware agentic workflows that cut hydraulic model setup from ~12 manual steps to a single prompt and automated multi-scenario analysis.',
      'Shipped AI copilot features for the OpenFlows platform in TypeScript and C#, from design through code review to release.',
    ],
  },
  {
    company: 'Starr Transit Inc.',
    role: 'Software Engineer Co-op · Starr AI Team',
    period: 'Mar 2025 — Sep 2025',
    location: 'Mercerville, NJ',
    highlights: [
      'Built a Python ML pricing engine behind a low-latency REST API; backtests showed a 30% corridor revenue lift.',
      'Trained a regression model on traffic, stop density, and historical data to predict arrival times, reducing missed ETAs by ~30% via a real-time Node.js service.',
    ],
  },
  {
    company: 'Drexel University',
    role: 'Teaching Assistant · CS 265 (Advanced C) & CS 180 (Intro to AI)',
    period: 'Sep 2025 — Present',
    location: 'Philadelphia, PA',
    highlights: [
      'Teach 80+ students weekly in labs and office hours on systems-level C: pointers, manual memory management, and debugging.',
      'Lead AI lab sections, including a hands-on Q-learning reinforcement learning lab.',
    ],
  },
]

export const projects: Project[] = [
  {
    name: 'MCP Execution Ledger',
    status: 'In development',
    summary:
      'A durable tool-execution gateway for AI-assisted operations, designed around idempotency, policy checks, explicit state transitions, and replayable evaluation traces.',
    technologies: ['C#', '.NET', 'PostgreSQL', 'MCP', 'OpenTelemetry'],
    href: 'https://github.com/danielamayaenvbo',
    linkLabel: 'Follow on GitHub',
  },
  {
    name: 'Protégé',
    status: 'Voice study tool',
    summary:
      'A browser-based study tool that listens while you teach and asks short clarifying questions, with live speech transcription, learner personas, LLM provider fallback, and offline evaluation.',
    technologies: ['TypeScript', 'Next.js', 'Zod', 'SQLite', 'Playwright'],
    href: 'https://github.com/danielamayaenvbo/protege',
    linkLabel: 'View repository',
  },
  {
    name: 'Fixed Income & Equity Market Monitor',
    status: 'Full-stack data',
    summary:
      'A monitor for US Treasury yields and ETF market data, with PostgreSQL time-series storage, data-quality tracking, FastAPI analytics and streaming APIs, and a React dashboard.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Docker'],
    href: 'https://github.com/danielamayaenvbo/fixed-income-equity-market-monitor',
    linkLabel: 'View repository',
  },
  {
    name: 'SnapGuard',
    status: 'Data protection',
    summary:
      'Ransomware detection for backup snapshots: a Go scanner flags signs of ransomware encryption and feeds a Python analysis pipeline, with stages that scale and fail independently.',
    technologies: ['Go', 'Python'],
    href: 'https://github.com/danielamayaenvbo/snapguard',
    linkLabel: 'View repository',
  },
  {
    name: 'Campus Safety CV Pipeline',
    status: 'Computer vision',
    summary:
      'Real-time campus-safety monitoring with YOLOv8 detection, restricted-zone alerts, and a logged analytics dashboard, evaluated at 89% mean average precision.',
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'Streamlit', 'SQLite'],
    href: 'https://github.com/danielamayaenvbo/Computer-Vision-for-Campus-Safety',
    linkLabel: 'View repository',
  },
]

export const skills = [
  {
    label: 'Languages',
    items: ['C#', 'Python', 'TypeScript', 'JavaScript', 'C++', 'C', 'Java', 'Go', 'SQL', 'Bash'],
  },
  {
    label: 'Systems & cloud',
    items: ['AWS', 'Docker', 'Linux', 'PostgreSQL', 'Node.js', 'REST', 'MCP', 'GitHub Actions'],
  },
  {
    label: 'ML & evaluation',
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'MLflow', 'OpenCV', 'LangChain', 'LLM evaluation'],
  },
]
