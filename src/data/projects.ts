export type ProjectTrack = 'all' | 'fullstack' | 'ai' | 'realtime';

export interface FlagshipProject {
  id: string;
  title: string;
  subtitle: string;
  classification: string;
  tracks: Exclude<ProjectTrack, 'all'>[];
  summary: string;
  architecture: string;
  features: string[];
  metrics: string[];
  stack: string[];
}

export interface PublicProject {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
}

export const flagshipProjects: FlagshipProject[] = [
  {
    id: 'nexus-core',
    title: 'Nexus Core',
    subtitle: 'Multi-Tenant AI & Real-Time Operations Platform',
    classification: 'Confidential · Enterprise Production',
    tracks: ['fullstack', 'ai', 'realtime'],
    summary:
      'Multi-tenant MERN SaaS unifying real-time team collaboration, workplace safety Computer Vision, voice interaction, and containerized agentic RAG workflows.',
    architecture:
      'Tenant-isolated MERN backend paired with Socket.IO + WebRTC signaling, Redis-backed event orchestration, and Dockerized YOLO/TensorFlow & RAG microservices.',
    features: [
      'Built multi-tenant MERN application architecture supporting isolated organizational workflows at scale.',
      'Engineered real-time chat and peer-to-peer video communication using Socket.IO, WebSockets, and WebRTC.',
      'Developed workplace safety and health monitoring pipelines with YOLO, OpenCV, and TensorFlow.',
      'Implemented voice-to-text and text-to-speech modules for hands-free operational interaction.',
      'Integrated RAG pipelines and agentic AI workflows backed by Redis and Docker.',
    ],
    metrics: ['Multi-Tenant SaaS', 'Real-Time Video + Chat', 'Containerized AI'],
    stack: [
      'MERN',
      'Socket.IO',
      'WebRTC',
      'YOLO',
      'TensorFlow',
      'OpenCV',
      'RAG',
      'Redis',
      'Docker',
    ],
  },
  {
    id: 'cortex-ai',
    title: 'CortexAI',
    subtitle: 'Enterprise RAG & Agentic Intelligence Platform',
    classification: 'Confidential · Enterprise Production',
    tracks: ['ai'],
    summary:
      'High-throughput enterprise RAG and multi-agent reasoning platform indexing 50K+ documents with hybrid semantic retrieval, reranking, and automated LLM evaluation.',
    architecture:
      'FastAPI async ingestion workers processing multi-format documents into PostgreSQL/vector stores with Redis caching, LangGraph agent state machines, and fine-tuned Hugging Face transformers.',
    features: [
      'Built enterprise RAG search and intelligent querying across 50K+ multi-format documents.',
      'Developed autonomous multi-agent retrieval, reasoning, and tool-execution workflows via LangGraph.',
      'Implemented semantic + hybrid retrieval, embeddings, and reranking backed by PostgreSQL and Redis.',
      'Fine-tuned transformer models for domain-specific NLP and built automated groundedness/relevance eval pipelines.',
      'Containerized FastAPI inference services with Docker to handle 20+ concurrent requests reliably.',
    ],
    metrics: ['50K+ Docs', '-45% Retrieval Latency', '+16% Eval Accuracy', '1K+ Docs/hr'],
    stack: [
      'Python',
      'FastAPI',
      'LangGraph',
      'RAG',
      'PyTorch',
      'Hugging Face',
      'PostgreSQL',
      'Redis',
      'Docker',
    ],
  },
  {
    id: 'vision-guard',
    title: 'VisionGuard',
    subtitle: 'Real-Time Multi-Stream AI Video Analytics',
    classification: 'Confidential · Enterprise Production',
    tracks: ['ai', 'realtime'],
    summary:
      'Asynchronous Computer Vision platform running YOLO, PyTorch, and TensorFlow inference across concurrent video streams with non-blocking Redis event queues.',
    architecture:
      'Async frame-sampling workers in Python/OpenCV feeding FastAPI inference microservices and Redis event queues to sustain sub-200ms responses under heavy stream load.',
    features: [
      'Built real-time object and anomaly detection pipelines using OpenCV, YOLO, PyTorch, and TensorFlow.',
      'Engineered asynchronous multi-stream video preprocessing that cut CPU utilization by 32%.',
      'Designed FastAPI inference services maintaining sub-200ms average response times at scale.',
      'Implemented Redis queues handling 15K+ detection events/hour without blocking model inference.',
      'Automated real-time visual alerts and analytics dashboards, cutting manual review effort by 70%.',
    ],
    metrics: ['15K+ Events/hr', '<200ms Response', '-32% CPU Usage', '-70% Manual Review'],
    stack: ['Python', 'OpenCV', 'YOLO', 'PyTorch', 'TensorFlow', 'FastAPI', 'Redis'],
  },
  {
    id: 'neura-flow',
    title: 'NeuraFlow',
    subtitle: 'Multimodal Generative AI Engine & Copilot',
    classification: 'Confidential · Enterprise Production',
    tracks: ['ai'],
    summary:
      'Multimodal GenAI copilot combining OpenAI, Gemini, Hugging Face, OCR, and Computer Vision with tool-calling agents and cost-saving response caching.',
    architecture:
      'FastAPI orchestration layer routing text, image, and OCR payloads across multimodal model providers with LangChain tool calling, structured JSON outputs, and Redis semantic caching.',
    features: [
      'Architected multimodal AI pipelines unifying LLMs, OCR, image understanding, and RAG memory.',
      'Integrated OpenAI, Gemini, and Hugging Face models with structured output guarantees.',
      'Implemented LangChain tool-calling agents for multi-step enterprise task automation.',
      'Engineered FastAPI microservices with Redis queues and response caching, cutting LLM costs by 30%.',
      'Optimized asynchronous inference pipelines to boost concurrent AI request handling by 40%.',
    ],
    metrics: ['-30% LLM Cost', '+40% Concurrency', 'Multimodal OCR + RAG'],
    stack: [
      'Python',
      'FastAPI',
      'OpenAI',
      'Gemini',
      'Hugging Face',
      'LangChain',
      'OpenCV',
      'Redis',
      'Docker',
    ],
  },
  {
    id: 'agent-sphere',
    title: 'AgentSphere',
    subtitle: 'Autonomous Multi-Agent Workflow Engine',
    classification: 'Confidential · Enterprise Production',
    tracks: ['ai'],
    summary:
      'Production multi-agent planning and execution engine enabling LLMs to coordinate tool calls across APIs, databases, and enterprise systems with memory and guardrails.',
    architecture:
      'LangGraph state-graph orchestrator with Redis-backed episodic & embedding memory, async worker execution, and prompt guardrail validators.',
    features: [
      'Built autonomous multi-agent planning and execution graphs using LangGraph and LangChain.',
      'Implemented secure tool-calling integrations across internal APIs, databases, and enterprise tools.',
      'Developed persistent agent memory using Redis and embeddings, improving task continuity by 40%.',
      'Engineered structured prompts and output guardrails that reduced hallucinations by 35%.',
      'Optimized asynchronous agent scheduling to increase overall workflow throughput by 40%.',
    ],
    metrics: ['+40% Continuity', '-35% Hallucinations', '+40% Throughput'],
    stack: ['Python', 'LangGraph', 'LangChain', 'OpenAI', 'Gemini', 'Redis'],
  },
  {
    id: 'vision-guide',
    title: 'VisionGuide',
    subtitle: 'Real-Time WebRTC Expert Guidance Platform',
    classification: 'Confidential · Enterprise Production',
    tracks: ['fullstack', 'realtime'],
    summary:
      'Low-latency peer-to-peer video communication and live interactive annotation platform enabling remote expert guidance across desktop and mobile devices.',
    architecture:
      'React.js WebRTC client with synchronized canvas overlay paired with a horizontally scalable Node.js, Socket.IO, and Redis Pub/Sub signaling cluster.',
    features: [
      'Built low-latency real-time video sessions using WebRTC peer-to-peer media streams.',
      'Implemented live canvas annotation overlays for interactive step-by-step expert guidance.',
      'Designed scalable WebSocket signaling architecture using Socket.IO and Redis adapter.',
      'Optimized P2P bitrate adaptation and ICE negotiation to improve stability and reduce bandwidth usage.',
      'Crafted a responsive cross-device React.js interface tailored for field and desktop users.',
    ],
    metrics: ['P2P WebRTC', 'Live Canvas Annotations', 'Redis Signaling'],
    stack: ['React.js', 'Node.js', 'WebRTC', 'Socket.IO', 'Redis'],
  },
  {
    id: 'chatmos',
    title: 'Chatmos',
    subtitle: 'Low-Latency Real-Time Messaging Platform',
    classification: 'Confidential · Enterprise Production',
    tracks: ['fullstack', 'realtime'],
    summary:
      'Scalable real-time messaging platform featuring JWT-secured sessions, media sharing, instant notifications, and tuned socket event pipelines.',
    architecture:
      'React.js client communicating over authenticated Socket.IO channels with a Node.js + MongoDB persistence tier indexed for rapid message history retrieval.',
    features: [
      'Engineered bi-directional real-time messaging rooms and presence indicators with Socket.IO.',
      'Implemented JWT-based authentication and socket middleware for secure user sessions.',
      'Integrated rich media sharing and real-time notification workflows.',
      'Optimized socket event batching and room routing to minimize latency under load.',
      'Designed REST and persistence APIs in Node.js and MongoDB for fast message storage and pagination.',
    ],
    metrics: ['JWT Auth', 'Low-Latency Sockets', 'Indexed Persistence'],
    stack: ['React.js', 'Node.js', 'MongoDB', 'Socket.IO'],
  },
];

