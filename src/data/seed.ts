import type {
  AchievementItem,
  ArticleItem,
  CertificationItem,
  CurrentlyBuildingData,
  EducationItem,
  ExperienceItem,
  PortfolioData,
  ProfileData,
  ProjectItem,
  SiteSettings,
  SkillItem,
  SoftSkillItem,
  TechLabItem,
  TimelineItem,
} from '../types';

export const DEFAULT_PROFILE: ProfileData = {
  fullName: 'Neha Borkar',
  headline: 'B.Tech Computer Engineering Student | Aspiring Full-Stack Developer | AI/ML & Agent Engineer',
  supportingStatement:
    'Second-year B.Tech Computer Engineering student at D.Y. Patil College of Engineering and Innovation, Varale (9.27 CGPA), continuously building software development, AI/ML, LLM, and full-stack skills.',
  availabilityStatus: 'Open to Internships, Collaborations & Engineering Projects',
  availabilityActive: true,
  email: 'nehaborkar2408@gmail.com',
  whatsapp: '+91 9529604668',
  whatsappUrl: 'https://wa.me/919529604668',
  githubUrl: 'https://github.com/nehuub08-code',
  linkedinUrl: 'https://www.linkedin.com/in/neha-borkar-a6a6ba390/',
  otherSocialUrl: '',
  resumeUrl: '',
  resumeFileName: '',
  college: 'D.Y. Patil College of Engineering and Innovation, Varale',
  degree: 'B.Tech – Computer Engineering',
  cgpa: '9.27',
  sem1Sgpa: '9.50',
  journeyOneLiner:
    'From learning programming fundamentals in my first year to developing full-stack applications and exploring AI-powered systems in my second year, I have continuously grown academically, technically and personally.',
  collaborationInterests:
    'AI/ML Engineering, AI Agent Development, LLM-based Applications, Full-Stack Web Development (React.js + FastAPI + SQL), and Research Collaborations',
  about: {
    personalIntro:
      'I am Neha Borkar, a passionate B.Tech Computer Engineering student at D.Y. Patil College of Engineering and Innovation, Varale, with a strong academic record of 9.27 CGPA (9.50 Semester 1 SGPA). I enjoy turning curiosity into working projects across full-stack engineering and intelligent AI systems.',
    educationalBackground:
      'Currently pursuing B.Tech in Computer Engineering at D.Y. Patil College of Engineering and Innovation, Varale (Second Year – Semester 2). Academic highlights include a 9.50 Semester 1 SGPA and 9.27 current CGPA.',
    technicalInterests:
      'AI/ML Engineering, AI Agent Development, Generative AI & LLMs, Deep Learning, Full-Stack Web Development, Backend API Design with FastAPI, and Data Structures & Algorithms.',
    developmentJourney:
      'I began in First Year by learning programming fundamentals, HTML/CSS/JavaScript, Python, C++, and collaborating in a college-level web development competition. In Second Year, I expanded into DSA, Discrete Mathematics, Graph Theory, Computer Architecture, AI/ML fundamentals, FastAPI, SQL/SQLite/PostgreSQL, JWT authentication, and AI agent development.',
    personalValues:
      'Consistent growth, honest engineering documentation, learning from failures, strong teamwork, and building practical solutions that solve real problems.',
    careerGoals:
      'To grow into an AI/ML & Full-Stack Software Engineer building reliable AI-powered applications, multi-agent systems, and research-backed projects.',
    currentFocus:
      'Advancing Python, JavaScript, React.js, FastAPI, SQL/SQLite/PostgreSQL, JWT authentication, Generative AI, LLMs, and AI Agents while maintaining strong academic performance.',
    whatImBuilding:
      'Designing the modular multi-agent architecture for AgentOS, developing SkillMatch, and preparing upcoming ML, Deep Learning, LLM, and research paper projects.',
    whatImLearning:
      'Deep Learning architectures, LLM prompting & retrieval workflows, FastAPI REST APIs with authentication, React.js state patterns, PostgreSQL modeling, and DSA.',
  },
};

