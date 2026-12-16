export type TrackCategory = 'all' | 'fullstack' | 'python' | 'ai';

export interface ExperienceHighlight {
  track: Exclude<TrackCategory, 'all'>;
  text: string;
  metric?: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  roleTitle: string;
  period: string;
  locationType: string;
  summary: string;
  highlights: ExperienceHighlight[];
  stack: string[];
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'veraxium',
    company: 'Veraxium Technologies',
    roleTitle: 'MERN Stack, Python & AI Systems Developer',
    period: 'Mar 2024 – May 2026',
    locationType: 'Full-Time · Production Systems',
    summary:
      'Led end-to-end delivery across full-stack MERN applications, FastAPI/Flask microservices, real-time Computer Vision pipelines, and agentic RAG/LLM platforms.',
    highlights: [
      {
        track: 'fullstack',
        text: 'Architected scalable full-stack MERN applications with modular microservices patterns, delivering 10+ high-reliability production features.',
        metric: '+30% throughput',
      },
      {
        track: 'python',
        text: 'Built scalable Python REST APIs and backend microservices using FastAPI and Flask, cutting average response latency across core endpoints.',
        metric: '-25% latency',
      },
      {
        track: 'ai',
        text: 'Engineered Computer Vision & deep learning pipelines with OpenCV, YOLO, TensorFlow, and PyTorch processing 10K+ images and videos daily.',
        metric: '+18% accuracy',
      },
      {
        track: 'ai',
        text: 'Built RAG and multi-agent LLM workflows using LangChain, LangGraph, embeddings, and vector search—automating 60% of manual workflows.',
        metric: '-60% retrieval time',
      },
      {
        track: 'ai',
        text: 'Fine-tuned and deployed Hugging Face transformer models with OpenAI/Gemini integrations, improving inference latency across production workloads.',
        metric: '-35% inference latency',
      },
      {
        track: 'python',
        text: 'Containerized Python and AI inference services with Docker and Redis queues to reliably serve 20+ concurrent workloads.',
        metric: '20+ concurrent jobs',
      },
    ],
    stack: [
      'React.js',
      'Node.js',
      'FastAPI',
      'Flask',
      'LangGraph',
      'LangChain',
      'PyTorch',
      'YOLO',
      'OpenCV',
      'Redis',
      'Docker',
    ],
  },
  {
    id: 'shivomic',
    company: 'Shivomic Techlabs',
    roleTitle: 'MERN Stack & Python / ML Developer',
    period: 'Mar 2022 – Mar 2023',
    locationType: 'Full-Time · Application & ML Engineering',
    summary:
      'Built and shipped full-stack web products, reusable React component systems, Python REST APIs, and automated NLP/CV data pipelines.',
    highlights: [
      {
        track: 'fullstack',
        text: 'Built and deployed 5+ full-stack MERN applications with reusable React component systems, cutting feature delivery timelines and boosting UI efficiency.',
        metric: '-40% delivery time',
      },
      {
        track: 'python',
        text: 'Developed Python REST APIs using Flask and FastAPI alongside optimized SQL and MongoDB queries to accelerate backend data handling.',
        metric: '-30% processing time',
      },
      {
        track: 'ai',
        text: 'Built automated NumPy, Pandas, and Scikit-learn data pipelines plus NLP text classification workflows achieving 90%+ validation accuracy.',
        metric: '90%+ accuracy',
      },
      {
        track: 'ai',
        text: 'Engineered RAG document Q&A with embeddings across 10K+ documents and prompt guardrails that cut inconsistent LLM outputs by 35%.',
        metric: '+30% relevance',
      },
      {
        track: 'ai',
        text: 'Automated image-processing workflows using OpenCV and TensorFlow, eliminating 40% of manual visual analysis effort.',
        metric: '-40% manual effort',
      },
    ],
    stack: [
      'React.js',
      'Node.js',
      'MongoDB',
      'PostgreSQL',
      'Python',
      'FastAPI',
      'Flask',
      'Scikit-learn',
      'TensorFlow',
      'OpenCV',
      'LangChain',
    ],
  },
];
