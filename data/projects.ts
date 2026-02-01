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
    description: 'Full-stack AI-powered diet planning system',
    shortDescription: 'Personalized meal plans generated with AI based on user profiles and macro targets.',
    overview: 'A comprehensive diet planning system that leverages AI to generate personalized meal plans. Users can input their fitness goals, dietary preferences, and macro targets, and the system generates customized recipes with detailed nutritional information.',
    problemStatement: 'Existing diet planning tools are either too generic or require manual meal planning from nutritionists. Users need an automated, intelligent system that adapts to their specific goals and preferences.',
    features: [
      'Personalized meal generation using LLM APIs',
      'Macro tracking and nutritional analysis',
      'Recipe generation with ingredient details',
      'JWT authentication and secure user profiles',
      'Activity-based calorie adjustment',
      'Integration with Google Fit and Fitbit APIs',
      'Responsive mobile and web interface',
    ],
    techStack: {
      frontend: ['React', 'TypeScript', 'Tailwind CSS'],
      backend: ['NestJS', 'FastAPI', 'Node.js'],
      cloud: ['Google Cloud Platform'],
      database: ['PostgreSQL'],
      ai: ['Open Source LLMs', 'Google Fit API', 'Fitbit API'],
    },
    challenges: [
      'Integrating multiple LLM APIs with different response formats',
      'Accurate macro calculation from recipe databases',
      'Real-time synchronization with fitness trackers',
    ],
    solutions: [
      'Built a unified LLM adapter layer for consistent API handling',
      'Created custom nutritional database with USDA data',
      'Implemented efficient polling and WebSocket connections',
    ],
    futureImprovements: [
      'Add meal prep planning and shopping list generation',
      'Integrate with popular recipe APIs for expanded database',
      'Machine learning-based preference learning',
    ],
    category: 'full-stack',
    liveDemo: 'https://example.com',
    github: 'https://github.com/example/ai-dietician',
    year: 2024,
  },
  {
    id: '2',
    slug: 'cloud-monitoring-dashboard',
    title: 'Cloud Monitoring Dashboard',
    description: 'Real-time GCP infrastructure monitoring',
    shortDescription: 'Real-time monitoring and analytics dashboard for Google Cloud Platform infrastructure with alerts and insights.',
    overview: 'A comprehensive monitoring solution for GCP resources that provides real-time metrics, logs aggregation, and intelligent alerting. Built to help teams quickly identify and respond to infrastructure issues.',
    problemStatement: 'Teams struggle with monitoring multiple GCP services and correlating metrics across different services. Need centralized visibility with actionable alerts.',
    features: [
      'Real-time metrics collection from GCP APIs',
      'Log aggregation and search',
      'Custom alerting with multiple notification channels',
      'Resource utilization dashboards',
      'Cost analysis and optimization recommendations',
      'Multi-project support with RBAC',
    ],
    techStack: {
      frontend: ['Next.js', 'React', 'TypeScript', 'Recharts'],
      backend: ['Node.js', 'Express', 'Docker'],
      cloud: ['Google Cloud Platform', 'Cloud Run', 'Cloud Pub/Sub'],
      database: ['PostgreSQL', 'BigQuery'],
    },
    challenges: [
      'Handling high-frequency metric ingestion',
      'Complex time-series data aggregation',
      'Real-time updates to frontend',
    ],
    solutions: [
      'Implemented efficient database indexing and partitioning',
      'Built WebSocket layer for real-time updates',
      'Used BigQuery for analytical queries',
    ],
    futureImprovements: [
      'Add machine learning for anomaly detection',
      'Implement predictive scaling recommendations',
      'Expand to other cloud providers (AWS, Azure)',
    ],
    category: 'cloud',
    liveDemo: 'https://example.com',
    github: 'https://github.com/example/gcp-dashboard',
    year: 2024,
  },
  {
    id: '3',
    slug: 'real-time-collaboration-platform',
    title: 'Real-time Collaboration Platform',
    description: 'Live document editing and team collaboration tool',
    shortDescription: 'Multi-user document editor with real-time collaboration, version control, and team features.',
    overview: 'A Figma-like collaboration platform for teams to edit documents in real-time. Features include cursor tracking, live comments, version history, and permission management.',
    problemStatement: 'Teams need better tools for real-time collaboration beyond Google Docs. Developers need APIs for building collaborative features into their apps.',
    features: [
      'Real-time document synchronization',
      'Cursor and presence tracking',
      'Live comments and threaded discussions',
      'Version history with rollback capability',
      'Advanced permission management',
      'Rich text and code editor support',
      'Export to multiple formats',
    ],
    techStack: {
      frontend: ['React', 'TypeScript', 'WebSockets'],
      backend: ['Node.js', 'Express', 'Redis'],
      cloud: ['Docker', 'Kubernetes'],
      database: ['MongoDB', 'Redis'],
    },
    challenges: [
      'Managing operational transformation for conflict resolution',
      'Maintaining document consistency across clients',
      'Scaling WebSocket connections',
    ],
    solutions: [
      'Implemented CRDT-based approach for convergence',
      'Built comprehensive testing for edge cases',
      'Deployed with load balancing and connection pooling',
    ],
    futureImprovements: [
      'Add AI-powered content suggestions',
      'Implement offline-first synchronization',
      'Add plugin ecosystem for extensions',
    ],
    category: 'full-stack',
    github: 'https://github.com/example/collab-platform',
    year: 2023,
  },
  {
    id: '4',
    slug: 'serverless-api-gateway',
    title: 'Serverless API Gateway',
    description: 'Microservices orchestration with API management',
    shortDescription: 'Scalable API gateway for managing microservices with rate limiting, authentication, and analytics.',
    overview: 'A production-grade serverless API gateway that routes requests to microservices, handles authentication, applies rate limiting, and provides comprehensive analytics. Built on GCP Cloud Run.',
    problemStatement: 'Managing multiple microservices requires complex orchestration, security, and observability. Teams need a unified gateway with intelligent routing.',
    features: [
      'Intelligent request routing',
      'OAuth2 and JWT authentication',
      'Rate limiting and quota management',
      'Request/response transformation',
      'API versioning support',
      'Comprehensive analytics and logging',
      'Auto-scaling based on demand',
    ],
    techStack: {
      backend: ['Node.js', 'Express', 'JWT'],
      cloud: ['Google Cloud Run', 'Cloud Load Balancer'],
      database: ['Redis', 'Cloud Datastore'],
    },
    challenges: [
      'Minimizing latency for high-throughput scenarios',
      'Managing state across stateless instances',
      'Implementing complex routing rules',
    ],
    solutions: [
      'Used Redis for distributed caching',
      'Implemented connection pooling',
      'Built rule engine for dynamic routing',
    ],
    futureImprovements: [
      'Add GraphQL support',
      'Implement request prioritization',
      'Add AI-powered anomaly detection',
    ],
    category: 'backend',
    github: 'https://github.com/example/api-gateway',
    year: 2024,
  },
  {
    id: '5',
    slug: 'ai-content-analyzer',
    title: 'AI Content Analyzer',
    description: 'Intelligent content analysis and recommendations',
    shortDescription: 'AI-powered tool for analyzing content quality, SEO optimization, and personalized recommendations.',
    overview: 'A comprehensive content analysis platform that uses NLP and machine learning to analyze content quality, suggest improvements, and optimize for SEO. Provides real-time feedback as users write.',
    problemStatement: 'Content creators need intelligent tools to ensure quality, consistency, and SEO optimization. Manual review is time-consuming and subjective.',
    features: [
      'Real-time content analysis',
      'SEO optimization suggestions',
      'Readability scoring',
      'Plagiarism detection',
      'Tone and sentiment analysis',
      'Personalized recommendations',
      'Content calendar integration',
    ],
    techStack: {
      frontend: ['Next.js', 'TypeScript', 'Editor.js'],
      backend: ['Python', 'FastAPI'],
      ai: ['GPT-4', 'spaCy', 'TensorFlow'],
      cloud: ['Google Cloud AI', 'Vertex AI'],
      database: ['PostgreSQL'],
    },
    challenges: [
      'Processing large documents in real-time',
      'Balancing accuracy with performance',
      'Managing model versioning and updates',
    ],
    solutions: [
      'Implemented streaming API for progressive analysis',
      'Used model compression techniques',
      'Built canary deployment system',
    ],
    futureImprovements: [
      'Add multi-language support',
      'Implement brand voice training',
      'Add collaborative editing features',
    ],
    category: 'ai',
    github: 'https://github.com/example/content-analyzer',
    year: 2023,
  },
  {
    id: '6',
    slug: 'distributed-task-queue',
    title: 'Distributed Task Queue',
    description: 'Background job processing system',
    shortDescription: 'Scalable task queue for handling background jobs with retry logic, scheduling, and monitoring.',
    overview: 'A robust distributed task queue system designed for reliable background job processing. Features include retry mechanisms, scheduling, dead letter queues, and comprehensive monitoring.',
    problemStatement: 'Applications need reliable background job processing. Many off-the-shelf solutions are complex or expensive to scale.',
    features: [
      'Reliable job execution',
      'Automatic retries with exponential backoff',
      'Job scheduling and cron support',
      'Priority-based processing',
      'Dead letter queue handling',
      'Real-time monitoring dashboard',
      'Horizontal scaling',
    ],
    techStack: {
      backend: ['Node.js', 'NestJS'],
      database: ['Redis', 'PostgreSQL'],
      cloud: ['Docker', 'Kubernetes'],
    },
    challenges: [
      'Ensuring exactly-once delivery semantics',
      'Managing distributed state',
      'Handling job failure scenarios',
    ],
    solutions: [
      'Implemented idempotency keys',
      'Used Redis clustering',
      'Built comprehensive error handling',
    ],
    futureImprovements: [
      'Add workflow orchestration',
      'Implement job dependency graphs',
      'Add cost optimization features',
    ],
    category: 'backend',
    github: 'https://github.com/example/task-queue',
    year: 2023,
  },
]