export const DEFAULT_SETTINGS: SiteSettings = {
  siteTitle: 'NEHA BORKAR · Digital Universe',
  siteDescription:
    'Personal Digital Universe and engineering portfolio of Neha Borkar — B.Tech Computer Engineering student (9.27 CGPA) focused on AI/ML, AI Agents, and Full-Stack Development.',
  aiAssistantEnabled: true,
  githubUsername: 'nehuub08-code',
  seoKeywords:
    'Neha Borkar, Computer Engineering, D.Y. Patil Varale, Full Stack Developer, AI/ML Engineer, AI Agents, Python, FastAPI, React.js, Portfolio',
};

export const DEFAULT_SKILLS: SkillItem[] = [
  // Programming
  {
    id: 'sk-python',
    name: 'Python',
    category: 'Programming',
    level: 'Practiced',
    evidence: 'Primary language for problem solving, data science, ML exploration, and FastAPI backends.',
  },
  {
    id: 'sk-cpp',
    name: 'C++',
    category: 'Programming',
    level: 'Practiced',
    evidence: 'Learned programming fundamentals, logic building, and DSA problem solving.',
  },
  {
    id: 'sk-js',
    name: 'JavaScript',
    category: 'Programming',
    level: 'Learning',
    evidence: 'Interactive frontend development and React.js application logic.',
  },
  // Frontend
  {
    id: 'sk-html',
    name: 'HTML',
    category: 'Frontend',
    level: 'Practiced',
    evidence: 'Semantic structure and college-level web development competition experience.',
  },
  {
    id: 'sk-css',
    name: 'CSS',
    category: 'Frontend',
    level: 'Practiced',
    evidence: 'Responsive layouts, styling modern interfaces, and interactive UI design.',
  },
  {
    id: 'sk-react',
    name: 'React.js',
    category: 'Frontend',
    level: 'Learning',
    evidence: 'Component-based architecture, hooks, and modern frontend state management.',
  },
  // Backend
  {
    id: 'sk-fastapi',
    name: 'FastAPI',
    category: 'Backend',
    level: 'Learning',
    evidence: 'Building structured Python REST APIs and backend services.',
  },
  {
    id: 'sk-rest',
    name: 'REST APIs',
    category: 'Backend',
    level: 'Learning',
    evidence: 'Designing endpoints, JSON contracts, validation, and frontend-backend integration.',
  },
  // Database
  {
    id: 'sk-sql',
    name: 'SQL',
    category: 'Database',
    level: 'Learning',
    evidence: 'Relational schema design, querying, and structured data modeling.',
  },
  {
    id: 'sk-sqlite',
    name: 'SQLite',
    category: 'Database',
    level: 'Learning',
    evidence: 'Lightweight relational database usage for local backend prototyping.',
  },
  {
    id: 'sk-postgres',
    name: 'PostgreSQL',
    category: 'Database',
    level: 'Learning',
    evidence: 'Exploring production-grade relational database concepts and SQL queries.',
  },
  // AI/ML
  {
    id: 'sk-ml',
    name: 'Machine Learning',
    category: 'AI/ML',
    level: 'Practiced',
    evidence: 'Model training, testing, prediction, overfitting/underfitting & AWS MLA-C01 cert prep.',
  },
  {
    id: 'sk-genai',
    name: 'Generative AI',
    category: 'AI/ML',
    level: 'Learning',
    evidence: 'Cisco Modern AI credential covering LLMs, multimodal prompting, and tool usage.',
  },
  {
    id: 'sk-agents',
    name: 'AI Agents',
    category: 'AI/ML',
    level: 'Learning',
    evidence: 'Multi-agent orchestration design and modular workflows in AgentOS.',
  },
  // Tools
  {
    id: 'sk-git',
    name: 'Git',
    category: 'Tools',
    level: 'Practiced',
    evidence: 'Version control workflows, branching, and tracking project progress.',
  },
  {
    id: 'sk-github',
    name: 'GitHub',
    category: 'Tools',
    level: 'Practiced',
    evidence: 'Hosting repositories and collaborating on codebases at github.com/nehuub08-code.',
  },
  {
    id: 'sk-linux',
    name: 'Linux',
    category: 'Tools',
    level: 'Learning',
    evidence: 'Command-line navigation and development environment fundamentals.',
  },
  // Concepts
  {
    id: 'sk-dsa',
    name: 'DSA',
    category: 'Concepts',
    level: 'Learning',
    evidence: 'Studied Data Structures & Algorithms in Second Year Semester 1.',
  },
  {
    id: 'sk-oop',
    name: 'OOP',
    category: 'Concepts',
    level: 'Practiced',
    evidence: 'Object-oriented programming fundamentals across Python and C++.',
  },
  {
    id: 'sk-auth',
    name: 'Authentication',
    category: 'Concepts',
    level: 'Learning',
    evidence: 'Explored JWT tokens, password hashing, and secure backend authentication flows.',
  },
];

