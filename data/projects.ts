export interface Project {
  id: string
  slug: string
  title: string
  description: string
  shortDescription: string
  overview: string
  problemStatement: string
  features: string[]
  techStack: {
    frontend?: string[]
    backend?: string[]
    cloud?: string[]
    database?: string[]
    ai?: string[]
  }
  challenges: string[]
  solutions: string[]
  futureImprovements: string[]
  liveDemo?: string
  github?: string
  category: 'full-stack' | 'backend' | 'ai' | 'cloud'
  image?: string
  year: number
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'ai-dietician',
    title: 'AI Dietician',
    description: 'AI-powered nutrition planning system with modular backend architecture.',
    shortDescription:
      'Personalized meal plans generated using LLMs with macro-aligned constraints and secure backend APIs.',
    overview:
      'A full-stack AI diet planning platform that generates personalized daily meal plans based on user nutrition profiles and macro targets. The system integrates fitness data and uses structured LLM prompts to generate reliable, macro-compliant recipes.',
    problemStatement:
      'Traditional diet planning solutions are manual, static, or not personalized. Users require a scalable backend system that dynamically adapts nutrition plans based on macro targets, activity data, and dietary preferences.',
    features: [
      'Modular NestJS backend for nutrition management and recipe persistence',
      'LLM-based recipe generation via FastAPI microservice',
      'Macro-aligned structured prompting for reliable outputs',
      'JWT-based authentication and secure API design',
      'Integration with Google Fit and Fitbit APIs',
      'Production-ready validation and error handling',
    ],
    techStack: {
      frontend: ['React', 'TypeScript'],
      backend: ['NestJS', 'FastAPI', 'Node.js'],
      cloud: ['Render', 'Vercel'],
      database: ['PostgreSQL'],
      ai: ['Open-Source LLMs', 'Google Fit API', 'Fitbit API'],
    },
    challenges: [
      'Ensuring LLM outputs strictly follow macro constraints',
      'Designing scalable API boundaries between NestJS and FastAPI services',
      'Maintaining data consistency between activity ingestion and nutrition logic',
    ],
    solutions: [
      'Implemented structured prompt templates with deterministic constraints',
      'Designed service-level separation between AI generation and core nutrition logic',
      'Built validation layers and strict schema enforcement for generated recipes',
    ],
    futureImprovements: [
      'Introduce background job queues for AI generation',
      'Add caching layer for frequently generated meal plans',
      'Implement advanced personalization using behavioral data',
    ],
    category: 'ai',
    github: 'https://github.com/AliHaider1415/AI-Dietician-Client',
    year: 2024,
  },

  {
    id: '2',
    slug: 'rag-knowledge-chatbot',
    title: 'RAG Knowledge Chatbot',
    description: 'Production-ready Retrieval-Augmented Generation backend for grounded AI responses.',
    shortDescription:
      'Vector-search powered nutrition chatbot using embeddings and context-aware LLM inference.',
    overview:
      'A backend-focused RAG system designed to provide grounded, evidence-based nutrition answers. The system ingests large document datasets, generates embeddings, and retrieves relevant context before performing LLM inference.',
    problemStatement:
      'LLMs often hallucinate when answering domain-specific questions. A retrieval-augmented backend system was required to ensure factual grounding and domain accuracy.',
    features: [
      'Document ingestion and chunking pipeline',
      'Semantic embedding generation using open-source models',
      'Pinecone vector database integration for similarity search',
      'Metadata filtering and namespace-based indexing',
      'RESTful APIs for ingestion and chatbot querying',
      'Production-grade validation and structured error handling',
    ],
    techStack: {
      backend: ['Python', 'FastAPI'],
      cloud: ['Render'],
      database: ['Pinecone (Vector Database)'],
      ai: ['Open-Source LLMs', 'HuggingFace Transformers', 'Vector Embeddings'],
    },
    challenges: [
      'Efficient chunking strategy for large nutrition datasets',
      'Optimizing vector search latency',
      'Reducing hallucination in LLM responses',
    ],
    solutions: [
      'Implemented semantic chunking with overlap for better context retention',
      'Used top-k retrieval with metadata filtering for precision',
      'Injected retrieved context directly into structured LLM prompts',
    ],
    futureImprovements: [
      'Add hybrid search (keyword + vector)',
      'Introduce streaming token responses',
      'Add automated dataset updating pipeline',
    ],
    category: 'backend',
    github: 'https://github.com/AliHaider1415/RAG-Chatbot',
    year: 2024,
  },

  {
    id: '3',
    slug: 'gryd-rental-system',
    title: 'GRYD – Equipment & Workspace Rental Platform',
    description: 'Web platform for equipment and workspace rentals.',
    shortDescription:
      'Responsive rental platform targeting creators and small teams.',
    overview:
      'A responsive web platform enabling flexible equipment and workspace rentals. Focused on clean UI, structured data models, and deployment reliability.',
    problemStatement:
      'Small teams and creators require flexible short-term rental options for equipment and workspaces, but existing platforms lack transparency and simplicity.',
    features: [
      'Structured rental listing and pricing display',
      'Clean information architecture for scalability',
      'Responsive design for cross-device usability',
      'Production deployment on Vercel',
    ],
    techStack: {
      frontend: ['React', 'TypeScript', 'Tailwind CSS'],
      cloud: ['Vercel'],
    },
    challenges: [
      'Designing scalable data structures for rental listings',
      'Ensuring responsive UI across multiple devices',
    ],
    solutions: [
      'Created reusable component architecture',
      'Optimized deployment and asset loading for performance',
    ],
    futureImprovements: [
      'Add backend API layer for booking management',
      'Introduce payment gateway integration',
      'Add role-based user authentication system',
    ],
    category: 'full-stack',
    github: 'https://github.com/AliHaider1415/gryd',
    year: 2024,
  },
]