export const skills = {
  frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'Framer Motion'],
  backend: ['Django REST', 'NestJS', 'Node.js', 'FastAPI', 'Python', 'Express'],
  cloud: ['Google Cloud Platform', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Cloud Run'],
  databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  ai: ['LLM APIs', 'Google Fit API', 'Fitbit API', 'OpenAI Integration'],
}

export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Search O Pal',
    period: '2023 - Present',
    description: 'Building scalable web applications and implementing cloud infrastructure.',
    highlights: [
      'Developed microservices architecture using NestJS',
      'Implemented CI/CD pipelines with GitHub Actions',
      'Led migration to Google Cloud Platform',
    ],
  },
  {
    role: 'Backend Developer',
    company: 'Search O Pal',
    period: '2022 - 2023',
    description: 'Developed backend services and APIs for web applications.',
    highlights: [
      'Built REST APIs serving 10K+ requests/day',
      'Optimized database queries reducing response time by 40%',
      'Implemented authentication and authorization systems',
    ],
  },
  {
    role: 'Full Stack Developer / Japanese Language Trainee',
    company: 'PlusW',
    period: '2021 - 2022',
    description: 'Full stack development while learning Japanese language.',
    highlights: [
      'Developed full-stack features for SaaS platform',
      'Collaborated with Japanese team members',
      'Contributed to open-source projects',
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
  yearsOfExperience: 4,
  projectsCompleted: 15,
  gcpCertified: true,
  techStackCount: 20,
}