export const DEFAULT_SKILL_MATRIX: Array<{ category: string; skills: string }> = [
  { category: 'Programming', skills: 'Python, C++, JavaScript' },
  { category: 'Frontend', skills: 'HTML, CSS, React.js' },
  { category: 'Backend', skills: 'FastAPI, REST APIs' },
  { category: 'Database', skills: 'SQL, SQLite, PostgreSQL' },
  { category: 'AI/ML', skills: 'Machine Learning, Generative AI, AI Agents' },
  { category: 'Tools', skills: 'Git, GitHub, Linux' },
  { category: 'Concepts', skills: 'DSA, OOP, Authentication' },
];

export const DEFAULT_SOFT_SKILLS: SoftSkillItem[] = [
  { id: 'ss-1', label: 'Communication & Teamwork', detail: 'Collaborating across academic years in competitions and engineering coursework.' },
  { id: 'ss-2', label: 'Leadership & Collaboration', detail: 'Coordinating tasks, sharing knowledge, and supporting team progress.' },
  { id: 'ss-3', label: 'Problem-Solving & Critical Thinking', detail: 'Breaking down complex bugs, math concepts, and system architectures.' },
  { id: 'ss-4', label: 'Self-Learning & Adaptability', detail: 'Independently completing certifications across AWS ML, Kaggle DL, NPTEL, and Cisco AI.' },
  { id: 'ss-5', label: 'Time Management', detail: 'Balancing a 9.27 CGPA with hands-on software projects and certifications.' },
  { id: 'ss-6', label: 'Resilience & Growth Mindset', detail: 'Handling technical challenges thoughtfully and learning from failures.' },
  { id: 'ss-7', label: 'Professional Speaking & English', detail: 'Actively improving technical communication and confident presentations.' },
];

export const DEFAULT_EDUCATION: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'B.Tech – Computer Engineering',
    institution: 'D.Y. Patil College of Engineering and Innovation, Varale',
    period: 'Second Year – Semester 2 (Current)',
    details:
      'Current CGPA: 9.27 | Semester 1 SGPA: 9.50. Core coursework includes Data Structures & Algorithms, Discrete Mathematics, Graph Theory, Computer Architecture, Databases, and Artificial Intelligence fundamentals.',
  },
];

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Virtual Internship Program — AI Specialist (BFSI Track)',
    organization: 'SmartBridge & nasscom FutureSkills Prime',
    period: 'August 24, 2026 – September 26, 2026',
    description:
      'Completed industry-integrated learning with hands-on exposure to AI in Financial Services, Risk & Fraud Detection, Data Analytics for BFSI, and Insurance Workflows (Certificate ID: VIP-BFSI-2026-0347).',
  },
];