export const skills = {
  frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'Tanstack Query', 'Framer Motion'],
  backend: ['Django', 'NestJS', 'Node.js', 'FastAPI', 'Python', 'Express'],
  cloud: ['Google Cloud Platform', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'IaC'],
  databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'PineconeDB'],
  ai: ['LLMs', 'RAG', 'Langchain', 'Langgraph'],
}

export const experience = [
  {
    role: 'Full Stack Web Developer',
    company: 'Search O Pal',
    period: 'Sept 2024 - Apr 2025',
    description:
      'Developed scalable backend-driven systems and real-time features for internal business platforms.',
    highlights: [
      'Architected and implemented a project and sales management system improving operational efficiency by 50%',
      'Integrated real-time video calling using WebRTC for recruitment workflows',
      'Designed and optimized API interactions to support high-performance frontend systems',
    ],
  },
  {
    role: 'Backend Web Intern',
    company: 'Search O Pal',
    period: 'Apr 2024 - Aug 2024',
    description:
      'Led backend development of high-concurrency systems using Django REST Framework.',
    highlights: [
      'Designed and developed a scalable Pre-Screening Test System using Django REST Framework',
      'Implemented pagination and caching strategies to support high-concurrency workloads',
      'Built a real-time Group Chat module using Django Channels and WebSockets',
      'Designed secure REST APIs with validation, authentication, and structured error handling',
    ],
  },
  {
    role: 'Full Stack Intern / Team Lead',
    company: 'PlusW',
    period: 'Jan 2025 - Oct 2025',
    description:
      'Led backend and database teams while contributing to scalable full-stack systems.',
    highlights: [
      'Led backend and database architecture decisions for multiple capstone projects',
      'Conducted backend code reviews and enforced API and data-modeling standards',
      'Collaborated in agile, cross-cultural teams delivering production-oriented solutions',
    ],
  },
]


export const certifications = [
  {
    title: 'Google Cloud Associate Cloud Engineer (ACE)',
    issuer: 'Google Cloud',
    year: 2024,
    credentialId: 'GCP-ACE-2024',
    description: 'Certified in deploying, configuring, and maintaining Google Cloud infrastructure.',
  },
  {
    title: 'Meta Backend Specialization',
    issuer: 'Meta / Coursera',
    year: 2023,
    credentialId: 'META-BACKEND-2023',
    description: 'Specialization in backend development with Django and advanced Python.',
  },
  {
    title: 'AWS Foundational Essentials',
    issuer: 'Amazon Web Services',
    year: 2023,
    credentialId: 'AWS-FOUNDATIONAL-2023',
    description: 'Foundational knowledge of AWS services and cloud computing.',
  },
]

export const stats = {
  yearsOfExperience: 2,
  projectsCompleted: 5,
  gcpCertified: true,
  techStackCount: 5,
}
