export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'x';
}

export interface HeroMetric {
  value: string;
  label: string;
}

export interface Principle {
  title: string;
  description: string;
  tag: string;
}

export const profile = {
  name: 'Sai Harshith M',
  monogram: 'SH',
  role: 'Senior Full-Stack & AI Systems Engineer',
  tagline: 'MERN · Python/FastAPI · Real-Time WebRTC · Computer Vision & Agentic GenAI',
  availability: 'Available for Senior Full-Stack, AI/ML & GenAI Engineering Roles',
  location: 'India · Open to Remote & Hybrid',
  summary:
    'I architect production-grade full-stack applications, low-latency real-time platforms, and scalable AI systems—combining React/Next.js & Node.js microservices with FastAPI, Computer Vision, RAG pipelines, and multi-agent LLM orchestration.',
  email: 'harshith2752@gmail.com',
  phone: '+91 8978544414',
  formspreeEndpoint: 'https://formspree.io/f/myyqadqj',
  siteUrl: 'https://harshith014.github.io/astroPortfolio/',
  heroMetrics: [
    { value: '3+ yrs', label: 'Production Engineering' },
    { value: '50K+', label: 'Docs Indexed in RAG' },
    { value: '15K+/hr', label: 'CV Detection Events' },
    { value: '<200ms', label: 'Inference & API Latency' },
  ] satisfies HeroMetric[],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/Harshith014',
      handle: 'github.com/Harshith014',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/sai-harshith-m-4409b831a',
      handle: 'in/sai-harshith-m-4409b831a',
      icon: 'linkedin',
    },
    {
      label: 'X (Twitter)',
      href: 'https://x.com/Harshith2752M',
      handle: '@Harshith2752M',
      icon: 'x',
    },
  ] satisfies SocialLink[],
  principles: [
    {
      tag: '01 / Architecture',
      title: 'Modular Systems Over Quick Hacks',
      description:
        'Design clean service boundaries across React/Next.js frontends, Node.js/NestJS APIs, and containerized Python microservices so features scale without rewrites.',
    },
    {
      tag: '02 / Performance',
      title: 'Latency & Cost Discipline',
      description:
        'Treat milliseconds and token budgets as first-class constraints—using Redis caching, query tuning, async queues, and peer-to-peer WebRTC optimization.',
    },
    {
      tag: '03 / Applied AI',
      title: 'Production-Ready AI Workflows',
      description:
        'Move beyond toy demos to evaluated RAG pipelines, guardrailed LangGraph agents, and multi-stream YOLO/PyTorch vision services backed by Docker.',
    },
  ] satisfies Principle[],
} as const;