export const DEFAULT_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-aws-ml',
    title: 'AWS Certified Machine Learning Engineer Associate (MLA-C01) Cert Prep',
    issuer: 'LinkedIn Learning',
    date: 'Nov 12, 2026 · 24h 58m',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_16.55.24__1__6b51bc72.jpeg',
    credentialId: '5868c443dcfc7705b35e4bed8731e9a092a5f956dde13ae5efea94c16c43b330',
    summary: 'Comprehensive preparation covering machine learning engineering workflows, AI services, and AWS cloud deployment.',
    skills: ['Machine Learning', 'Artificial Intelligence (AI)', 'Amazon Web Services (AWS)'],
  },
  {
    id: 'cert-smartbridge',
    title: 'Virtual Internship Program — AI Specialist (BFSI Track)',
    issuer: 'SmartBridge & nasscom FutureSkills Prime',
    date: 'Nov 28, 2026 (Aug 24 – Sep 26, 2026)',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_16.54.53__1__872f5de0.jpeg',
    credentialId: 'VIP-BFSI-2026-0347',
    summary: 'Industry-integrated virtual internship with hands-on exposure to AI in Financial Services, Risk & Fraud Detection, Data Analytics for BFSI, and Insurance Workflows.',
    skills: ['AI in Finance', 'Risk & Fraud Detection', 'Data Analytics', 'BFSI Workflows'],
  },
  {
    id: 'cert-kaggle-dl',
    title: 'Intro to Deep Learning',
    issuer: 'Kaggle',
    date: 'Oct 13, 2026',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_16.55.09__1__774049ec.jpeg',
    summary: 'Completed Kaggle hands-on course covering neural network foundations, training, validation, and deep learning essentials.',
    skills: ['Deep Learning', 'Neural Networks', 'Model Training'],
  },
  {
    id: 'cert-cisco-ai',
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    date: 'Sep 17, 2026',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_16.54.33__1__bfb78d05.jpeg',
    summary: 'Student-level credential covering AI/ML basics, object detection, machine translation, LLM fundamentals, prompting, chatbots, and multimodal tool use.',
    skills: ['AI & ML Concepts', 'LLMs', 'Prompt Engineering', 'Multimodal AI'],
  },
  {
    id: 'cert-nptel-python',
    title: 'Python for Data Science (Elite)',
    issuer: 'NPTEL · IIT Madras (SWAYAM)',
    date: 'Jan–Feb 2026 (4-week course)',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-24_at_16.54.29__1___1__9256054d.jpeg',
    credentialId: 'NPTEL26CS80S466202739',
    summary: 'Elite certification with consolidated score of 60% (Online Assignments: 21.42/25, Proctored Exam: 39/75). 2 credits recommended.',
    skills: ['Python', 'Data Science', 'Data Analysis'],
  },
];

