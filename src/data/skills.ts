export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    description: 'Core programming languages for web, APIs, and AI services.',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python'],
  },
  {
    id: 'frontend',
    label: 'Frontend Architecture',
    description: 'Component systems, SSR/SSG frameworks, and predictable state management.',
    items: ['React.js', 'Next.js', 'Redux', 'Zustand', 'Context API', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    label: 'Backend & Microservices',
    description: 'High-throughput REST APIs, real-time servers, and modular service design.',
    items: [
      'Node.js',
      'Express.js',
      'Nest.js',
      'FastAPI',
      'Flask',
      'REST APIs',
      'Microservices Architecture',
    ],
  },
  {
    id: 'databases',
    label: 'Databases & Persistence',
    description: 'Relational, document, and vector-ready data modeling and query tuning.',
    items: ['MongoDB', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'ai-python',
    label: 'AI, Computer Vision & GenAI',
    description: 'Production RAG systems, multi-agent workflows, deep learning, and CV.',
    items: [
      'LangChain',
      'LangGraph',
      'RAG Pipelines',
      'LLMs',
      'Generative AI',
      'OpenAI',
      'Gemini',
      'Hugging Face',
      'PyTorch',
      'TensorFlow',
      'OpenCV',
      'Computer Vision',
      'NumPy',
      'Pandas',
      'Scikit-learn',
    ],
  },
  {
    id: 'tools-cloud',
    label: 'Cloud, DevOps & Tooling',
    description: 'Containerization, caching, real-time transport, and cloud infrastructure.',
    items: ['Docker', 'Redis', 'AWS', 'GCP', 'Azure', 'Prisma', 'Pusher', 'Git', 'Postman'],
  },
  {
    id: 'concepts',
    label: 'Engineering Foundations',
    description: 'Architectural patterns for reliability, speed, and scale.',
    items: [
      'Scalable Systems',
      'System Design',
      'Performance Optimization',
      'Real-Time Systems',
    ],
  },
];