export const publicProjects: PublicProject[] = [
  {
    id: 'affame',
    title: 'Affame',
    summary:
      'Full-stack MERN food ordering platform with role-based authorization, cart state via Context API, Stripe payment processing, and an admin dashboard for menu and order management.',
    stack: ['React', 'Node.js', 'MongoDB', 'Express', 'MUI', 'Stripe', 'Context API'],
    liveUrl: 'https://food-order-five-amber.vercel.app/',
    repoUrl: 'https://github.com/Harshith014/food-order',
  },
  {
    id: 'chat-website',
    title: 'Chat Website',
    summary:
      'Real-time MERN & Socket.IO chat app featuring emoji support, voice messages, live text translation via Google Translate API, Cloudinary media storage, and JWT + Bcrypt authentication.',
    stack: ['React', 'Node.js', 'MongoDB', 'Express', 'Socket.IO', 'MUI', 'Context API'],
    liveUrl: 'https://chat-app-theta-lyart-86.vercel.app/',
    repoUrl: 'https://github.com/Harshith014/chat-app',
  },
  {
    id: 'mcq',
    title: 'MCQ Assessment Portal',
    summary:
      'Proctored online examination system built with MERN and Node-cron—featuring role-based access, camera/microphone permission checks, automated scheduled score evaluation, and Pug + Nodemailer notifications.',
    stack: [
      'React',
      'Node.js',
      'MongoDB',
      'Express',
      'Shadcn UI',
      'Tailwind CSS',
      'Node-cron',
      'Nodemailer',
      'Pug',
    ],
    liveUrl: 'https://mcq-lime.vercel.app/',
    repoUrl: 'https://github.com/Harshith014/CipherSchools',
  },
  {
    id: 'quizz',
    title: 'Quizz',
    summary:
      'Interactive quiz platform built with MERN and Redux featuring room creation and joining workflows, JWT authentication, live leaderboard updates, and MongoDB persistence.',
    stack: ['React', 'Node.js', 'MongoDB', 'Express', 'Redux', 'React-Bootstrap'],
    liveUrl: 'https://quizz-ten-eta.vercel.app/',
    repoUrl: 'https://github.com/Harshith014/quizz',
  },
];