export const DEFAULT_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-sgpa',
    metric: '9.50',
    title: 'Semester 1 SGPA',
    description: 'Achieved 9.50 SGPA in Semester 1 of B.Tech Computer Engineering.',
  },
  {
    id: 'ach-cgpa',
    metric: '9.27',
    title: 'Current Academic CGPA',
    description: 'Maintaining a strong 9.27 CGPA at D.Y. Patil College of Engineering and Innovation, Varale.',
  },
  {
    id: 'ach-comp',
    title: 'College-Level Web Development Competition',
    description: 'Participated alongside students from multiple academic years, strengthening problem-solving and confidence.',
  },
  {
    id: 'ach-nptel',
    title: 'NPTEL Elite Certification — IIT Madras',
    description: 'Earned Elite standing in Python for Data Science among 16,401 certified candidates (Jan–Feb 2026).',
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'agentos',
    slug: 'agentos',
    title: 'AgentOS — Autonomous Personal Assistant',
    shortDescription:
      'AgentOS is an autonomous personal assistant concept focused on coordinating specialized AI agents to manage tasks, memory, scheduling, and personal workflows.',
    category: 'AI Agent Engineering',
    status: 'In Progress',
    technologies: ['Python', 'FastAPI', 'React.js', 'SQL', 'REST APIs'],
    githubUrl: 'https://github.com/nehuub08-code',
    liveUrl: '',
    featured: true,
    isAgentOS: true,
    architectureNodes: [
      {
        id: 'ui',
        stage: 1,
        label: 'User Interface',
        shortRole: 'Command & interaction layer',
        responsibility:
          'Provides the entry point for user commands, text/voice inputs, task status inspection, and workflow approvals.',
        status: 'Planned',
        subModules: [
          {
            name: 'Voice interaction',
            status: 'Planned',
            detail: 'Speech-to-text and voice response interface for hands-free personal commands.',
          },
          {
            name: 'Personal workflow management',
            status: 'Planned',
            detail: 'Dashboard views for reviewing active plans, approvals, and workflow history.',
          },
        ],
      },
      {
        id: 'orchestrator',
        stage: 2,
        label: 'Master Orchestrator',
        shortRole: 'Central routing & planning engine',
        responsibility:
          'Parses user intent, decomposes complex requests into sub-tasks, routes work to specialized agents, and enforces feature-flag protections.',
        status: 'Experimental',
        subModules: [
          {
            name: 'Agent communication',
            status: 'Planned',
            detail: 'Structured message-passing protocol between the orchestrator and worker agents.',
          },
          {
            name: 'Feature-flag-based module protection',
            status: 'Planned',
            detail: 'Safely enables, disables, or isolates experimental agent modules at runtime.',
          },
        ],
      },
      {
        id: 'agents',
        stage: 3,
        label: 'Specialized Agents',
        shortRole: 'Domain-specific worker modules',
        responsibility:
          'Dedicated agents focused on isolated responsibilities so each capability remains modular and testable.',
        status: 'Experimental',
        subModules: [
          {
            name: 'Task Agent',
            status: 'Experimental',
            detail: 'Breaks down actionable items, tracks dependencies, and manages task state.',
          },
          {
            name: 'Memory Agent',
            status: 'Planned',
            detail: 'Stores, indexes, and retrieves relevant user context and preferences.',
          },
          {
            name: 'Scheduling Agent',
            status: 'Planned',
            detail: 'Coordinates deadlines, time blocks, and reminders.',
          },
        ],
      },
      {
        id: 'execution',
        stage: 4,
        label: 'Execution & Verification',
        shortRole: 'Action runner & quality gate',
        responsibility:
          'Executes planned operations safely, gathers outputs from agents, and validates results before presenting them to the user.',
        status: 'Unverified',
        subModules: [
          {
            name: 'Task execution',
            status: 'Unverified',
            detail: 'Controlled execution pipeline for approved agent actions.',
          },
          {
            name: 'Result collection',
            status: 'Planned',
            detail: 'Aggregates structured outputs from multiple specialized agents.',
          },
          {
            name: 'Result verification',
            status: 'Planned',
            detail: 'Checks output consistency and prevents unverified or malformed responses.',
          },
        ],
      },
      {
        id: 'persistence',
        stage: 5,
        label: 'Persistence & Integrations',
        shortRole: 'Memory storage & external APIs',
        responsibility:
          'Maintains durable state, long-term memory records, and controlled connectors to external tools.',
        status: 'Planned',
        subModules: [
          {
            name: 'Long-term memory',
            status: 'Planned',
            detail: 'Structured persistence for historical context, preferences, and past task outcomes.',
          },
        ],
      },
    ],
    sections: {
      overview:
        'AgentOS is an autonomous personal assistant concept focused on coordinating specialized AI agents to manage tasks, memory, scheduling, and personal workflows. Rather than relying on a single monolithic prompt, AgentOS explores a modular multi-agent architecture with clear separation of concerns.',
      problemStatement:
        'General-purpose chat assistants often lose context across multi-step personal workflows, struggle to separate planning from execution, and lack structured verification before acting on user data.',
      objectives:
        '1. Design a clear orchestration flow from user intent to verified output.\n2. Separate task management, memory retrieval, and scheduling into specialized agents.\n3. Protect experimental modules using feature flags.\n4. Document engineering decisions transparently as each component moves from concept to implementation.',
      systemArchitecture:
        'The intended pipeline follows five stages: User Interface -> Master Orchestrator -> Specialized Agents (Task, Memory, Scheduling) -> Execution & Verification -> Persistence & Integrations. Use the interactive diagram above to inspect each node and its current implementation status.',
      agentResponsibilities:
        '- Master Orchestrator: Intent routing, decomposition, and coordination.\n- Task Agent: Actionable task breakdown and lifecycle tracking.\n- Memory Agent: Context storage and retrieval.\n- Scheduling Agent: Time-aware planning and reminders.',
      backendDesign:
        'Intended to be built with Python and FastAPI exposing structured REST APIs for orchestrator requests, module status checks, and workflow persistence.',
      memoryDesign:
        'Planned separation between short-term session state and structured long-term memory stored in a relational database (SQL, SQLite, PostgreSQL) with clear scoping rules.',
      taskLifecycle:
        'Input Received -> Intent Parsed -> Sub-tasks Assigned -> Agent Execution -> Result Collection -> Verification Gate -> User Response & Memory Update.',
      securityConsiderations:
        'Strict separation between read-only analysis and state-changing actions, JWT/authentication fundamentals, feature-flag-based module protection, input validation, and no hardcoded credentials.',
      challenges:
        'Designing reliable inter-agent contracts, preventing cascading errors during multi-step execution, and keeping the architecture simple enough to iterate on as a student engineering project.',
      currentStatus:
        'Currently in active architectural design and early experimental development. Individual module statuses are tracked honestly in the interactive architecture explorer above.',
      futureImprovements:
        'Incremental implementation of core FastAPI endpoints, unit-tested Task Agent workflows, structured PostgreSQL memory persistence, LLM tool integration, and optional voice interaction.',
      githubNote: 'Explore Neha Borkar’s repositories at github.com/nehuub08-code.',
      liveDemoNote: 'No live deployment yet. Live demonstration link will be added once a verified build is hosted.',
    },
  },
  {
    id: 'skillmatch',
    slug: 'skillmatch',
    title: 'SkillMatch — Skill Matching Application',
    shortDescription:
      'SkillMatch is a software application project currently in progress. Implementation details are being documented as development progresses.',
    category: 'Full Stack Web Development',
    status: 'In Progress',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Python', 'FastAPI', 'SQL'],
    githubUrl: 'https://github.com/nehuub08-code',
    liveUrl: '',
    featured: true,
    isSkillMatch: true,
    documentationPending: true,
    skillMatchFields: {
      problemStatement: 'Implementation details being documented as development progresses.',
      frontendArchitecture: 'Implementation details being documented as development progresses.',
      backendArchitecture: 'Implementation details being documented as development progresses.',
      databaseDesign: 'Implementation details being documented as development progresses.',
      matchingLogic: 'Implementation details being documented as development progresses.',
      apis: 'Implementation details being documented as development progresses.',
      implementedFeatures: 'Implementation details being documented as development progresses.',
      challenges: 'Implementation details being documented as development progresses.',
    },
  },
];

export const DEFAULT_TECH_LAB: TechLabItem[] = [
  {
    id: 'lab-1',
    title: 'Multi-Agent Orchestration Pattern Notes',
    category: 'AI Experiments',
    status: 'In Progress',
    summary:
      'Architectural exploration of how a Master Orchestrator can route structured tasks to specialized agents with verification gates.',
    technologies: ['Python', 'FastAPI', 'REST APIs', 'AI Agents'],
    content:
      '## Exploration Goal\nUnderstanding how to decompose a user request into deterministic sub-tasks without creating brittle agent loops.\n\n## Key Questions\n- How should the Master Orchestrator validate outputs from a Task Agent?\n- When should feature flags isolate an experimental agent module?\n\n*Status: Active learning note — no fabricated benchmarks.*',
    updatedAt: '2026-12-01',
  },
  {
    id: 'lab-2',
    title: 'FastAPI REST Endpoint Structure & JWT Auth Notes',
    category: 'Backend Experiments',
    status: 'In Progress',
    summary: 'Exploring clean route organization, request/response schemas, password hashing, and JWT authentication in Python FastAPI.',
    technologies: ['Python', 'FastAPI', 'REST APIs', 'SQL'],
    content:
      '## Focus Areas\n- Defining clear JSON contracts for React.js integration.\n- Handling HTTP status codes consistently.\n- Exploring JWT authentication and password hashing.\n- Connecting FastAPI routes to SQLite and PostgreSQL persistence.',
    updatedAt: '2026-12-10',
  },
];

export const DEFAULT_ARTICLES: ArticleItem[] = [
  {
    id: 'art-1',
    slug: 'python-data-structures-foundations',
    title: 'Python Core Data Structures: Lists, Tuples & Dictionaries in Practice',
    category: 'Python Tutorials',
    tags: ['Python', 'DSA', 'Fundamentals'],
    status: 'Published',
    readingTime: '4 min read',
    publishedAt: '2026-12-15',
    excerpt:
      'A concise reference on choosing between lists, tuples, and dictionaries when solving everyday programming problems.',
    content: `# Python Core Data Structures

Choosing the right built-in data structure makes Python code cleaner, faster, and easier to reason about.

## Lists & Slicing
Lists are ordered, mutable sequences ideal for collections that change over time.

\`\`\`python
items = ["html", "css", "js", "react", "python"]
frontend = items[:4]
backend = items[4:]
\`\`\`

## Tuples
Tuples are immutable sequences useful for fixed records like coordinates or configuration pairs.

## Dictionaries
Dictionaries map unique keys to values with fast average-case lookups, making them essential for frequency counts, JSON payloads, and API responses.`,
  },
  {
    id: 'art-2',
    slug: 'understanding-rest-apis-with-fastapi',
    title: 'Structuring Clean REST APIs with Python & FastAPI',
    category: 'Backend Engineering',
    tags: ['FastAPI', 'REST APIs', 'Backend'],
    status: 'Published',
    readingTime: '5 min read',
    publishedAt: '2026-12-20',
    excerpt: 'Notes on designing predictable endpoints, status codes, and modular backend services while learning FastAPI.',
    content: `# Structuring Clean REST APIs

When building full-stack applications, a clear API contract bridges the React frontend and Python backend.

## Core Principles
- Use nouns for resource paths (e.g., \`/projects\`, \`/skills\`).
- Match HTTP methods to intent (\`GET\`, \`POST\`, \`PUT\`, \`DELETE\`).
- Validate inputs early and return structured error messages.

\`\`\`python
from fastapi import FastAPI

app = FastAPI()

@app.get("/health")
def health_check():
    return {"status": "ok"}
\`\`\``,
  },
];

export const DEFAULT_TIMELINE: TimelineItem[] = [
  {
    id: 'tl-1',
    order: 1,
    date: 'First Year · Phase 1',
    category: 'Foundation',
    title: '1. First Year – Building My Foundation',
    description: 'Built core computer engineering intuition, frontend fundamentals, and collaborative confidence.',
    bullets: [
      'Started my journey in Computer Engineering and developed an understanding of computer science fundamentals.',
      'Learned programming fundamentals and logical thinking.',
      'Explored web development using HTML, CSS and JavaScript.',
      'Started understanding how websites work and how frontend interfaces are developed.',
      'Participated in a college-level web development competition with students from different academic years.',
      'Developed confidence, problem-solving abilities and a growth mindset.',
    ],
  },
  {
    id: 'tl-2',
    order: 2,
    date: 'First Year · Phase 2',
    category: 'Skills',
    title: '2. First Year – Technical Skill Development',
    description: 'Transitioned from syntax into version control, backend APIs, and practical software projects.',
    bullets: [
      'Learned Python and C++ programming fundamentals.',
      'Practised programming logic and basic problem-solving.',
      'Explored Git and GitHub for version control.',
      'Started working on practical development projects.',
      'Gained initial experience with APIs, databases and backend development.',
    ],
  },
  {
    id: 'tl-3',
    order: 3,
    date: 'Second Year · Semester 1',
    category: 'Core CS & AI',
    title: '3. Second Year – Semester 1',
    description: 'Deepened core CS theory while beginning my journey into Artificial Intelligence & Machine Learning.',
    bullets: [
      'Strengthened programming and technical fundamentals.',
      'Studied Data Structures and Algorithms.',
      'Explored Discrete Mathematics and Graph Theory.',
      'Learned Computer Architecture fundamentals.',
      'Started exploring Artificial Intelligence and Machine Learning.',
      'Learned concepts such as model training, testing, prediction, overfitting and underfitting.',
      'Improved teamwork, collaboration and technical communication.',
    ],
  },
  {
    id: 'tl-4',
    order: 4,
    date: 'Second Year · Semester 2 (Current)',
    category: 'Full Stack & Agents',
    title: '4. Second Year – Semester 2 / Current Learning Journey',
    description: 'Combining React.js, FastAPI, PostgreSQL, authentication, and LLM-powered AI Agents into real applications.',
    bullets: [
      'Advanced my knowledge of Python, JavaScript and React.js.',
      'Explored backend development using FastAPI and REST APIs.',
      'Gained database knowledge in SQL, SQLite and PostgreSQL.',
      'Explored authentication, JWT and password hashing.',
      'Developed practical knowledge of AI agents, LLMs and Generative AI.',
      'Worked towards building real-world AI-powered applications.',
      'Strengthened debugging, problem-solving and development skills.',
    ],
  },
];

export const DEFAULT_CURRENTLY_BUILDING: CurrentlyBuildingData = {
  focusSummary:
    'Advancing full-stack engineering with React.js, FastAPI, and PostgreSQL while exploring AI agents, LLMs, Deep Learning, and research-oriented projects.',
  currentProjects: [
    'AgentOS — Designing the Master Orchestrator and specialized agent contracts',
    'SkillMatch — Documenting and developing core full-stack application structure',
  ],
  learningTopics: [
    'FastAPI backend architecture, REST APIs, JWT & password hashing',
    'React.js component patterns & dynamic UI state management',
    'SQL, SQLite & PostgreSQL relational modeling & queries',
    'AI Agents, Generative AI, LLMs & DSA fundamentals',
  ],
  technicalGoals: [
    'Ship clean, well-documented codebases on github.com/nehuub08-code',
    'Move AgentOS modules from Planned to Implemented with verification',
    'Build and publish practical ML, Deep Learning, and LLM projects',
  ],
  activeExperiments: [
    'Feature-flag-based module isolation for AI agents',
    'Retrieval-grounded portfolio assistant workflows',
  ],
  upcomingTracks: [
    {
      id: 'up-research',
      title: 'Research Paper Exploration & Writing',
      track: 'Research Paper',
      status: 'Upcoming',
      description:
        'Reading foundational and modern papers in AI/ML, Generative AI, and multi-agent architectures, documenting structured literature notes, and working toward an original student research paper.',
      plannedOutputs: [
        'Literature review notes on multi-agent orchestration & LLMs',
        'Structured experiment log with reproducible datasets',
        'Drafting a student research paper submission',
      ],
    },
    {
      id: 'up-ml',
      title: 'Machine Learning Learning & Projects',
      track: 'Machine Learning',
      status: 'Exploring',
      description:
        'Building end-to-end ML pipelines covering preprocessing, training/testing splits, regularization (handling overfitting & underfitting), evaluation, and FastAPI deployment.',
      plannedOutputs: [
        'Hands-on classification & regression mini-projects',
        'Model evaluation dashboards served via FastAPI + React',
        'Applied BFSI analytics & fraud-detection style experiments',
      ],
    },
    {
      id: 'up-dl',
      title: 'Deep Learning Learning & Projects',
      track: 'Deep Learning',
      status: 'Planned',
      description:
        'Expanding from the Kaggle Intro to Deep Learning certificate into neural network architectures, training dynamics, CNNs, and real-world deep learning projects.',
      plannedOutputs: [
        'Deep neural network experiments on real datasets',
        'Computer vision & image classification starter projects',
        'Training curve & architecture comparison notebooks',
      ],
    },
    {
      id: 'up-llm',
      title: 'LLM-Based Learning & AI Agent Projects',
      track: 'LLM & AI Agents',
      status: 'Exploring',
      description:
        'Exploring how Large Language Models reason, retrieve knowledge (RAG), invoke tools, and power reliable multi-agent assistants integrated with web backends.',
      plannedOutputs: [
        'RAG knowledge assistant over structured notes & documents',
        'Tool-calling and verification gates for AgentOS workflows',
        'Multimodal prompting experiments inspired by Cisco Modern AI',
      ],
    },
  ],
};

export function createInitialPortfolioData(): PortfolioData {
  return {
    profile: DEFAULT_PROFILE,
    settings: DEFAULT_SETTINGS,
    skills: DEFAULT_SKILLS,
    skillMatrix: DEFAULT_SKILL_MATRIX,
    softSkills: DEFAULT_SOFT_SKILLS,
    education: DEFAULT_EDUCATION,
    experiences: DEFAULT_EXPERIENCES,
    certifications: DEFAULT_CERTIFICATIONS,
    achievements: DEFAULT_ACHIEVEMENTS,
    projects: DEFAULT_PROJECTS,
    techLab: DEFAULT_TECH_LAB,
    articles: DEFAULT_ARTICLES,
    timeline: DEFAULT_TIMELINE,
    currentlyBuilding: DEFAULT_CURRENTLY_BUILDING,
  };
}
