import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Terminal, Search, Sparkles, Shield, Lock, Unlock, Menu, X, ArrowUp,
  ChevronRight, ChevronDown, ExternalLink, Github, Linkedin, Mail, FileText,
  Download, Cpu, Layers, Code2, Database, BookOpen, Compass, Rocket,
  Activity, CheckCircle2, AlertCircle, Info, Plus, Trash2, Edit3, Save,
  Eye, EyeOff, RefreshCw, Send, MessageSquare, Settings, Sliders, FolderGit2,
  Calendar, Award, GraduationCap, Briefcase, Wrench, Radio, Zap, Server,
  KeyRound, LogOut, ArrowLeft, ArrowRight, Check, Copy, Upload, Image as ImageIcon,
  FileCode, Network, BrainCircuit, Clock, Tag, Filter, LayoutDashboard, User
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  collection
} from 'firebase/firestore';

// ============================================================================
// 1. FIREBASE INITIALIZATION (OUTSIDE COMPONENT - STRICT RULES)
// ============================================================================
const firebaseConfig = typeof __firebase_config !== 'undefined'
  ? JSON.parse(__firebase_config)
  : null;

const app = firebaseConfig ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;
const appId = typeof __app_id !== 'undefined' ? __app_id : 'personal-digital-universe';

// ============================================================================
// 2. INITIAL ACCURATE SEED DATA (STRICT CONTENT ACCURACY RULES)
// ============================================================================
const SKILL_LEVELS = [
  'Learning',
  'Practiced',
  'Independently implemented',
  'Advanced practical experience'
];

const PROJECT_STATUSES = ['Planned', 'In Progress', 'Completed', 'Archived'];

const ARCH_STATUSES = [
  'Implemented',
  'Partially Implemented',
  'Planned',
  'Experimental',
  'Unverified'
];

const DEFAULT_PROFILE = {
  fullName: '[FULL NAME]',
  headline: 'Computer Engineering Student | Aspiring Full Stack Developer | AI Agent Engineer',
  supportingStatement: 'Building intelligent applications, exploring software engineering, and turning ideas into practical technology.',
  availabilityStatus: 'Open to Internships, Collaborations & Engineering Projects',
  availabilityActive: true,
  email: 'your.email@example.com',
  githubUrl: '',
  linkedinUrl: '',
  otherSocialUrl: '',
  resumeUrl: '',
  resumeFileName: '',
  collaborationInterests: 'Full Stack Web Applications, Backend APIs with FastAPI, AI Agent Architecture, Open-Source Learning Projects',
  about: {
    personalIntro: '[Editable Placeholder] Add your personal introduction here in the Admin Dashboard. Share what sparked your interest in computing and how you approach building software.',
    educationalBackground: 'Second-year B.Tech Computer Engineering student building strong foundations in computer science, programming, and modern software development.',
    technicalInterests: 'Full Stack Web Development, Backend Engineering, Artificial Intelligence & Machine Learning, AI Agent Engineering, Software Engineering, and Problem Solving & Data Structures.',
    developmentJourney: '[Editable Placeholder] Document your progression from writing your first Python scripts and web pages to designing full-stack applications and exploring multi-agent systems.',
    personalValues: '[Editable Placeholder] Clarity over complexity, honest documentation of engineering progress, continuous learning, and practical problem solving.',
    careerGoals: '[Editable Placeholder] Growing into a capable Full Stack & AI Agent Engineer who builds reliable, well-architected software systems.',
    currentFocus: 'Strengthening core Python, FastAPI, React.js, SQL, and DSA fundamentals while designing and iterating on AgentOS and SkillMatch.',
    whatImBuilding: 'Designing the modular architecture for AgentOS and documenting/building SkillMatch.',
    whatImLearning: 'Backend API design with FastAPI, relational database modeling with SQL, React component architecture, DSA fundamentals, and AI agent orchestration patterns.'
  }
};

const DEFAULT_SETTINGS = {
  siteTitle: 'PERSONAL DIGITAL UNIVERSE',
  siteDescription: 'Personal digital command center and engineering portfolio of a second-year B.Tech Computer Engineering student.',
  terminalEnabled: true,
  aiAssistantEnabled: true,
  githubUsername: '',
  seoKeywords: 'Computer Engineering, Full Stack Developer, AI Agent Engineer, Python, FastAPI, React, Portfolio'
};

const DEFAULT_SKILLS = [
  // Frontend
  { id: 'sk-html', name: 'HTML', category: 'Frontend', level: 'Practiced', evidence: 'Used for structuring web interfaces and semantic layouts.' },
  { id: 'sk-css', name: 'CSS', category: 'Frontend', level: 'Practiced', evidence: 'Styling responsive layouts and modern UI components.' },
  { id: 'sk-js', name: 'JavaScript', category: 'Frontend', level: 'Learning', evidence: 'Core language fundamentals and interactive frontend logic.' },
  { id: 'sk-react', name: 'React.js', category: 'Frontend', level: 'Learning', evidence: 'Building component-based web applications.' },
  // Backend
  { id: 'sk-python', name: 'Python', category: 'Backend', level: 'Practiced', evidence: 'Primary language for problem solving and backend exploration.' },
  { id: 'sk-fastapi', name: 'FastAPI', category: 'Backend', level: 'Learning', evidence: 'Exploring modern Python REST API development.' },
  { id: 'sk-rest', name: 'REST APIs', category: 'Backend', level: 'Learning', evidence: 'Understanding HTTP methods, endpoints, and JSON contracts.' },
  // Programming & Problem Solving
  { id: 'sk-py-fund', name: 'Python fundamentals', category: 'Programming & Problem Solving', level: 'Practiced', evidence: 'Core syntax, functions, and modular problem solving.' },
  { id: 'sk-lists', name: 'Lists', category: 'Programming & Problem Solving', level: 'Practiced', evidence: 'Sequence manipulation and iteration.' },
  { id: 'sk-tuples', name: 'Tuples', category: 'Programming & Problem Solving', level: 'Practiced', evidence: 'Immutable data grouping.' },
  { id: 'sk-dicts', name: 'Dictionaries', category: 'Programming & Problem Solving', level: 'Practiced', evidence: 'Key-value lookups and structured data handling.' },
  { id: 'sk-loops', name: 'Loops', category: 'Programming & Problem Solving', level: 'Practiced', evidence: 'Iterative algorithms and control flow.' },
  { id: 'sk-cond', name: 'Conditional statements', category: 'Programming & Problem Solving', level: 'Practiced', evidence: 'Branching logic and edge-case handling.' },
  { id: 'sk-strings', name: 'String manipulation', category: 'Programming & Problem Solving', level: 'Practiced', evidence: 'Parsing, formatting, and text transformations.' },
  { id: 'sk-slicing', name: 'List operations and slicing', category: 'Programming & Problem Solving', level: 'Practiced', evidence: 'Subsequence extraction and in-place transformations.' },
  { id: 'sk-dsa', name: 'Basic DSA fundamentals', category: 'Programming & Problem Solving', level: 'Learning', evidence: 'Building foundational understanding of data structures and algorithms.' },
  // Database & Tools
  { id: 'sk-sql', name: 'SQL', category: 'Database & Tools', level: 'Learning', evidence: 'Relational schemas and structured querying.' },
  { id: 'sk-git', name: 'Git', category: 'Database & Tools', level: 'Learning', evidence: 'Version control workflows and branching.' },
  { id: 'sk-github', name: 'GitHub', category: 'Database & Tools', level: 'Learning', evidence: 'Repository hosting and project documentation.' },
  { id: 'sk-api-int', name: 'API integration', category: 'Database & Tools', level: 'Learning', evidence: 'Connecting frontend interfaces with backend services.' }
];

const DEFAULT_EDUCATION = [
  {
    id: 'edu-1',
    degree: 'B.Tech in Computer Engineering',
    institution: '[Editable Institution Name]',
    period: 'Second Year (Current)',
    details: 'Focused on computer engineering fundamentals, software development, data structures, and intelligent systems.'
  }
];

const DEFAULT_PROJECTS = [
  {
    id: 'agentos',
    slug: 'agentos',
    title: 'AgentOS — Autonomous Personal Assistant',
    shortDescription: 'AgentOS is an autonomous personal assistant concept focused on coordinating specialized AI agents to manage tasks, memory, scheduling, and personal workflows.',
    category: 'AI Agent Engineering',
    status: 'In Progress',
    technologies: ['Python', 'FastAPI', 'React.js', 'SQL', 'REST APIs'],
    githubUrl: '',
    liveUrl: '',
    featured: true,
    isAgentOS: true,
    architectureNodes: [
      {
        id: 'ui',
        stage: 1,
        label: 'User Interface',
        shortRole: 'Command & interaction layer',
        responsibility: 'Provides the entry point for user commands, text/voice inputs, task status inspection, and workflow approvals.',
        status: 'Planned',
        subModules: [
          { name: 'Voice interaction', status: 'Planned', detail: 'Speech-to-text and voice response interface for hands-free personal commands.' },
          { name: 'Personal workflow management', status: 'Planned', detail: 'Dashboard views for reviewing active plans, approvals, and workflow history.' }
        ]
      },
      {
        id: 'orchestrator',
        stage: 2,
        label: 'Master Orchestrator',
        shortRole: 'Central routing & planning engine',
        responsibility: 'Parses user intent, decomposes complex requests into sub-tasks, routes work to specialized agents, and enforces feature-flag protections.',
        status: 'Experimental',
        subModules: [
          { name: 'Agent communication', status: 'Planned', detail: 'Structured message-passing protocol between the orchestrator and worker agents.' },
          { name: 'Feature-flag-based module protection', status: 'Planned', detail: 'Safely enables, disables, or isolates experimental agent modules at runtime.' }
        ]
      },
      {
        id: 'agents',
        stage: 3,
        label: 'Specialized Agents',
        shortRole: 'Domain-specific worker modules',
        responsibility: 'Dedicated agents focused on isolated responsibilities so each capability remains modular and testable.',
        status: 'Experimental',
        subModules: [
          { name: 'Task Agent', status: 'Experimental', detail: 'Breaks down actionable items, tracks dependencies, and manages task state.' },
          { name: 'Memory Agent', status: 'Planned', detail: 'Stores, indexes, and retrieves relevant user context and preferences.' },
          { name: 'Scheduling Agent', status: 'Planned', detail: 'Coordinates deadlines, time blocks, and reminders.' }
        ]
      },
      {
        id: 'execution',
        stage: 4,
        label: 'Execution & Verification',
        shortRole: 'Action runner & quality gate',
        responsibility: 'Executes planned operations safely, gathers outputs from agents, and validates results before presenting them to the user.',
        status: 'Unverified',
        subModules: [
          { name: 'Task execution', status: 'Unverified', detail: 'Controlled execution pipeline for approved agent actions.' },
          { name: 'Result collection', status: 'Planned', detail: 'Aggregates structured outputs from multiple specialized agents.' },
          { name: 'Result verification', status: 'Planned', detail: 'Checks output consistency and prevents unverified or malformed responses.' }
        ]
      },
      {
        id: 'persistence',
        stage: 5,
        label: 'Persistence & Integrations',
        shortRole: 'Memory storage & external APIs',
        responsibility: 'Maintains durable state, long-term memory records, and controlled connectors to external tools.',
        status: 'Planned',
        subModules: [
          { name: 'Long-term memory', status: 'Planned', detail: 'Structured persistence for historical context, preferences, and past task outcomes.' }
        ]
      }
    ],
    sections: {
      overview: 'AgentOS is an autonomous personal assistant concept focused on coordinating specialized AI agents to manage tasks, memory, scheduling, and personal workflows. Rather than relying on a single monolithic prompt, AgentOS explores a modular multi-agent architecture with clear separation of concerns.',
      problemStatement: 'General-purpose chat assistants often lose context across multi-step personal workflows, struggle to separate planning from execution, and lack structured verification before acting on user data.',
      objectives: '1. Design a clear orchestration flow from user intent to verified output.\n2. Separate task management, memory retrieval, and scheduling into specialized agents.\n3. Protect experimental modules using feature flags.\n4. Document engineering decisions transparently as each component moves from concept to implementation.',
      systemArchitecture: 'The intended pipeline follows five stages: User Interface -> Master Orchestrator -> Specialized Agents (Task, Memory, Scheduling) -> Execution & Verification -> Persistence & Integrations. Use the interactive diagram above to inspect each node and its current implementation status.',
      agentResponsibilities: '- Master Orchestrator: Intent routing, decomposition, and coordination.\n- Task Agent: Actionable task breakdown and lifecycle tracking.\n- Memory Agent: Context storage and retrieval.\n- Scheduling Agent: Time-aware planning and reminders.',
      backendDesign: 'Intended to be built with Python and FastAPI exposing structured REST APIs for orchestrator requests, module status checks, and workflow persistence.',
      memoryDesign: 'Planned separation between short-term session state and structured long-term memory stored in a relational database (SQL) with clear scoping rules.',
      taskLifecycle: 'Input Received -> Intent Parsed -> Sub-tasks Assigned -> Agent Execution -> Result Collection -> Verification Gate -> User Response & Memory Update.',
      securityConsiderations: 'Strict separation between read-only analysis and state-changing actions, feature-flag-based module protection, input validation, and no hardcoded credentials.',
      challenges: 'Designing reliable inter-agent contracts, preventing cascading errors during multi-step execution, and keeping the architecture simple enough to iterate on as a student engineering project.',
      currentStatus: 'Currently in active architectural design and early experimental development. Individual module statuses are tracked honestly in the interactive architecture explorer above.',
      futureImprovements: 'Incremental implementation of core FastAPI endpoints, unit-tested Task Agent workflows, structured SQL memory persistence, and optional voice interaction.',
      githubNote: 'Repository link can be configured in the Admin Dashboard once published.',
      liveDemoNote: 'No live deployment yet. Live demonstration link will be added once a verified build is hosted.'
    }
  },
  {
    id: 'skillmatch',
    slug: 'skillmatch',
    title: 'SkillMatch — Skill Matching Application',
    shortDescription: 'SkillMatch is a software application project currently in progress. Implementation details are being documented as development progresses.',
    category: 'Full Stack Web Development',
    status: 'In Progress',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Python', 'FastAPI', 'SQL'],
    githubUrl: '',
    liveUrl: '',
    featured: true,
    isSkillMatch: true,
    documentationPending: true,
    skillMatchFields: {
      problemStatement: 'Pending owner documentation. Edit this field in the Admin Dashboard.',
      frontendArchitecture: 'Pending owner documentation.',
      backendArchitecture: 'Pending owner documentation.',
      databaseDesign: 'Pending owner documentation.',
      matchingLogic: 'Pending owner documentation.',
      apis: 'Pending owner documentation.',
      implementedFeatures: 'Pending owner documentation.',
      challenges: 'Pending owner documentation.'
    }
  }
];

const DEFAULT_TECH_LAB = [
  {
    id: 'lab-1',
    title: 'Multi-Agent Orchestration Pattern Notes',
    category: 'AI Experiments',
    status: 'In Progress',
    summary: 'Architectural exploration of how a Master Orchestrator can route structured tasks to specialized agents with verification gates.',
    technologies: ['Python', 'FastAPI', 'REST APIs'],
    content: '## Exploration Goal\nUnderstanding how to decompose a user request into deterministic sub-tasks without creating brittle agent loops.\n\n## Key Questions\n- How should the Master Orchestrator validate outputs from a Task Agent?\n- When should feature flags isolate an experimental agent module?\n\n*Status: Active learning note — no fabricated benchmarks.*',
    updatedAt: '2026-12-01'
  },
  {
    id: 'lab-2',
    title: 'FastAPI REST Endpoint Structure & Validation',
    category: 'Backend Experiments',
    status: 'In Progress',
    summary: 'Exploring clean route organization, request/response schemas, and error handling in Python FastAPI.',
    technologies: ['Python', 'FastAPI', 'REST APIs'],
    content: '## Focus Areas\n- Defining clear JSON contracts for frontend integration.\n- Handling HTTP status codes consistently.\n- Connecting FastAPI routes to SQL-backed persistence.',
    updatedAt: '2026-12-10'
  }
];

const DEFAULT_ARTICLES = [
  {
    id: 'art-1',
    slug: 'python-data-structures-foundations',
    title: 'Python Core Data Structures: Lists, Tuples & Dictionaries in Practice',
    category: 'Python Tutorials',
    tags: ['Python', 'DSA', 'Fundamentals'],
    status: 'Published',
    readingTime: '4 min read',
    publishedAt: '2026-12-15',
    excerpt: 'A concise reference on choosing between lists, tuples, and dictionaries when solving everyday programming problems.',
    content: `# Python Core Data Structures\n\nChoosing the right built-in data structure makes Python code cleaner, faster, and easier to reason about.\n\n## Lists & Slicing\nLists are ordered, mutable sequences ideal for collections that change over time.\n\n\`\`\`python\nitems = ["html", "css", "js", "react", "python"]\nfrontend = items[:4]\nbackend = items[4:]\n\`\`\`\n\n## Tuples\nTuples are immutable sequences useful for fixed records like coordinates or configuration pairs.\n\n## Dictionaries\nDictionaries map unique keys to values with fast average-case lookups, making them essential for frequency counts, JSON payloads, and API responses.`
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
    content: `# Structuring Clean REST APIs\n\nWhen building full-stack applications, a clear API contract bridges the React frontend and Python backend.\n\n## Core Principles\n- Use nouns for resource paths (e.g., \`/projects\`, \`/skills\`).\n- Match HTTP methods to intent (\`GET\`, \`POST\`, \`PUT\`, \`DELETE\`).\n- Validate inputs early and return structured error messages.\n\n\`\`\`python\nfrom fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/health")\ndef health_check():\n    return {"status": "ok"}\n\`\`\``
  }
];

const DEFAULT_TIMELINE = [
  {
    id: 'tl-1',
    order: 1,
    date: 'Current Academic Year',
    category: 'Education',
    title: 'Second Year — B.Tech Computer Engineering',
    description: 'Building core engineering foundations across programming, data structures, databases, and web technologies.'
  },
  {
    id: 'tl-2',
    order: 2,
    date: 'Ongoing',
    category: 'Projects',
    title: 'Started Designing AgentOS & SkillMatch',
    description: 'Exploring multi-agent orchestration concepts in AgentOS and documenting full-stack software architecture for SkillMatch.'
  },
  {
    id: 'tl-3',
    order: 3,
    date: 'Ongoing',
    category: 'Career Goals',
    title: 'Advancing in Full Stack & AI Agent Engineering',
    description: 'Developing practical, well-tested projects using React.js, Python, FastAPI, SQL, and Git/GitHub.'
  }
];

const DEFAULT_CURRENTLY_BUILDING = {
  focusSummary: 'Strengthening full-stack engineering fundamentals while designing modular AI agent workflows.',
  currentProjects: [
    'AgentOS — Designing the Master Orchestrator and specialized agent contracts',
    'SkillMatch — Documenting and developing core application structure'
  ],
  learningTopics: [
    'FastAPI backend architecture & REST API design',
    'React.js component patterns & state management',
    'SQL relational modeling & queries',
    'Basic DSA fundamentals & Python problem solving'
  ],
  technicalGoals: [
    'Ship clean, well-documented codebases on GitHub',
    'Move AgentOS modules from Planned to Implemented with verification',
    'Complete full documentation and core build of SkillMatch'
  ],
  activeExperiments: [
    'Feature-flag-based module isolation for AI agents',
    'Retrieval-grounded portfolio assistant patterns'
  ]
};

// ============================================================================
// 3. UTILITY HELPERS (MARKDOWN, TOC, GEMINI API WITH BACKOFF)
// ============================================================================
function extractHeadings(markdown = '') {
  const lines = markdown.split('\n');
  const headings = [];
  lines.forEach((line, idx) => {
    const match = line.match(/^(#{1,3})\s+(.+)$/);
    if (match) {
      headings.push({
        id: `heading-${idx}`,
        level: match[1].length,
        text: match[2].trim()
      });
    }
  });
  return headings;
}

function SimpleMarkdown({ content = '' }) {
  const lines = content.split('\n');
  const elements = [];
  let inCodeBlock = false;
  let codeLines = [];
  let codeLang = '';

  lines.forEach((line, idx) => {
    if (line.trim().startsWith('```')) {
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeLang = line.trim().slice(3).trim();
        codeLines = [];
      } else {
        inCodeBlock = false;
        elements.push(
          <div key={`code-${idx}`} className="my-4 rounded-xl overflow-hidden border border-[#4F8CFF]/25 bg-[#080B14]">
            <div className="px-4 py-1.5 bg-[#0E1423] border-b border-white/10 flex items-center justify-between text-xs font-mono text-[#A0AEC0]">
              <span>{codeLang || 'code'}</span>
              <span className="text-[#22D3EE]">snippet</span>
            </div>
            <pre className="p-4 overflow-x-auto text-sm font-mono text-[#F5F7FF] leading-relaxed">
              <code>{codeLines.join('\n')}</code>
            </pre>
          </div>
        );
      }
      return;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      return;
    }

    const hMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const text = hMatch[2].trim();
      const cls = level === 1
        ? 'text-2xl font-bold text-[#F5F7FF] mt-6 mb-3 font-heading'
        : level === 2
          ? 'text-xl font-semibold text-[#F5F7FF] mt-5 mb-2 font-heading border-b border-white/10 pb-1'
          : 'text-lg font-semibold text-[#22D3EE] mt-4 mb-2 font-heading';
      elements.push(<div key={idx} id={`heading-${idx}`} className={cls}>{text}</div>);
      return;
    }

    if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      elements.push(
        <li key={idx} className="ml-5 list-disc text-[#A0AEC0] leading-relaxed my-1">
          {line.trim().slice(2)}
        </li>
      );
      return;
    }

    if (line.trim() === '') {
      elements.push(<div key={idx} className="h-2" />);
      return;
    }

    // Inline code formatting
    const parts = line.split(/(`[^`]+`)/g);
    elements.push(
      <p key={idx} className="text-[#A0AEC0] leading-relaxed my-1.5">
        {parts.map((part, pIdx) =>
          part.startsWith('`') && part.endsWith('`') ? (
            <code key={pIdx} className="px-1.5 py-0.5 rounded bg-[#0E1423] border border-white/10 font-mono text-xs text-[#22D3EE]">
              {part.slice(1, -1)}
            </code>
          ) : (
            <span key={pIdx}>{part}</span>
          )
        )}
      </p>
    );
  });

  return <div className="space-y-1">{elements}</div>;
}

async function callGeminiWithBackoff(systemPrompt, userQuery) {
  const apiKey = '';
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
  const payload = {
    contents: [{ parts: [{ text: userQuery }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] }
  };

  let delay = 1000;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        const result = await response.json();
        const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return { ok: true, text };
        return { ok: false, error: 'Empty response from AI model.' };
      }
      if (response.status === 429 || response.status >= 500) {
        await new Promise((r) => setTimeout(r, delay));
        delay *= 2;
        continue;
      }
      return { ok: false, error: `AI service returned status ${response.status}.` };
    } catch (err) {
      if (attempt === 3) {
        return { ok: false, error: 'Unable to reach AI service. Please check connection.' };
      }
      await new Promise((r) => setTimeout(r, delay));
      delay *= 2;
    }
  }
  return { ok: false, error: 'AI service is temporarily busy. Please try again shortly.' };
}

// ============================================================================
// 4. REUSABLE UI COMPONENTS
// ============================================================================
function StatusBadge({ status }) {
  const map = {
    'In Progress': 'bg-[#4F8CFF]/15 text-[#4F8CFF] border-[#4F8CFF]/40',
    'Planned': 'bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/40',
    'Completed': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    'Implemented': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    'Partially Implemented': 'bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/40',
    'Experimental': 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    'Unverified': 'bg-slate-500/20 text-slate-300 border-slate-500/40',
    'Archived': 'bg-slate-600/20 text-slate-400 border-slate-600/40',
    'Published': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    'Draft': 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    'Learning': 'bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/35',
    'Practiced': 'bg-[#4F8CFF]/15 text-[#93C5FD] border-[#4F8CFF]/35',
    'Independently implemented': 'bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/35',
    'Advanced practical experience': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
  };
  const style = map[status] || 'bg-white/10 text-[#A0AEC0] border-white/15';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono border ${style}`}>
      {status}
    </span>
  );
}

function GlassCard({ children, className = '', onClick }) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl bg-[#131B2C]/80 backdrop-blur-md border border-white/10 hover:border-[#4F8CFF]/40 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.35)] ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/15 bg-[#0E1423]/60 p-8 text-center flex flex-col items-center justify-center">
      {Icon && (
        <div className="w-12 h-12 rounded-xl bg-[#4F8CFF]/10 border border-[#4F8CFF]/25 flex items-center justify-center text-[#4F8CFF] mb-3">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h4 className="text-[#F5F7FF] font-heading font-semibold text-base mb-1">{title}</h4>
      <p className="text-[#A0AEC0] text-sm max-w-md">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-4 px-4 py-2 rounded-xl bg-[#4F8CFF]/15 hover:bg-[#4F8CFF]/25 text-[#4F8CFF] border border-[#4F8CFF]/35 text-sm font-medium transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

function ConfirmDialog({ open, title, message, confirmLabel = 'Delete', onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-[#131B2C] border border-red-500/30 p-6 shadow-2xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400">
            <AlertCircle className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-heading font-bold text-[#F5F7FF]">{title}</h3>
        </div>
        <p className="text-sm text-[#A0AEC0] mb-6 leading-relaxed">{message}</p>
        <div className="flex items-center justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#F5F7FF] text-sm font-medium border border-white/10 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-xl bg-red-500/90 hover:bg-red-500 text-white text-sm font-medium transition-colors"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

function ToastContainer({ toasts, onDismiss }) {
  return (
    <div className="fixed bottom-4 right-4 z-[110] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl border backdrop-blur-md shadow-xl text-sm ${
            t.type === 'error'
              ? 'bg-[#1F121A]/95 border-red-500/40 text-red-200'
              : t.type === 'info'
                ? 'bg-[#131B2C]/95 border-[#22D3EE]/40 text-[#F5F7FF]'
                : 'bg-[#102221]/95 border-emerald-500/40 text-emerald-100'
          }`}
        >
          {t.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          ) : t.type === 'info' ? (
            <Info className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          )}
          <span className="flex-1 leading-snug">{t.message}</span>
          <button onClick={() => onDismiss(t.id)} className="text-white/50 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

function OrbitalUniverseVisual({ onSelectNode }) {
  const [activeOrbit, setActiveOrbit] = useState('core');
  const nodes = [
    { id: 'fullstack', label: 'Full Stack', x: 250, y: 52, color: '#4F8CFF', route: 'projects' },
    { id: 'agents', label: 'AI Agents', x: 430, y: 175, color: '#8B5CF6', route: 'project-detail:agentos' },
    { id: 'backend', label: 'FastAPI & SQL', x: 375, y: 365, color: '#22D3EE', route: 'professional' },
    { id: 'dsa', label: 'Python & DSA', x: 125, y: 365, color: '#4F8CFF', route: 'knowledge' },
    { id: 'lab', label: 'Tech Lab', x: 70, y: 175, color: '#8B5CF6', route: 'techlab' }
  ];

  return (
    <div className="relative w-full max-w-[460px] mx-auto aspect-square select-none">
      <svg viewBox="0 0 500 440" className="w-full h-full drop-shadow-[0_0_35px_rgba(79,140,255,0.2)]">
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4F8CFF" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#080B14" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F8CFF" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Ambient Core Glow */}
        <circle cx="250" cy="220" r="185" fill="url(#coreGlow)" />

        {/* Orbital Rings */}
        <circle cx="250" cy="220" r="170" fill="none" stroke="url(#ringGrad)" strokeWidth="1" strokeDasharray="6 6" className="animate-spin-slow" style={{ transformOrigin: '250px 220px' }} />
        <circle cx="250" cy="220" r="118" fill="none" stroke="#4F8CFF" strokeOpacity="0.25" strokeWidth="1" />
        <circle cx="250" cy="220" r="68" fill="none" stroke="#22D3EE" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 5" />

        {/* Connecting Constellation Lines */}
        {nodes.map((n) => (
          <line
            key={`line-${n.id}`}
            x1="250"
            y1="220"
            x2={n.x}
            y2={n.y}
            stroke={activeOrbit === n.id ? n.color : '#4F8CFF'}
            strokeOpacity={activeOrbit === n.id ? '0.85' : '0.22'}
            strokeWidth={activeOrbit === n.id ? '2' : '1'}
          />
        ))}

        {/* Center Core */}
        <g
          className="cursor-pointer"
          onMouseEnter={() => setActiveOrbit('core')}
          onClick={() => onSelectNode('about')}
        >
          <circle cx="250" cy="220" r="44" fill="#0E1423" stroke="#4F8CFF" strokeWidth="2" />
          <circle cx="250" cy="220" r="36" fill="#131B2C" stroke="#22D3EE" strokeOpacity="0.4" strokeWidth="1" />
          <text x="250" y="216" textAnchor="middle" fill="#F5F7FF" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            CORE
          </text>
          <text x="250" y="232" textAnchor="middle" fill="#22D3EE" fontSize="9" fontFamily="JetBrains Mono, monospace">
            B.TECH CE
          </text>
        </g>

        {/* Orbiting Interactive Nodes */}
        {nodes.map((n) => (
          <g
            key={n.id}
            className="cursor-pointer transition-transform"
            onMouseEnter={() => setActiveOrbit(n.id)}
            onClick={() => onSelectNode(n.route)}
          >
            <circle
              cx={n.x}
              cy={n.y}
              r={activeOrbit === n.id ? '28' : '23'}
              fill="#0E1423"
              stroke={n.color}
              strokeWidth={activeOrbit === n.id ? '2.5' : '1.5'}
            />
            <circle cx={n.x} cy={n.y} r="5" fill={n.color} />
            <rect
              x={n.x - 46}
              y={n.y + 30}
              width="92"
              height="20"
              rx="6"
              fill="#080B14"
              fillOpacity="0.9"
              stroke={n.color}
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <text
              x={n.x}
              y={n.y + 43}
              textAnchor="middle"
              fill="#F5F7FF"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="text-center mt-1 text-xs font-mono text-[#A0AEC0]">
        Click any orbital node to navigate the universe
      </div>
    </div>
  );
}

// ============================================================================
// 5. GLOBAL OVERLAYS: SEARCH (CTRL+K), TERMINAL, AI ASSISTANT
// ============================================================================
function CommandSearchModal({ open, onClose, data, onNavigate }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const items = useMemo(() => {
    const list = [];
    // Published Projects
    data.projects.forEach((p) => {
      list.push({
        id: `proj-${p.id}`,
        type: 'Projects',
        title: p.title,
        subtitle: `${p.status} · ${p.category}`,
        keywords: `${p.title} ${p.shortDescription} ${(p.technologies || []).join(' ')}`,
        route: `project-detail:${p.id}`
      });
    });
    // Published Articles ONLY
    data.articles.filter((a) => a.status === 'Published').forEach((a) => {
      list.push({
        id: `art-${a.id}`,
        type: 'Knowledge',
        title: a.title,
        subtitle: `${a.category} · ${a.readingTime}`,
        keywords: `${a.title} ${a.excerpt} ${(a.tags || []).join(' ')}`,
        route: `article:${a.id}`
      });
    });
    // Tech Lab
    data.techLab.forEach((l) => {
      list.push({
        id: `lab-${l.id}`,
        type: 'Tech Lab',
        title: l.title,
        subtitle: `${l.category} · ${l.status}`,
        keywords: `${l.title} ${l.summary} ${(l.technologies || []).join(' ')}`,
        route: `lab-detail:${l.id}`
      });
    });
    // Skills
    data.skills.forEach((s) => {
      list.push({
        id: `skill-${s.id}`,
        type: 'Skills',
        title: s.name,
        subtitle: `${s.category} · Self-Reported (${s.level})`,
        keywords: `${s.name} ${s.category} ${s.evidence || ''}`,
        route: 'professional'
      });
    });
    // Timeline
    data.timeline.forEach((t) => {
      list.push({
        id: `tl-${t.id}`,
        type: 'Timeline',
        title: t.title,
        subtitle: `${t.date} · ${t.category}`,
        keywords: `${t.title} ${t.description} ${t.category}`,
        route: 'journey'
      });
    });
    return list;
  }, [data]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== 'All' && item.type !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
      );
    });
  }, [items, query, category]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, category]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      onNavigate(filtered[selectedIndex].route);
      onClose();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!open) return null;

  const categories = ['All', 'Projects', 'Knowledge', 'Tech Lab', 'Skills', 'Timeline'];

  return (
    <div className="fixed inset-0 z-[95] flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/75 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#0E1423] border border-[#4F8CFF]/40 shadow-[0_20px_60px_rgba(0,0,0,0.7)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-5 h-5 text-[#4F8CFF]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search published projects, knowledge, tech lab, skills, timeline..."
            className="flex-1 bg-transparent text-[#F5F7FF] placeholder-[#A0AEC0]/60 text-sm focus:outline-none"
          />
          <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[11px] font-mono text-[#A0AEC0]">
            ESC
          </span>
          <button onClick={onClose} className="text-[#A0AEC0] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/10 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
                category === cat
                  ? 'bg-[#4F8CFF]/20 text-[#4F8CFF] border border-[#4F8CFF]/40'
                  : 'text-[#A0AEC0] hover:bg-white/5 border border-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#A0AEC0]">
              No published items matched "{query}".
            </div>
          ) : (
            filtered.slice(0, 20).map((item, idx) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.route);
                  onClose();
                }}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                  idx === selectedIndex
                    ? 'bg-[#4F8CFF]/15 border border-[#4F8CFF]/35'
                    : 'border border-transparent hover:bg-white/5'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[#F5F7FF] truncate">{item.title}</div>
                  <div className="text-xs text-[#A0AEC0] truncate">{item.subtitle}</div>
                </div>
                <span className="shrink-0 px-2 py-0.5 rounded bg-[#131B2C] border border-white/10 text-[10px] font-mono text-[#22D3EE]">
                  {item.type}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2 bg-[#080B14] border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-[#A0AEC0]">
          <span>↑↓ Navigate · ↵ Open · Searches published public content only</span>
          <span>{filtered.length} results</span>
        </div>
      </div>
    </div>
  );
}

function InteractiveTerminal({ open, onClose, data, onNavigate }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'PERSONAL DIGITAL UNIVERSE — Interactive Command Shell v1.0' },
    { type: 'system', text: 'Sandboxed read-only terminal. Type "help" to view available commands.' }
  ]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [cmdIdx, setCmdIdx] = useState(-1);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setCmdHistory((prev) => [raw.trim(), ...prev.slice(0, 29)]);
    setCmdIdx(-1);

    const out = [{ type: 'input', text: `visitor@universe:~$ ${raw.trim()}` }];

    switch (cmd) {
      case 'help':
        out.push({
          type: 'output',
          text: [
            'Available commands:',
            '  help        - Show this command list',
            '  about       - Display public identity & education',
            '  skills      - List self-reported technical skills',
            '  projects    - List published projects & statuses',
            '  agentos     - Inspect AgentOS architecture summary',
            '  skillmatch  - Inspect SkillMatch status',
            '  journey     - Show development timeline milestones',
            '  contact     - Display public contact links',
            '  clear       - Clear terminal output'
          ].join('\n')
        });
        break;
      case 'about':
        out.push({
          type: 'output',
          text: `${data.profile.fullName}\n${data.profile.headline}\n\n${data.profile.about.educationalBackground}\nCurrent Focus: ${data.profile.about.currentFocus}`
        });
        break;
      case 'skills': {
        const grouped = {};
        data.skills.forEach((s) => {
          grouped[s.category] = grouped[s.category] || [];
          grouped[s.category].push(`${s.name} [${s.level}]`);
        });
        const lines = ['Self-Reported Skills (no fabricated percentages):'];
        Object.entries(grouped).forEach(([cat, list]) => {
          lines.push(`\n[${cat}]\n  ${list.join(', ')}`);
        });
        out.push({ type: 'output', text: lines.join('\n') });
        break;
      }
      case 'projects': {
        const lines = data.projects.map(
          (p, i) => `${i + 1}. ${p.title} — Status: ${p.status}\n   ${p.shortDescription}`
        );
        out.push({ type: 'output', text: lines.join('\n\n') });
        break;
      }
      case 'agentos': {
        const p = data.projects.find((x) => x.id === 'agentos');
        if (p) {
          const nodes = (p.architectureNodes || [])
            .map((n) => `  -> ${n.label} [${n.status}]: ${n.shortRole}`)
            .join('\n');
          out.push({
            type: 'output',
            text: `${p.title} (${p.status})\n${p.shortDescription}\n\nArchitecture Flow:\n${nodes}`
          });
        } else {
          out.push({ type: 'output', text: 'AgentOS profile not found.' });
        }
        break;
      }
      case 'skillmatch': {
        const p = data.projects.find((x) => x.id === 'skillmatch');
        out.push({
          type: 'output',
          text: p
            ? `${p.title} (${p.status})\nNotice: ${p.documentationPending ? 'Implementation details being documented.' : p.shortDescription}`
            : 'SkillMatch profile not found.'
        });
        break;
      }
      case 'journey': {
        const sorted = [...data.timeline].sort((a, b) => (a.order || 0) - (b.order || 0));
        const lines = sorted.map((t) => `[${t.date}] (${t.category}) ${t.title} — ${t.description}`);
        out.push({ type: 'output', text: lines.join('\n') });
        break;
      }
      case 'contact':
        out.push({
          type: 'output',
          text: `Email: ${data.profile.email}\nGitHub: ${data.profile.githubUrl || 'Not configured yet'}\nLinkedIn: ${data.profile.linkedinUrl || 'Not configured yet'}\nInterests: ${data.profile.collaborationInterests}`
        });
        break;
      case 'clear':
        setHistory([{ type: 'system', text: 'Terminal cleared. Type "help" for commands.' }]);
        setInput('');
        return;
      default:
        out.push({
          type: 'error',
          text: `Command not recognized: "${raw.trim()}". Type "help" to see valid read-only commands.`
        });
    }

    setHistory((prev) => [...prev, ...out]);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      runCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextIdx = Math.min(cmdIdx + 1, cmdHistory.length - 1);
        setCmdIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdIdx <= 0) {
        setCmdIdx(-1);
        setInput('');
      } else {
        const nextIdx = cmdIdx - 1;
        setCmdIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full sm:max-w-3xl h-[75vh] sm:h-[520px] rounded-t-2xl sm:rounded-2xl bg-[#080B14] border border-[#22D3EE]/40 shadow-[0_0_50px_rgba(34,211,238,0.18)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 bg-[#0E1423] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-400/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-mono text-xs text-[#22D3EE] ml-2">universe://terminal (sandboxed)</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => { onNavigate('projects'); onClose(); }}
              className="text-xs font-mono text-[#A0AEC0] hover:text-[#4F8CFF] px-2 py-1 rounded bg-white/5"
            >
              Open Projects
            </button>
            <button onClick={onClose} className="text-[#A0AEC0] hover:text-white p-1">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 font-mono text-xs sm:text-sm space-y-2.5">
          {history.map((item, idx) => (
            <pre
              key={idx}
              className={`whitespace-pre-wrap break-words leading-relaxed ${
                item.type === 'input'
                  ? 'text-[#22D3EE]'
                  : item.type === 'error'
                    ? 'text-red-400'
                    : item.type === 'system'
                      ? 'text-[#8B5CF6]'
                      : 'text-[#F5F7FF]/90'
              }`}
            >
              {item.text}
            </pre>
          ))}
          <div ref={bottomRef} />
        </div>

        <div className="px-4 py-3 bg-[#0E1423] border-t border-white/10 flex items-center gap-2 font-mono text-sm">
          <span className="text-[#22D3EE] shrink-0">visitor@universe:~$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type help, about, skills, projects, agentos..."
            className="flex-1 bg-transparent text-[#F5F7FF] placeholder-[#A0AEC0]/50 focus:outline-none"
          />
          <button
            onClick={() => runCommand(input)}
            className="px-3 py-1 rounded-lg bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/30 text-xs hover:bg-[#22D3EE]/25"
          >
            Run
          </button>
        </div>
      </div>
    </div>
  );
}

function PersonalAIAssistant({ open, onClose, data, onNavigate }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am the grounded AI Assistant for Personal Digital Universe. I answer questions strictly using published public portfolio content. Ask about skills, AgentOS, SkillMatch, or current learning focus.',
      sources: [{ label: 'About Me', route: 'about' }, { label: 'Projects', route: 'projects' }]
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [requestCount, setRequestCount] = useState(0);
  const MAX_SESSION_REQUESTS = 12;
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const quickPrompts = [
    'Who is the owner of this portfolio?',
    'What technologies are listed?',
    'Explain AgentOS architecture & status',
    'What is SkillMatch?'
  ];

  const handleSend = async (textOverride) => {
    const query = (textOverride ?? input).trim();
    if (!query || loading) return;

    if (requestCount >= MAX_SESSION_REQUESTS) {
      setMessages((prev) => [
        ...prev,
        { role: 'user', text: query },
        {
          role: 'assistant',
          text: 'Session rate limit reached (12 questions per session) to protect API usage. Please explore the public sections directly or use the Contact page.',
          sources: [{ label: 'Contact', route: 'contact' }]
        }
      ]);
      setInput('');
      return;
    }

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setLoading(true);
    setRequestCount((c) => c + 1);

    // Strictly build context ONLY from published public data (NO drafts, NO contact messages, NO admin config)
    const publicContext = {
      profile: {
        fullName: data.profile.fullName,
        headline: data.profile.headline,
        supportingStatement: data.profile.supportingStatement,
        availability: data.profile.availabilityStatus,
        about: data.profile.about,
        email: data.profile.email,
        collaborationInterests: data.profile.collaborationInterests
      },
      education: data.education,
      skills: data.skills.map((s) => ({ name: s.name, category: s.category, selfReportedLevel: s.level, evidence: s.evidence })),
      projects: data.projects.map((p) => ({
        id: p.id,
        title: p.title,
        status: p.status,
        shortDescription: p.shortDescription,
        technologies: p.technologies,
        documentationPending: !!p.documentationPending,
        architectureNodes: p.architectureNodes?.map((n) => ({ label: n.label, status: n.status, responsibility: n.responsibility }))
      })),
      publishedArticles: data.articles
        .filter((a) => a.status === 'Published')
        .map((a) => ({ title: a.title, category: a.category, excerpt: a.excerpt })),
      currentlyBuilding: data.currentlyBuilding,
      timeline: data.timeline
    };

    const systemPrompt = `You are the Personal Digital Universe AI Assistant.
STRICT GROUNDING RULES:
1. Answer ONLY using the provided JSON public portfolio data below.
2. NEVER invent work experience, internships, certifications, metrics, stars, or unverified skills.
3. Clearly state when information is unavailable or marked as "Implementation details being documented" or "[Editable Placeholder]".
4. Keep responses concise, helpful, and professional.
5. Never claim to have access to private messages, drafts, or admin settings.

PUBLIC PORTFOLIO DATA:
${JSON.stringify(publicContext)}`;

    const res = await callGeminiWithBackoff(systemPrompt, query);

    // Determine relevant source links based on query keywords
    const qLower = query.toLowerCase();
    const sources = [];
    if (qLower.includes('agentos') || qLower.includes('agent')) sources.push({ label: 'AgentOS Details', route: 'project-detail:agentos' });
    if (qLower.includes('skillmatch')) sources.push({ label: 'SkillMatch Details', route: 'project-detail:skillmatch' });
    if (qLower.includes('skill') || qLower.includes('tech') || qLower.includes('python') || qLower.includes('react')) sources.push({ label: 'Professional Profile', route: 'professional' });
    if (qLower.includes('contact') || qLower.includes('email')) sources.push({ label: 'Contact Page', route: 'contact' });
    if (qLower.includes('learn') || qLower.includes('building')) sources.push({ label: 'Currently Building', route: 'building' });
    if (sources.length === 0) sources.push({ label: 'About Me', route: 'about' }, { label: 'Projects', route: 'projects' });

    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        text: res.ok
          ? res.text
          : `AI Assistant Notice: ${res.error} You can browse all verified public sections directly using the links below.`,
        sources
      }
    ]);
    setLoading(false);
  };

  if (!open) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[85] w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] max-h-[82vh] rounded-2xl bg-[#0E1423] border border-[#8B5CF6]/45 shadow-[0_20px_60px_rgba(0,0,0,0.65)] flex flex-col overflow-hidden">
      <div className="px-4 py-3 bg-[#131B2C] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] flex items-center justify-center text-white">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-heading font-semibold text-[#F5F7FF]">Universe AI Assistant</div>
            <div className="text-[11px] font-mono text-[#22D3EE]">Grounded in public data only</div>
          </div>
        </div>
        <button onClick={onClose} className="text-[#A0AEC0] hover:text-white p-1">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div
              className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                m.role === 'user'
                  ? 'bg-[#4F8CFF] text-white rounded-br-sm'
                  : 'bg-[#131B2C] border border-white/10 text-[#F5F7FF] rounded-bl-sm'
              }`}
            >
              {m.text}
            </div>
            {m.sources && m.sources.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {m.sources.map((src, sIdx) => (
                  <button
                    key={sIdx}
                    onClick={() => {
                      onNavigate(src.route);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#4F8CFF]/10 hover:bg-[#4F8CFF]/20 border border-[#4F8CFF]/30 text-[11px] font-mono text-[#4F8CFF]"
                  >
                    <ExternalLink className="w-3 h-3" />
                    {src.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] px-2">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            Querying published portfolio context...
          </div>
        )}
        <div ref={endRef} />
      </div>

      {messages.length <= 2 && (
        <div className="px-3 pb-2 flex flex-wrap gap-1.5">
          {quickPrompts.map((qp) => (
            <button
              key={qp}
              onClick={() => handleSend(qp)}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[#A0AEC0] hover:text-[#F5F7FF] transition-colors text-left"
            >
              {qp}
            </button>
          ))}
        </div>
      )}

      <div className="p-3 bg-[#080B14] border-t border-white/10 flex items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask about projects, skills, or background..."
          className="flex-1 bg-[#131B2C] border border-white/10 rounded-xl px-3 py-2 text-sm text-[#F5F7FF] placeholder-[#A0AEC0]/50 focus:outline-none focus:border-[#4F8CFF]"
        />
        <button
          onClick={() => handleSend()}
          disabled={loading || !input.trim()}
          className="p-2.5 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 6. PUBLIC PAGES
// ============================================================================
function HomePage({ data, onNavigate, onOpenTerminal, onOpenAI, onToast }) {
  const { profile, projects, currentlyBuilding, settings } = data;
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 2);

  const handleDownloadResume = () => {
    if (profile.resumeUrl) {
      window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
    } else {
      onToast('Resume file has not been uploaded yet. The owner can upload or link a Resume PDF in the Admin Dashboard.', 'info');
    }
  };

  return (
    <div className="space-y-16 pb-12">
      {/* HERO SECTION */}
      <section className="relative pt-4 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#131B2C] border border-[#22D3EE]/30 text-xs font-mono text-[#22D3EE]">
              <span className={`w-2 h-2 rounded-full ${profile.availabilityActive ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />
              <span>{profile.availabilityStatus}</span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-sm text-[#4F8CFF] tracking-wider uppercase">
                // PERSONAL DIGITAL UNIVERSE
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-[#F5F7FF] tracking-tight leading-[1.1]">
                Hello, I&apos;m{' '}
                <span className="bg-gradient-to-r from-[#4F8CFF] via-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
                  {profile.fullName}
                </span>
              </h1>
              <h2 className="text-lg sm:text-xl font-heading font-medium text-[#F5F7FF]/90">
                {profile.headline}
              </h2>
              <p className="text-base text-[#A0AEC0] max-w-2xl leading-relaxed">
                {profile.supportingStatement}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] hover:opacity-95 text-white font-medium text-sm shadow-[0_0_25px_rgba(79,140,255,0.35)] transition-all"
              >
                <Compass className="w-4 h-4" />
                Explore My Universe
              </button>
              <button
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#131B2C] hover:bg-[#1a253b] text-[#F5F7FF] border border-white/15 font-medium text-sm transition-all"
              >
                <Rocket className="w-4 h-4 text-[#22D3EE]" />
                View My Projects
              </button>
              <button
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-[#F5F7FF] border border-white/10 text-sm transition-all"
              >
                <Download className="w-4 h-4 text-[#4F8CFF]" />
                Download Resume
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-[#A0AEC0] hover:text-[#F5F7FF] border border-white/10 text-sm transition-all"
              >
                <Mail className="w-4 h-4" />
                Contact
              </button>
            </div>

            {/* Social Links & Quick Launch */}
            <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-white/10">
              <div className="flex items-center gap-2">
                {profile.githubUrl ? (
                  <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#131B2C] border border-white/10 text-[#A0AEC0] hover:text-[#F5F7FF] hover:border-[#4F8CFF]/50">
                    <Github className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="text-xs font-mono text-[#A0AEC0]/70 px-2.5 py-1 rounded bg-white/5 border border-white/5">
                    GitHub: Configurable in Admin
                  </span>
                )}
                {profile.linkedinUrl && (
                  <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#131B2C] border border-white/10 text-[#A0AEC0] hover:text-[#F5F7FF] hover:border-[#4F8CFF]/50">
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
              </div>
              <div className="flex items-center gap-2 ml-auto">
                {settings.terminalEnabled && (
                  <button
                    onClick={onOpenTerminal}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E1423] border border-[#22D3EE]/35 text-[#22D3EE] text-xs font-mono hover:bg-[#22D3EE]/10"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    Launch Terminal
                  </button>
                )}
                {settings.aiAssistantEnabled && (
                  <button
                    onClick={onOpenAI}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E1423] border border-[#8B5CF6]/40 text-[#C4B5FD] text-xs font-mono hover:bg-[#8B5CF6]/15"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Ask AI Assistant
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <OrbitalUniverseVisual onSelectNode={onNavigate} />
          </div>
        </div>
      </section>

      {/* THREE IDENTITIES PILLARS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            icon: User,
            color: '#4F8CFF',
            title: 'Personal Identity',
            desc: 'Story, values, learning mindset, and honest engineering journey as a 2nd-year B.Tech Computer Engineering student.',
            route: 'about'
          },
          {
            icon: GraduationCap,
            color: '#8B5CF6',
            title: 'Professional Identity',
            desc: 'Education, transparent self-reported skills with evidence, career interests, and resume readiness.',
            route: 'professional'
          },
          {
            icon: Cpu,
            color: '#22D3EE',
            title: 'Technical Identity',
            desc: 'Interactive system architecture for AgentOS, SkillMatch documentation, Tech Lab experiments, and Knowledge Hub.',
            route: 'projects'
          }
        ].map((pillar) => (
          <GlassCard key={pillar.title} onClick={() => onNavigate(pillar.route)} className="p-6 group">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 border"
              style={{ backgroundColor: `${pillar.color}18`, borderColor: `${pillar.color}40`, color: pillar.color }}
            >
              <pillar.icon className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-heading font-semibold text-[#F5F7FF] mb-2 flex items-center justify-between">
              {pillar.title}
              <ChevronRight className="w-4 h-4 text-[#A0AEC0] group-hover:translate-x-1 group-hover:text-[#4F8CFF] transition-all" />
            </h3>
            <p className="text-sm text-[#A0AEC0] leading-relaxed">{pillar.desc}</p>
          </GlassCard>
        ))}
      </section>

      {/* FEATURED PROJECTS PREVIEW */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">// Featured Engineering</span>
            <h2 className="text-2xl font-heading font-bold text-[#F5F7FF] mt-1">Core Projects</h2>
          </div>
          <button
            onClick={() => onNavigate('projects')}
            className="text-sm font-mono text-[#4F8CFF] hover:underline flex items-center gap-1"
          >
            All Projects <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((proj) => (
            <GlassCard key={proj.id} onClick={() => onNavigate(`project-detail:${proj.id}`)} className="p-6 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono text-[#22D3EE]">{proj.category}</span>
                  <StatusBadge status={proj.status} />
                </div>
                <h3 className="text-xl font-heading font-bold text-[#F5F7FF] group-hover:text-[#4F8CFF] transition-colors mb-2">
                  {proj.title}
                </h3>
                <p className="text-sm text-[#A0AEC0] leading-relaxed mb-4">
                  {proj.shortDescription}
                </p>
                {proj.documentationPending && (
                  <div className="mb-4 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300">
                    Implementation details being documented.
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {(proj.technologies || []).slice(0, 4).map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-[#080B14] border border-white/10 text-[11px] font-mono text-[#A0AEC0]">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-mono text-[#4F8CFF] flex items-center gap-1">
                  Inspect <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* CURRENTLY BUILDING PREVIEW */}
      <section>
        <GlassCard className="p-6 sm:p-8 bg-gradient-to-br from-[#131B2C]/90 to-[#0E1423]/90">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono text-[#8B5CF6] uppercase tracking-wider">// Live Focus</span>
              <h2 className="text-2xl font-heading font-bold text-[#F5F7FF] mt-1">What I&apos;m Building Now</h2>
            </div>
            <button
              onClick={() => onNavigate('building')}
              className="px-4 py-2 rounded-xl bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/25 border border-[#8B5CF6]/35 text-[#C4B5FD] text-xs font-mono self-start"
            >
              View Full Focus Board
            </button>
          </div>
          <p className="text-sm text-[#A0AEC0] mb-6">{currentlyBuilding.focusSummary}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#080B14]/70 border border-white/10">
              <div className="text-xs font-mono text-[#22D3EE] mb-2">ACTIVE PROJECTS</div>
              <ul className="space-y-2 text-sm text-[#F5F7FF]/90">
                {(currentlyBuilding.currentProjects || []).map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-[#4F8CFF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-[#080B14]/70 border border-white/10">
              <div className="text-xs font-mono text-[#8B5CF6] mb-2">LEARNING TOPICS</div>
              <ul className="space-y-2 text-sm text-[#F5F7FF]/90">
                {(currentlyBuilding.learningTopics || []).map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}

function AboutPage({ data, onNavigate }) {
  const { profile, timeline } = data;
  const about = profile.about || {};
  const sortedTimeline = [...timeline].sort((a, b) => (a.order || 0) - (b.order || 0));

  const sections = [
    { label: 'Personal Introduction', value: about.personalIntro, icon: User },
    { label: 'Educational Background', value: about.educationalBackground, icon: GraduationCap },
    { label: 'Technical Interests', value: about.technicalInterests, icon: Cpu },
    { label: 'Development Journey', value: about.developmentJourney, icon: Compass },
    { label: 'Personal Values', value: about.personalValues, icon: Shield },
    { label: 'Career Goals', value: about.careerGoals, icon: Rocket },
    { label: 'Current Focus', value: about.currentFocus, icon: Activity },
    { label: 'What I Am Building', value: about.whatImBuilding, icon: Wrench },
    { label: 'What I Am Learning', value: about.whatImLearning, icon: BookOpen }
  ];

  return (
    <div className="space-y-10 pb-12">
      <div>
        <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">// Identity & Story</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">About Me</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          Honest overview of my background, engineering interests, and learning direction. Sections marked as placeholders can be customized directly from the private Admin Dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {sections.map((sec) => (
          <GlassCard key={sec.label} className="p-5 flex flex-col">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#4F8CFF]/15 border border-[#4F8CFF]/30 flex items-center justify-center text-[#4F8CFF]">
                <sec.icon className="w-4 h-4" />
              </div>
              <h3 className="font-heading font-semibold text-[#F5F7FF] text-sm">{sec.label}</h3>
            </div>
            <p className="text-sm text-[#A0AEC0] leading-relaxed flex-1 whitespace-pre-line">
              {sec.value || '[Editable Placeholder]'}
            </p>
          </GlassCard>
        ))}
      </div>

      {/* Embedded Journey Timeline Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-heading font-bold text-[#F5F7FF]">Journey Timeline Preview</h2>
          <button onClick={() => onNavigate('journey')} className="text-xs font-mono text-[#4F8CFF] hover:underline">
            Open Full Timeline →
          </button>
        </div>
        <div className="space-y-3">
          {sortedTimeline.slice(0, 4).map((item) => (
            <GlassCard key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="px-3 py-1 rounded-lg bg-[#080B14] border border-[#22D3EE]/30 text-xs font-mono text-[#22D3EE] shrink-0 self-start">
                {item.date}
              </span>
              <div className="flex-1">
                <div className="text-sm font-heading font-semibold text-[#F5F7FF]">{item.title}</div>
                <div className="text-xs text-[#A0AEC0] mt-0.5">{item.description}</div>
              </div>
              <StatusBadge status={item.category} />
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProfessionalPage({ data, onToast }) {
  const { profile, education, skills, experiences, certifications, achievements, settings } = data;
  const [ghRepos, setGhRepos] = useState([]);
  const [ghStatus, setGhStatus] = useState('idle'); // idle | loading | ok | error
  const [ghLastSync, setGhLastSync] = useState(null);

  const groupedSkills = useMemo(() => {
    const groups = {};
    skills.forEach((s) => {
      if (!groups[s.category]) groups[s.category] = [];
      groups[s.category].push(s);
    });
    return groups;
  }, [skills]);

  const fetchGitHub = useCallback(async () => {
    if (!settings.githubUsername) return;
    setGhStatus('loading');
    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(settings.githubUsername)}/repos?sort=updated&per_page=6`);
      if (!res.ok) throw new Error('GitHub API request failed');
      const json = await res.json();
      setGhRepos(Array.isArray(json) ? json : []);
      setGhLastSync(new Date().toLocaleTimeString());
      setGhStatus('ok');
    } catch {
      setGhStatus('error');
    }
  }, [settings.githubUsername]);

  useEffect(() => {
    if (settings.githubUsername) {
      fetchGitHub();
    }
  }, [settings.githubUsername, fetchGitHub]);

  return (
    <div className="space-y-12 pb-12">
      <div>
        <span className="text-xs font-mono text-[#4F8CFF] uppercase tracking-wider">// Engineering Credentials</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">Professional Profile</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          Education, transparently documented self-reported skills, career interests, and resume access.
        </p>
      </div>

      {/* Education & Resume */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#4F8CFF]" /> Education
          </h2>
          {education.map((edu) => (
            <GlassCard key={edu.id} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h3 className="font-heading font-semibold text-[#F5F7FF] text-lg">{edu.degree}</h3>
                <span className="text-xs font-mono text-[#22D3EE] px-2.5 py-1 rounded bg-[#080B14] border border-white/10">
                  {edu.period}
                </span>
              </div>
              <div className="text-sm text-[#4F8CFF] mb-2">{edu.institution}</div>
              <p className="text-sm text-[#A0AEC0]">{edu.details}</p>
            </GlassCard>
          ))}
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#22D3EE]" /> Resume
          </h2>
          <GlassCard className="p-5 space-y-4">
            <p className="text-sm text-[#A0AEC0]">
              {profile.resumeUrl
                ? `Current file: ${profile.resumeFileName || 'Resume PDF'}`
                : 'No resume PDF linked yet. The owner can upload or configure a resume URL in Admin -> Media & Resume.'}
            </p>
            <button
              onClick={() => {
                if (profile.resumeUrl) window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
                else onToast('Resume is not uploaded yet.', 'info');
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#4F8CFF]/15 hover:bg-[#4F8CFF]/25 border border-[#4F8CFF]/40 text-[#4F8CFF] text-sm font-medium"
            >
              <Download className="w-4 h-4" />
              {profile.resumeUrl ? 'Open / Download Resume' : 'Resume Pending Upload'}
            </button>
          </GlassCard>
        </div>
      </div>

      {/* Categorized Self-Reported Skills */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
              <Code2 className="w-5 h-5 text-[#8B5CF6]" /> Technical Skills (Self-Reported)
            </h2>
            <p className="text-xs font-mono text-[#A0AEC0] mt-1">
              Accuracy Notice: These are self-reported learning and development areas, not independently verified expert ratings. No percentage bars are used.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(groupedSkills).map(([category, catSkills]) => (
            <GlassCard key={category} className="p-5 space-y-3">
              <h3 className="font-heading font-semibold text-[#F5F7FF] border-b border-white/10 pb-2 flex items-center justify-between">
                <span>{category}</span>
                <span className="text-xs font-mono text-[#A0AEC0]">{catSkills.length} items</span>
              </h3>
              <div className="space-y-2.5">
                {catSkills.map((sk) => (
                  <div key={sk.id} className="p-3 rounded-xl bg-[#080B14]/70 border border-white/5 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[#F5F7FF]">{sk.name}</span>
                      <StatusBadge status={sk.level} />
                    </div>
                    {sk.evidence && (
                      <p className="text-xs text-[#A0AEC0]">{sk.evidence}</p>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Honest Empty States for Experience, Certifications, Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-[#4F8CFF]" /> Experience & Internships
          </h2>
          {experiences.length === 0 ? (
            <EmptyState
              icon={Briefcase}
              title="No Entries Added Yet"
              description="Work experience and internships will appear here once added by the owner in the Admin Dashboard."
            />
          ) : (
            experiences.map((exp) => (
              <GlassCard key={exp.id} className="p-4">
                <div className="font-semibold text-[#F5F7FF] text-sm">{exp.role}</div>
                <div className="text-xs text-[#4F8CFF]">{exp.organization} · {exp.period}</div>
                <p className="text-xs text-[#A0AEC0] mt-1.5">{exp.description}</p>
              </GlassCard>
            ))
          )}
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
            <Award className="w-4 h-4 text-[#22D3EE]" /> Certifications
          </h2>
          {certifications.length === 0 ? (
            <EmptyState
              icon={Award}
              title="No Certifications Listed"
              description="Verified certifications will be displayed here when added by the owner."
            />
          ) : (
            certifications.map((cert) => (
              <GlassCard key={cert.id} className="p-4">
                <div className="font-semibold text-[#F5F7FF] text-sm">{cert.title}</div>
                <div className="text-xs text-[#22D3EE]">{cert.issuer} · {cert.date}</div>
              </GlassCard>
            ))
          )}
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#8B5CF6]" /> Achievements
          </h2>
          {achievements.length === 0 ? (
            <EmptyState
              icon={Sparkles}
              title="No Achievements Listed"
              description="Academic and technical achievements will appear here once documented by the owner."
            />
          ) : (
            achievements.map((ach) => (
              <GlassCard key={ach.id} className="p-4">
                <div className="font-semibold text-[#F5F7FF] text-sm">{ach.title}</div>
                <div className="text-xs text-[#A0AEC0] mt-1">{ach.description}</div>
              </GlassCard>
            ))
          )}
        </div>
      </div>

      {/* GitHub Integration Panel */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
            <Github className="w-5 h-5 text-[#F5F7FF]" /> GitHub Integration
          </h2>
          {settings.githubUsername && (
            <div className="flex items-center gap-3 text-xs font-mono text-[#A0AEC0]">
              <span>@{settings.githubUsername}</span>
              {ghLastSync && <span className="text-[#22D3EE]">Synced: {ghLastSync}</span>}
              <button onClick={fetchGitHub} className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#F5F7FF]">
                <RefreshCw className={`w-3.5 h-3.5 ${ghStatus === 'loading' ? 'animate-spin' : ''}`} />
              </button>
            </div>
          )}
        </div>

        {!settings.githubUsername ? (
          <EmptyState
            icon={FolderGit2}
            title="GitHub Username Not Configured"
            description="Configure a public GitHub username in Admin -> Settings to fetch live public repositories. No repository statistics are fabricated."
          />
        ) : ghStatus === 'error' ? (
          <EmptyState
            icon={AlertCircle}
            title="Unable to Reach GitHub API"
            description="GitHub public API rate limit or network error occurred. Please check the username in Admin Settings or try syncing again."
            actionLabel="Retry Sync"
            onAction={fetchGitHub}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ghRepos.map((repo) => (
              <GlassCard key={repo.id} className="p-4 flex flex-col justify-between">
                <div>
                  <a href={repo.html_url} target="_blank" rel="noreferrer" className="font-heading font-semibold text-[#4F8CFF] hover:underline flex items-center gap-1.5">
                    {repo.name} <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <p className="text-xs text-[#A0AEC0] mt-1.5 line-clamp-2">
                    {repo.description || 'No description provided.'}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-[#A0AEC0]">
                  <span>{repo.language || 'Repository'}</span>
                  <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
                </div>
              </GlassCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectsPage({ data, onNavigate }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = data.projects.filter((p) => {
    if (statusFilter !== 'All' && p.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        (p.technologies || []).some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">// Engineering Showcase</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">Projects</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          Interactive system architectures, active engineering builds, and transparently tracked development statuses.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#A0AEC0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter projects by name or technology..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#131B2C] border border-white/10 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#4F8CFF]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['All', ...PROJECT_STATUSES].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                statusFilter === st
                  ? 'bg-[#4F8CFF]/20 text-[#4F8CFF] border border-[#4F8CFF]/40'
                  : 'bg-[#131B2C] text-[#A0AEC0] border border-white/10 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((proj) => (
          <GlassCard key={proj.id} onClick={() => onNavigate(`project-detail:${proj.id}`)} className="p-6 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono text-[#22D3EE]">{proj.category}</span>
                <StatusBadge status={proj.status} />
              </div>
              <h2 className="text-xl font-heading font-bold text-[#F5F7FF] group-hover:text-[#4F8CFF] transition-colors mb-2">
                {proj.title}
              </h2>
              <p className="text-sm text-[#A0AEC0] leading-relaxed mb-4">{proj.shortDescription}</p>
              {proj.documentationPending && (
                <div className="mb-4 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300">
                  Implementation details being documented.
                </div>
              )}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {(proj.technologies || []).map((t) => (
                  <span key={t} className="px-2.5 py-0.5 rounded-md bg-[#080B14] border border-white/10 text-xs font-mono text-[#A0AEC0]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-3 text-[#A0AEC0]">
                {proj.githubUrl && (
                  <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="hover:text-white flex items-center gap-1">
                    <Github className="w-3.5 h-3.5" /> Source
                  </a>
                )}
                {proj.liveUrl && (
                  <a href={proj.liveUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="hover:text-[#22D3EE] flex items-center gap-1">
                    <ExternalLink className="w-3.5 h-3.5" /> Demo
                  </a>
                )}
              </div>
              <span className="text-[#4F8CFF] flex items-center gap-1">
                Open Project Profile <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

function ProjectDetailPage({ project, onBack }) {
  const [selectedNodeId, setSelectedNodeId] = useState(project?.architectureNodes?.[0]?.id || null);

  if (!project) {
    return (
      <EmptyState
        icon={AlertCircle}
        title="Project Not Found"
        description="The requested project profile could not be located."
        actionLabel="Back to Projects"
        onAction={onBack}
      />
    );
  }

  const activeNode = project.architectureNodes?.find((n) => n.id === selectedNodeId) || project.architectureNodes?.[0];

  const agentOSSections = project.sections ? [
    ['1. Project Overview', project.sections.overview],
    ['2. Problem Statement', project.sections.problemStatement],
    ['3. Objectives', project.sections.objectives],
    ['4. System Architecture', project.sections.systemArchitecture],
    ['5. Agent Responsibilities', project.sections.agentResponsibilities],
    ['6. Backend Design', project.sections.backendDesign],
    ['7. Memory Design', project.sections.memoryDesign],
    ['8. Task Lifecycle', project.sections.taskLifecycle],
    ['9. Security Considerations', project.sections.securityConsiderations],
    ['10. Challenges', project.sections.challenges],
    ['11. Current Development Status', project.sections.currentStatus],
    ['12. Future Improvements', project.sections.futureImprovements],
    ['13. GitHub Repository', project.githubUrl || project.sections.githubNote],
    ['14. Live Demonstration', project.liveUrl || project.sections.liveDemoNote]
  ] : [];

  return (
    <div className="space-y-8 pb-12">
      <button onClick={onBack} className="inline-flex items-center gap-1.5 text-sm font-mono text-[#A0AEC0] hover:text-[#4F8CFF]">
        <ArrowLeft className="w-4 h-4" /> Back to Projects
      </button>

      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-mono text-[#22D3EE] uppercase">{project.category}</span>
          <StatusBadge status={project.status} />
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF]">{project.title}</h1>
        <p className="text-base text-[#A0AEC0] max-w-3xl leading-relaxed">{project.shortDescription}</p>
        <div className="flex flex-wrap gap-2">
          {(project.technologies || []).map((t) => (
            <span key={t} className="px-3 py-1 rounded-lg bg-[#131B2C] border border-white/10 text-xs font-mono text-[#F5F7FF]">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* SkillMatch Transparent Banner */}
      {project.documentationPending && (
        <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/35 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <div className="font-heading font-semibold text-amber-200">Implementation details being documented.</div>
            <p className="text-sm text-amber-200/80 mt-1">
              To maintain strict technical accuracy, no algorithms, database schemas, authentication flows, or AI capabilities are fabricated here. All fields below are editable by the owner in the Admin Dashboard as implementation is verified.
            </p>
          </div>
        </div>
      )}

      {/* AgentOS Interactive Architecture Explorer */}
      {project.architectureNodes && project.architectureNodes.length > 0 && (
        <GlassCard className="p-6 space-y-6">
          <div>
            <span className="text-xs font-mono text-[#22D3EE] uppercase">// Interactive System Architecture</span>
            <h2 className="text-xl font-heading font-bold text-[#F5F7FF] mt-1">
              Architecture Flow & Module Status Explorer
            </h2>
            <p className="text-xs text-[#A0AEC0] mt-1">
              Click any stage below to inspect its responsibility, sub-modules, and honest implementation status.
            </p>
          </div>

          {/* Clickable Flow Pipeline */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
            {project.architectureNodes.map((node, idx) => (
              <React.Fragment key={node.id}>
                <button
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`flex-1 p-4 rounded-xl border text-left transition-all ${
                    activeNode?.id === node.id
                      ? 'bg-[#4F8CFF]/15 border-[#4F8CFF] shadow-[0_0_20px_rgba(79,140,255,0.25)]'
                      : 'bg-[#080B14]/80 border-white/10 hover:border-[#4F8CFF]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-mono text-[#22D3EE]">STAGE 0{node.stage}</span>
                    <StatusBadge status={node.status} />
                  </div>
                  <div className="font-heading font-semibold text-sm text-[#F5F7FF]">{node.label}</div>
                  <div className="text-xs text-[#A0AEC0] mt-0.5">{node.shortRole}</div>
                </button>
                {idx < project.architectureNodes.length - 1 && (
                  <div className="flex justify-center text-[#4F8CFF]/60">
                    <ArrowRight className="w-4 h-4 hidden lg:block" />
                    <ChevronDown className="w-4 h-4 lg:hidden" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Inspector Panel */}
          {activeNode && (
            <div className="p-5 rounded-xl bg-[#080B14] border border-[#4F8CFF]/30 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-heading font-bold text-[#F5F7FF]">{activeNode.label}</h3>
                <StatusBadge status={activeNode.status} />
              </div>
              <p className="text-sm text-[#A0AEC0] leading-relaxed">{activeNode.responsibility}</p>

              {activeNode.subModules && activeNode.subModules.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-mono text-[#8B5CF6] uppercase">Associated Modules</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeNode.subModules.map((sub, sIdx) => (
                      <div key={sIdx} className="p-3 rounded-lg bg-[#131B2C]/70 border border-white/10">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-sm font-medium text-[#F5F7FF]">{sub.name}</span>
                          <StatusBadge status={sub.status} />
                        </div>
                        <p className="text-xs text-[#A0AEC0]">{sub.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </GlassCard>
      )}

      {/* AgentOS 14 Structured Sections */}
      {agentOSSections.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {agentOSSections.map(([title, body]) => (
            <GlassCard key={title} className="p-5 space-y-2">
              <h3 className="font-heading font-semibold text-[#F5F7FF] text-base border-b border-white/10 pb-2">
                {title}
              </h3>
              <p className="text-sm text-[#A0AEC0] leading-relaxed whitespace-pre-line">{body}</p>
            </GlassCard>
          ))}
        </div>
      )}

      {/* SkillMatch Editable Fields */}
      {project.skillMatchFields && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            ['Problem Statement', project.skillMatchFields.problemStatement],
            ['Frontend Architecture', project.skillMatchFields.frontendArchitecture],
            ['Backend Architecture', project.skillMatchFields.backendArchitecture],
            ['Database Design', project.skillMatchFields.databaseDesign],
            ['Matching Logic', project.skillMatchFields.matchingLogic],
            ['APIs', project.skillMatchFields.apis],
            ['Implemented Features', project.skillMatchFields.implementedFeatures],
            ['Challenges', project.skillMatchFields.challenges]
          ].map(([label, val]) => (
            <GlassCard key={label} className="p-5 space-y-2">
              <h3 className="font-heading font-semibold text-[#F5F7FF] text-base border-b border-white/10 pb-2">
                {label}
              </h3>
              <p className="text-sm text-[#A0AEC0] leading-relaxed whitespace-pre-line">{val}</p>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}

function TechLabPage({ data, selectedLabId, onSelectLab }) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  if (selectedLabId) {
    const item = data.techLab.find((l) => l.id === selectedLabId);
    if (!item) {
      return <EmptyState icon={Cpu} title="Experiment Not Found" description="This Tech Lab item could not be found." actionLabel="Back to Tech Lab" onAction={() => onSelectLab(null)} />;
    }
    return (
      <div className="space-y-6 pb-12">
        <button onClick={() => onSelectLab(null)} className="inline-flex items-center gap-1.5 text-sm font-mono text-[#A0AEC0] hover:text-[#4F8CFF]">
          <ArrowLeft className="w-4 h-4" /> Back to Tech Lab
        </button>
        <GlassCard className="p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono text-[#22D3EE]">{item.category}</span>
            <StatusBadge status={item.status} />
            <span className="text-xs font-mono text-[#A0AEC0] ml-auto">Updated: {item.updatedAt}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FF]">{item.title}</h1>
          <p className="text-sm text-[#A0AEC0]">{item.summary}</p>
          <div className="flex flex-wrap gap-1.5">
            {(item.technologies || []).map((t) => (
              <span key={t} className="px-2.5 py-0.5 rounded bg-[#080B14] border border-white/10 text-xs font-mono text-[#4F8CFF]">{t}</span>
            ))}
          </div>
          <div className="pt-4 border-t border-white/10">
            <SimpleMarkdown content={item.content} />
          </div>
        </GlassCard>
      </div>
    );
  }

  const categories = ['All', 'AI Experiments', 'Backend Experiments', 'Frontend Experiments', 'Research & Learning', 'Development Notes', 'Architecture Explorations'];
  const filtered = data.techLab.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return item.title.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-mono text-[#8B5CF6] uppercase tracking-wider">// Technical Laboratory</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">Tech Lab</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          Experiments, architecture explorations, and development notes across AI, backend, and frontend engineering.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#A0AEC0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search experiments & notes..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#131B2C] border border-white/10 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#4F8CFF]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono ${
                category === c ? 'bg-[#8B5CF6]/20 text-[#C4B5FD] border border-[#8B5CF6]/40' : 'bg-[#131B2C] text-[#A0AEC0] border border-white/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Cpu} title="No Matching Lab Entries" description="Try another category or add new experiments from the Admin Dashboard." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((item) => (
            <GlassCard key={item.id} onClick={() => onSelectLab(item.id)} className="p-5 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-[#22D3EE]">{item.category}</span>
                  <StatusBadge status={item.status} />
                </div>
                <h3 className="text-lg font-heading font-bold text-[#F5F7FF] group-hover:text-[#4F8CFF] mb-2">{item.title}</h3>
                <p className="text-sm text-[#A0AEC0] mb-4">{item.summary}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs font-mono text-[#A0AEC0]">
                <span>{item.updatedAt}</span>
                <span className="text-[#4F8CFF]">Open Note →</span>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}

function KnowledgeHubPage({ data, selectedArticleId, onSelectArticle }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  // STRICT: Only Published articles are publicly accessible
  const published = useMemo(() => data.articles.filter((a) => a.status === 'Published'), [data.articles]);

  if (selectedArticleId) {
    const article = published.find((a) => a.id === selectedArticleId);
    if (!article) {
      return (
        <EmptyState
          icon={BookOpen}
          title="Article Unavailable"
          description="This article is either unpublished or does not exist."
          actionLabel="Back to Knowledge Hub"
          onAction={() => onSelectArticle(null)}
        />
      );
    }
    const headings = extractHeadings(article.content);
    const related = published.filter((a) => a.id !== article.id).slice(0, 2);

    return (
      <div className="space-y-8 pb-12">
        <button onClick={() => onSelectArticle(null)} className="inline-flex items-center gap-1.5 text-sm font-mono text-[#A0AEC0] hover:text-[#4F8CFF]">
          <ArrowLeft className="w-4 h-4" /> Back to Knowledge Hub
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <GlassCard className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="text-[#22D3EE]">{article.category}</span>
                <span className="text-[#A0AEC0]">· {article.readingTime}</span>
                <span className="text-[#A0AEC0]">· {article.publishedAt}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FF]">{article.title}</h1>
              <div className="flex flex-wrap gap-1.5">
                {(article.tags || []).map((t) => (
                  <span key={t} className="px-2.5 py-0.5 rounded bg-[#080B14] border border-white/10 text-xs font-mono text-[#4F8CFF]">#{t}</span>
                ))}
              </div>
              <div className="pt-4 border-t border-white/10">
                <SimpleMarkdown content={article.content} />
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-4 space-y-5">
            {headings.length > 0 && (
              <GlassCard className="p-5 sticky top-24">
                <div className="text-xs font-mono text-[#22D3EE] uppercase mb-3">Table of Contents</div>
                <ul className="space-y-2 text-sm">
                  {headings.map((h) => (
                    <li key={h.id} style={{ paddingLeft: `${(h.level - 1) * 12}px` }}>
                      <a href={`#${h.id}`} className="text-[#A0AEC0] hover:text-[#4F8CFF] transition-colors">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            )}

            {related.length > 0 && (
              <GlassCard className="p-5 space-y-3">
                <div className="text-xs font-mono text-[#8B5CF6] uppercase">Related Articles</div>
                {related.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => onSelectArticle(r.id)}
                    className="w-full text-left p-3 rounded-xl bg-[#080B14]/70 hover:bg-white/5 border border-white/10"
                  >
                    <div className="text-sm font-medium text-[#F5F7FF]">{r.title}</div>
                    <div className="text-xs text-[#A0AEC0] mt-0.5">{r.category}</div>
                  </button>
                ))}
              </GlassCard>
            )}
          </div>
        </div>
      </div>
    );
  }

  const categories = ['All', ...Array.from(new Set(published.map((a) => a.category)))];
  const filtered = published.filter((a) => {
    if (category !== 'All' && a.category !== category) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || (a.tags || []).some((t) => t.toLowerCase().includes(q));
    }
    return true;
  });

  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">// Technical Writing</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">Knowledge Hub</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          Published engineering notes, Python & FastAPI guides, React learning logs, SQL, DSA, and AI agent architecture concepts.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#A0AEC0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles, topics, or tags..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#131B2C] border border-white/10 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#4F8CFF]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono ${
                category === c ? 'bg-[#4F8CFF]/20 text-[#4F8CFF] border border-[#4F8CFF]/40' : 'bg-[#131B2C] text-[#A0AEC0] border border-white/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={BookOpen} title="No Published Articles Found" description="Try adjusting your search or publish new articles from the Admin Dashboard." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((art) => (
            <GlassCard key={art.id} onClick={() => onSelectArticle(art.id)} className="p-6 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-[#22D3EE]">{art.category}</span>
                  <span className="text-[#A0AEC0]">{art.readingTime}</span>
                </div>
                <h2 className="text-xl font-heading font-bold text-[#F5F7FF] group-hover:text-[#4F8CFF] mb-2">{art.title}</h2>
                <p className="text-sm text-[#A0AEC0] mb-4">{art.excerpt}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs font-mono">
                <span className="text-[#A0AEC0]">{art.publishedAt}</span>
                <span className="text-[#4F8CFF]">Read Article →</span>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}

function JourneyPage({ data }) {
  const sorted = [...data.timeline].sort((a, b) => (a.order || 0) - (b.order || 0));
  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-mono text-[#8B5CF6] uppercase tracking-wider">// Timeline</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">Development Journey</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          Actual owner-maintained education, learning, and project milestones. No fictional dates or fabricated achievements.
        </p>
      </div>

      <div className="relative pl-6 sm:pl-8 border-l border-[#4F8CFF]/30 space-y-6">
        {sorted.map((item) => (
          <div key={item.id} className="relative">
            <span className="absolute -left-[31px] sm:-left-[39px] top-5 w-3.5 h-3.5 rounded-full bg-[#4F8CFF] ring-4 ring-[#080B14]" />
            <GlassCard className="p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-[#22D3EE]">{item.date}</span>
                <StatusBadge status={item.category} />
              </div>
              <h3 className="text-lg font-heading font-bold text-[#F5F7FF]">{item.title}</h3>
              <p className="text-sm text-[#A0AEC0] leading-relaxed">{item.description}</p>
            </GlassCard>
          </div>
        ))}
      </div>
    </div>
  );
}

function CurrentlyBuildingPage({ data }) {
  const cb = data.currentlyBuilding;
  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">// Active Focus</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">What I&apos;m Building Now</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">{cb.focusSummary}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { title: 'Current Projects', items: cb.currentProjects, color: '#4F8CFF', icon: Rocket },
          { title: 'Current Learning Topics', items: cb.learningTopics, color: '#8B5CF6', icon: BookOpen },
          { title: 'Technical Goals', items: cb.technicalGoals, color: '#22D3EE', icon: Compass },
          { title: 'Experiments in Progress', items: cb.activeExperiments, color: '#10B981', icon: Cpu }
        ].map((block) => (
          <GlassCard key={block.title} className="p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <block.icon className="w-5 h-5" style={{ color: block.color }} />
              <h2 className="text-lg font-heading font-bold text-[#F5F7FF]">{block.title}</h2>
            </div>
            <ul className="space-y-2.5">
              {(block.items || []).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#A0AEC0]">
                  <ChevronRight className="w-4 h-4 shrink-0 mt-0.5" style={{ color: block.color }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

function ContactPage({ data, onSubmitMessage, onToast }) {
  const { profile } = data;
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', website: '' }); // website = honeypot
  const [submitting, setSubmitting] = useState(false);
  const [lastSubmitTime, setLastSubmitTime] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.website) return; // Honeypot spam trap

    const now = Date.now();
    if (now - lastSubmitTime < 30000) {
      onToast('Please wait 30 seconds before sending another message.', 'error');
      return;
    }

    if (!form.name.trim() || !form.email.includes('@') || !form.subject.trim() || form.message.trim().length < 10) {
      onToast('Please fill in all fields (message must be at least 10 characters).', 'error');
      return;
    }

    setSubmitting(true);
    const ok = await onSubmitMessage({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim()
    });
    setSubmitting(false);

    if (ok) {
      setLastSubmitTime(now);
      setForm({ name: '', email: '', subject: '', message: '', website: '' });
      onToast('Message sent securely. Only the portfolio owner can view submissions.', 'success');
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-mono text-[#4F8CFF] uppercase tracking-wider">// Communication Channel</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">Contact</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          Reach out for internships, engineering collaborations, technical discussions, or project feedback.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <GlassCard className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot field */}
              <input
                type="text"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#A0AEC0] mb-1.5">Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#4F8CFF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#A0AEC0] mb-1.5">Email *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#4F8CFF]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-[#A0AEC0] mb-1.5">Subject *</label>
                <input
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship opportunity / Collaboration / Question"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#4F8CFF]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#A0AEC0] mb-1.5">Message *</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#4F8CFF]"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white font-medium text-sm disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Transmitting...' : 'Send Secure Message'}
              </button>
            </form>
          </GlassCard>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <GlassCard className="p-6 space-y-4">
            <h2 className="font-heading font-semibold text-[#F5F7FF]">Direct Channels</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-[#A0AEC0]">
                <Mail className="w-4 h-4 text-[#4F8CFF]" />
                <span>{profile.email}</span>
              </div>
              <div className="flex items-center gap-3 text-[#A0AEC0]">
                <Github className="w-4 h-4 text-[#F5F7FF]" />
                {profile.githubUrl ? (
                  <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="text-[#4F8CFF] hover:underline">{profile.githubUrl}</a>
                ) : (
                  <span>GitHub URL editable in Admin</span>
                )}
              </div>
              <div className="flex items-center gap-3 text-[#A0AEC0]">
                <Linkedin className="w-4 h-4 text-[#22D3EE]" />
                {profile.linkedinUrl ? (
                  <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="text-[#4F8CFF] hover:underline">{profile.linkedinUrl}</a>
                ) : (
                  <span>LinkedIn URL editable in Admin</span>
                )}
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6 space-y-2">
            <h2 className="font-heading font-semibold text-[#F5F7FF]">Collaboration Interests</h2>
            <p className="text-sm text-[#A0AEC0] leading-relaxed">{profile.collaborationInterests}</p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. PRIVATE ADMIN DASHBOARD (OWNER-ONLY ACCESS GATE + FULL CRUD)
// ============================================================================
function AdminDashboard({
  user,
  isOwner,
  ownerUid,
  onClaimOwner,
  onEmailSignIn,
  onSignOut,
  data,
  messages,
  onSavePortfolioDoc,
  onUpdateMessage,
  onDeleteMessage,
  onToast
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [confirmState, setConfirmState] = useState({ open: false, title: '', message: '', onConfirm: null });

  // Local editing states
  const [profileDraft, setProfileDraft] = useState(data.profile);
  const [settingsDraft, setSettingsDraft] = useState(data.settings);
  const [buildingDraft, setBuildingDraft] = useState(data.currentlyBuilding);
  const [newSkill, setNewSkill] = useState({ name: '', category: 'Frontend', level: 'Learning', evidence: '' });
  const [editingArticle, setEditingArticle] = useState(null);
  const [editingProject, setEditingProject] = useState(null);
  const [newTimeline, setNewTimeline] = useState({ date: '', category: 'Projects', title: '', description: '' });
  const [newLab, setNewLab] = useState({ title: '', category: 'AI Experiments', status: 'In Progress', summary: '', content: '' });

  useEffect(() => {
    setProfileDraft(data.profile);
    setSettingsDraft(data.settings);
    setBuildingDraft(data.currentlyBuilding);
  }, [data.profile, data.settings, data.currentlyBuilding]);

  // OWNER ACCESS GATE
  if (!isOwner) {
    return (
      <div className="max-w-lg mx-auto py-12 space-y-6">
        <GlassCard className="p-8 space-y-6 border-[#8B5CF6]/40">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 flex items-center justify-center text-[#C4B5FD]">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-heading font-bold text-[#F5F7FF]">Private Admin Command Center</h1>
              <p className="text-xs font-mono text-[#A0AEC0]">Owner-only access · No public registration</p>
            </div>
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setAuthLoading(true);
              await onEmailSignIn(email, password);
              setAuthLoading(false);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-mono text-[#A0AEC0] mb-1">Owner Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@domain.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-[#A0AEC0] mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]"
              />
            </div>
            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white text-sm font-medium"
            >
              {authLoading ? 'Verifying...' : 'Sign In as Owner'}
            </button>
          </form>

          {!ownerUid && user && (
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="text-xs font-mono text-[#22D3EE]">FIRST-TIME OWNER INITIALIZATION</div>
              <p className="text-xs text-[#A0AEC0] leading-relaxed">
                No owner UID is locked yet for this workspace. You can claim one-time ownership with your current authenticated session UID to manage all content immediately.
              </p>
              <button
                onClick={onClaimOwner}
                className="w-full py-2.5 rounded-xl bg-[#22D3EE]/15 hover:bg-[#22D3EE]/25 border border-[#22D3EE]/40 text-[#22D3EE] text-xs font-mono"
              >
                Initialize Owner Lock (Current Session)
              </button>
            </div>
          )}
        </GlassCard>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'profile', label: 'Profile & Hero', icon: User },
    { id: 'about', label: 'About & Focus', icon: Compass },
    { id: 'skills', label: 'Skills Manager', icon: Code2 },
    { id: 'projects', label: 'Projects & Arch', icon: Rocket },
    { id: 'techlab', label: 'Tech Lab', icon: Cpu },
    { id: 'articles', label: 'Knowledge Hub', icon: BookOpen },
    { id: 'timeline', label: 'Timeline', icon: Calendar },
    { id: 'messages', label: `Inbox (${messages.filter((m) => !m.read).length})`, icon: MessageSquare },
    { id: 'settings', label: 'Site & Integrations', icon: Settings }
  ];

  const publishedCount = data.articles.filter((a) => a.status === 'Published').length;
  const draftCount = data.articles.filter((a) => a.status !== 'Published').length;

  return (
    <div className="space-y-6 pb-12">
      <ConfirmDialog
        open={confirmState.open}
        title={confirmState.title}
        message={confirmState.message}
        onConfirm={() => {
          confirmState.onConfirm?.();
          setConfirmState({ open: false, title: '', message: '', onConfirm: null });
        }}
        onCancel={() => setConfirmState({ open: false, title: '', message: '', onConfirm: null })}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
            <Unlock className="w-3.5 h-3.5" /> AUTHORIZED OWNER SESSION
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FF] mt-1">Admin Command Center</h1>
        </div>
        <button
          onClick={onSignOut}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 text-xs font-mono text-[#A0AEC0] hover:text-red-300"
        >
          <LogOut className="w-3.5 h-3.5" /> Lock / Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-3 flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === t.id
                  ? 'bg-[#4F8CFF]/20 text-[#4F8CFF] border border-[#4F8CFF]/40'
                  : 'text-[#A0AEC0] hover:bg-white/5 border border-transparent'
              }`}
            >
              <t.icon className="w-4 h-4 shrink-0" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Main Panel */}
        <div className="lg:col-span-9 space-y-6">
          {/* 1. OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Total Projects', value: data.projects.length, color: '#4F8CFF' },
                  { label: 'Published Articles', value: publishedCount, color: '#10B981' },
                  { label: 'Draft Articles', value: draftCount, color: '#F59E0B' },
                  { label: 'Tech Lab Items', value: data.techLab.length, color: '#8B5CF6' },
                  { label: 'Skills Listed', value: data.skills.length, color: '#22D3EE' },
                  { label: 'Contact Messages', value: messages.length, color: '#F43F5E' }
                ].map((stat) => (
                  <GlassCard key={stat.label} className="p-4">
                    <div className="text-xs font-mono text-[#A0AEC0]">{stat.label}</div>
                    <div className="text-3xl font-heading font-bold mt-1" style={{ color: stat.color }}>
                      {stat.value}
                    </div>
                  </GlassCard>
                ))}
              </div>

              <GlassCard className="p-5 space-y-3">
                <h2 className="font-heading font-semibold text-[#F5F7FF]">Integration & Module Status</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-[#080B14] border border-white/10 flex justify-between">
                    <span className="text-[#A0AEC0]">Firebase Persistence</span>
                    <span className="text-emerald-400">{db ? 'Connected' : 'In-Memory'}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#080B14] border border-white/10 flex justify-between">
                    <span className="text-[#A0AEC0]">GitHub Integration</span>
                    <span className={data.settings.githubUsername ? 'text-emerald-400' : 'text-amber-400'}>
                      {data.settings.githubUsername ? `@${data.settings.githubUsername}` : 'Not Configured'}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#080B14] border border-white/10 flex justify-between">
                    <span className="text-[#A0AEC0]">Interactive Terminal</span>
                    <span className="text-[#22D3EE]">{data.settings.terminalEnabled ? 'Enabled' : 'Disabled'}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#080B14] border border-white/10 flex justify-between">
                    <span className="text-[#A0AEC0]">Personal AI Assistant</span>
                    <span className="text-[#22D3EE]">{data.settings.aiAssistantEnabled ? 'Enabled' : 'Disabled'}</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          )}

          {/* 2. PROFILE & HERO */}
          {activeTab === 'profile' && (
            <GlassCard className="p-6 space-y-4">
              <h2 className="text-lg font-heading font-bold text-[#F5F7FF]">Personal Profile, Hero & Resume</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#A0AEC0] mb-1">Full Name</label>
                  <input value={profileDraft.fullName} onChange={(e) => setProfileDraft({ ...profileDraft, fullName: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#A0AEC0] mb-1">Public Email</label>
                  <input value={profileDraft.email} onChange={(e) => setProfileDraft({ ...profileDraft, email: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-[#A0AEC0] mb-1">Headline</label>
                <input value={profileDraft.headline} onChange={(e) => setProfileDraft({ ...profileDraft, headline: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#A0AEC0] mb-1">Supporting Statement</label>
                <textarea rows={2} value={profileDraft.supportingStatement} onChange={(e) => setProfileDraft({ ...profileDraft, supportingStatement: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#A0AEC0] mb-1">Availability Text</label>
                  <input value={profileDraft.availabilityStatus} onChange={(e) => setProfileDraft({ ...profileDraft, availabilityStatus: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#A0AEC0] mb-1">Resume PDF URL</label>
                  <input value={profileDraft.resumeUrl || ''} onChange={(e) => setProfileDraft({ ...profileDraft, resumeUrl: e.target.value })} placeholder="https://..." className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#A0AEC0] mb-1">GitHub Profile URL</label>
                  <input value={profileDraft.githubUrl || ''} onChange={(e) => setProfileDraft({ ...profileDraft, githubUrl: e.target.value })} placeholder="https://github.com/..." className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#A0AEC0] mb-1">LinkedIn Profile URL</label>
                  <input value={profileDraft.linkedinUrl || ''} onChange={(e) => setProfileDraft({ ...profileDraft, linkedinUrl: e.target.value })} placeholder="https://linkedin.com/in/..." className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                </div>
              </div>
              <button
                onClick={() => onSavePortfolioDoc('profile', profileDraft)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F8CFF] text-white text-sm font-medium"
              >
                <Save className="w-4 h-4" /> Save Profile Changes
              </button>
            </GlassCard>
          )}

          {/* 3. ABOUT & CURRENTLY BUILDING */}
          {activeTab === 'about' && (
            <div className="space-y-6">
              <GlassCard className="p-6 space-y-4">
                <h2 className="text-lg font-heading font-bold text-[#F5F7FF]">About Me Content</h2>
                {Object.entries(profileDraft.about || {}).map(([key, val]) => (
                  <div key={key}>
                    <label className="block text-xs font-mono text-[#22D3EE] mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1')}</label>
                    <textarea
                      rows={2}
                      value={val}
                      onChange={(e) => setProfileDraft({ ...profileDraft, about: { ...profileDraft.about, [key]: e.target.value } })}
                      className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]"
                    />
                  </div>
                ))}
                <button
                  onClick={() => onSavePortfolioDoc('profile', profileDraft)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F8CFF] text-white text-sm font-medium"
                >
                  <Save className="w-4 h-4" /> Save About Content
                </button>
              </GlassCard>

              <GlassCard className="p-6 space-y-4">
                <h2 className="text-lg font-heading font-bold text-[#F5F7FF]">Currently Building Focus</h2>
                <div>
                  <label className="block text-xs font-mono text-[#A0AEC0] mb-1">Focus Summary</label>
                  <textarea
                    rows={2}
                    value={buildingDraft.focusSummary}
                    onChange={(e) => setBuildingDraft({ ...buildingDraft, focusSummary: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]"
                  />
                </div>
                <button
                  onClick={() => onSavePortfolioDoc('currentlyBuilding', buildingDraft)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#8B5CF6] text-white text-sm font-medium"
                >
                  <Save className="w-4 h-4" /> Save Focus Summary
                </button>
              </GlassCard>
            </div>
          )}

          {/* 4. SKILLS MANAGER */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <GlassCard className="p-5 space-y-3">
                <h2 className="text-base font-heading font-bold text-[#F5F7FF]">Add New Self-Reported Skill</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input placeholder="Skill name" value={newSkill.name} onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })} className="px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                  <select value={newSkill.category} onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })} className="px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]">
                    <option>Frontend</option>
                    <option>Backend</option>
                    <option>Programming & Problem Solving</option>
                    <option>Database & Tools</option>
                  </select>
                  <select value={newSkill.level} onChange={(e) => setNewSkill({ ...newSkill, level: e.target.value })} className="px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]">
                    {SKILL_LEVELS.map((l) => <option key={l}>{l}</option>)}
                  </select>
                  <input placeholder="Supporting evidence (optional)" value={newSkill.evidence} onChange={(e) => setNewSkill({ ...newSkill, evidence: e.target.value })} className="px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                </div>
                <button
                  onClick={() => {
                    if (!newSkill.name.trim()) return;
                    const updated = [...data.skills, { ...newSkill, id: `sk-${Date.now()}` }];
                    onSavePortfolioDoc('skills', { items: updated });
                    setNewSkill({ name: '', category: 'Frontend', level: 'Learning', evidence: '' });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4F8CFF] text-white text-xs font-medium"
                >
                  <Plus className="w-4 h-4" /> Add Skill
                </button>
              </GlassCard>

              <GlassCard className="p-5 space-y-2.5">
                <h2 className="text-base font-heading font-bold text-[#F5F7FF]">Manage Existing Skills ({data.skills.length})</h2>
                <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                  {data.skills.map((sk) => (
                    <div key={sk.id} className="p-3 rounded-xl bg-[#080B14] border border-white/10 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-medium text-[#F5F7FF]">{sk.name} <span className="text-xs text-[#A0AEC0]">({sk.category})</span></div>
                        <div className="text-xs text-[#A0AEC0]">{sk.evidence}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={sk.level}
                          onChange={(e) => {
                            const updated = data.skills.map((x) => x.id === sk.id ? { ...x, level: e.target.value } : x);
                            onSavePortfolioDoc('skills', { items: updated });
                          }}
                          className="px-2 py-1 rounded-lg bg-[#131B2C] border border-white/10 text-xs text-[#22D3EE]"
                        >
                          {SKILL_LEVELS.map((l) => <option key={l}>{l}</option>)}
                        </select>
                        <button
                          onClick={() => setConfirmState({
                            open: true,
                            title: 'Delete Skill',
                            message: `Remove "${sk.name}" from your self-reported skills?`,
                            onConfirm: () => onSavePortfolioDoc('skills', { items: data.skills.filter((x) => x.id !== sk.id) })
                          })}
                          className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          )}

          {/* 5. PROJECTS & ARCHITECTURE */}
          {activeTab === 'projects' && (
            <div className="space-y-5">
              {editingProject ? (
                <GlassCard className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-heading font-bold text-[#F5F7FF]">Editing: {editingProject.title}</h2>
                    <button onClick={() => setEditingProject(null)} className="text-xs font-mono text-[#A0AEC0] hover:text-white">Close</button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono text-[#A0AEC0] mb-1">Status</label>
                      <select
                        value={editingProject.status}
                        onChange={(e) => setEditingProject({ ...editingProject, status: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]"
                      >
                        {PROJECT_STATUSES.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-[#A0AEC0] mb-1">GitHub URL</label>
                      <input value={editingProject.githubUrl || ''} onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#A0AEC0] mb-1">Short Description</label>
                    <textarea rows={2} value={editingProject.shortDescription} onChange={(e) => setEditingProject({ ...editingProject, shortDescription: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                  </div>

                  {/* AgentOS Architecture Node Status Editor */}
                  {editingProject.architectureNodes && (
                    <div className="space-y-2 pt-2 border-t border-white/10">
                      <div className="text-xs font-mono text-[#22D3EE]">ARCHITECTURE STAGE STATUSES</div>
                      {editingProject.architectureNodes.map((node, nIdx) => (
                        <div key={node.id} className="p-3 rounded-xl bg-[#080B14] border border-white/10 flex items-center justify-between gap-2">
                          <span className="text-sm text-[#F5F7FF]">{node.label}</span>
                          <select
                            value={node.status}
                            onChange={(e) => {
                              const nodes = [...editingProject.architectureNodes];
                              nodes[nIdx] = { ...nodes[nIdx], status: e.target.value };
                              setEditingProject({ ...editingProject, architectureNodes: nodes });
                            }}
                            className="px-2 py-1 rounded-lg bg-[#131B2C] border border-white/10 text-xs text-[#22D3EE]"
                          >
                            {ARCH_STATUSES.map((st) => <option key={st}>{st}</option>)}
                          </select>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => {
                      const updated = data.projects.map((p) => p.id === editingProject.id ? editingProject : p);
                      onSavePortfolioDoc('projects', { items: updated });
                      setEditingProject(null);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F8CFF] text-white text-sm font-medium"
                  >
                    <Save className="w-4 h-4" /> Save Project
                  </button>
                </GlassCard>
              ) : (
                data.projects.map((proj) => (
                  <GlassCard key={proj.id} className="p-5 flex items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-heading font-semibold text-[#F5F7FF]">{proj.title}</span>
                        <StatusBadge status={proj.status} />
                      </div>
                      <p className="text-xs text-[#A0AEC0] line-clamp-1">{proj.shortDescription}</p>
                    </div>
                    <button
                      onClick={() => setEditingProject(proj)}
                      className="px-3.5 py-2 rounded-xl bg-[#4F8CFF]/15 text-[#4F8CFF] border border-[#4F8CFF]/35 text-xs font-mono shrink-0"
                    >
                      Edit Project
                    </button>
                  </GlassCard>
                ))
              )}
            </div>
          )}

          {/* 6. TECH LAB */}
          {activeTab === 'techlab' && (
            <div className="space-y-5">
              <GlassCard className="p-5 space-y-3">
                <h2 className="text-base font-heading font-bold text-[#F5F7FF]">New Tech Lab Entry</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input placeholder="Title" value={newLab.title} onChange={(e) => setNewLab({ ...newLab, title: e.target.value })} className="px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                  <select value={newLab.category} onChange={(e) => setNewLab({ ...newLab, category: e.target.value })} className="px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]">
                    <option>AI Experiments</option>
                    <option>Backend Experiments</option>
                    <option>Frontend Experiments</option>
                    <option>Research & Learning</option>
                    <option>Development Notes</option>
                    <option>Architecture Explorations</option>
                  </select>
                </div>
                <input placeholder="Short summary" value={newLab.summary} onChange={(e) => setNewLab({ ...newLab, summary: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                <textarea rows={3} placeholder="Markdown notes..." value={newLab.content} onChange={(e) => setNewLab({ ...newLab, content: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                <button
                  onClick={() => {
                    if (!newLab.title.trim()) return;
                    const item = { ...newLab, id: `lab-${Date.now()}`, technologies: ['Python'], updatedAt: new Date().toISOString().slice(0, 10) };
                    onSavePortfolioDoc('techLab', { items: [item, ...data.techLab] });
                    setNewLab({ title: '', category: 'AI Experiments', status: 'In Progress', summary: '', content: '' });
                  }}
                  className="px-4 py-2 rounded-xl bg-[#8B5CF6] text-white text-xs font-medium"
                >
                  Add Lab Entry
                </button>
              </GlassCard>
              {data.techLab.map((item) => (
                <GlassCard key={item.id} className="p-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-[#F5F7FF]">{item.title}</div>
                    <div className="text-xs text-[#A0AEC0]">{item.category} · {item.status}</div>
                  </div>
                  <button
                    onClick={() => setConfirmState({
                      open: true,
                      title: 'Delete Lab Entry',
                      message: `Delete "${item.title}"?`,
                      onConfirm: () => onSavePortfolioDoc('techLab', { items: data.techLab.filter((x) => x.id !== item.id) })
                    })}
                    className="p-2 rounded-lg bg-red-500/10 text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </GlassCard>
              ))}
            </div>
          )}

          {/* 7. KNOWLEDGE HUB (ARTICLES) */}
          {activeTab === 'articles' && (
            <div className="space-y-5">
              {editingArticle ? (
                <GlassCard className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-heading font-bold text-[#F5F7FF]">Markdown Article Editor</h2>
                    <button onClick={() => setEditingArticle(null)} className="text-xs font-mono text-[#A0AEC0]">Cancel</button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input placeholder="Title" value={editingArticle.title} onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })} className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                    <select value={editingArticle.status} onChange={(e) => setEditingArticle({ ...editingArticle, status: e.target.value })} className="px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]">
                      <option>Draft</option>
                      <option>Published</option>
                    </select>
                  </div>
                  <input placeholder="Excerpt" value={editingArticle.excerpt} onChange={(e) => setEditingArticle({ ...editingArticle, excerpt: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                  <textarea rows={8} value={editingArticle.content} onChange={(e) => setEditingArticle({ ...editingArticle, content: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm font-mono text-[#F5F7FF]" />
                  <button
                    onClick={() => {
                      const exists = data.articles.some((a) => a.id === editingArticle.id);
                      const updated = exists
                        ? data.articles.map((a) => a.id === editingArticle.id ? editingArticle : a)
                        : [editingArticle, ...data.articles];
                      onSavePortfolioDoc('articles', { items: updated });
                      setEditingArticle(null);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F8CFF] text-white text-sm font-medium"
                  >
                    <Save className="w-4 h-4" /> Save Article
                  </button>
                </GlassCard>
              ) : (
                <>
                  <button
                    onClick={() => setEditingArticle({
                      id: `art-${Date.now()}`,
                      slug: `article-${Date.now()}`,
                      title: '',
                      category: 'Software Architecture',
                      tags: ['Notes'],
                      status: 'Draft',
                      readingTime: '3 min read',
                      publishedAt: new Date().toISOString().slice(0, 10),
                      excerpt: '',
                      content: '# New Article\n\nWrite your technical notes here...'
                    })}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4F8CFF] text-white text-xs font-medium"
                  >
                    <Plus className="w-4 h-4" /> New Article (Draft)
                  </button>
                  {data.articles.map((art) => (
                    <GlassCard key={art.id} className="p-4 flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-[#F5F7FF]">{art.title || 'Untitled'}</span>
                          <StatusBadge status={art.status} />
                        </div>
                        <div className="text-xs text-[#A0AEC0]">{art.category} · {art.publishedAt}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => setEditingArticle(art)} className="px-3 py-1.5 rounded-lg bg-white/5 text-xs text-[#4F8CFF]">Edit</button>
                        <button
                          onClick={() => setConfirmState({
                            open: true,
                            title: 'Delete Article',
                            message: `Permanently delete "${art.title}"?`,
                            onConfirm: () => onSavePortfolioDoc('articles', { items: data.articles.filter((x) => x.id !== art.id) })
                          })}
                          className="p-1.5 rounded-lg bg-red-500/10 text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </GlassCard>
                  ))}
                </>
              )}
            </div>
          )}

          {/* 8. TIMELINE */}
          {activeTab === 'timeline' && (
            <div className="space-y-5">
              <GlassCard className="p-5 space-y-3">
                <h2 className="text-base font-heading font-bold text-[#F5F7FF]">Add Timeline Milestone</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input placeholder="Date (e.g. Dec 2026)" value={newTimeline.date} onChange={(e) => setNewTimeline({ ...newTimeline, date: e.target.value })} className="px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                  <input placeholder="Category" value={newTimeline.category} onChange={(e) => setNewTimeline({ ...newTimeline, category: e.target.value })} className="px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                  <input placeholder="Title" value={newTimeline.title} onChange={(e) => setNewTimeline({ ...newTimeline, title: e.target.value })} className="px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                </div>
                <textarea rows={2} placeholder="Description" value={newTimeline.description} onChange={(e) => setNewTimeline({ ...newTimeline, description: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
                <button
                  onClick={() => {
                    if (!newTimeline.title.trim()) return;
                    const item = { ...newTimeline, id: `tl-${Date.now()}`, order: data.timeline.length + 1 };
                    onSavePortfolioDoc('timeline', { items: [...data.timeline, item] });
                    setNewTimeline({ date: '', category: 'Projects', title: '', description: '' });
                  }}
                  className="px-4 py-2 rounded-xl bg-[#4F8CFF] text-white text-xs font-medium"
                >
                  Add Milestone
                </button>
              </GlassCard>
              {data.timeline.map((t) => (
                <GlassCard key={t.id} className="p-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-[#F5F7FF]">{t.title}</div>
                    <div className="text-xs text-[#A0AEC0]">{t.date} · {t.category}</div>
                  </div>
                  <button
                    onClick={() => setConfirmState({
                      open: true,
                      title: 'Delete Milestone',
                      message: `Remove "${t.title}" from timeline?`,
                      onConfirm: () => onSavePortfolioDoc('timeline', { items: data.timeline.filter((x) => x.id !== t.id) })
                    })}
                    className="p-2 rounded-lg bg-red-500/10 text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </GlassCard>
              ))}
            </div>
          )}

          {/* 9. PRIVATE CONTACT MESSAGES INBOX */}
          {activeTab === 'messages' && (
            <div className="space-y-4">
              <h2 className="text-lg font-heading font-bold text-[#F5F7FF]">Private Contact Inbox ({messages.length})</h2>
              {messages.length === 0 ? (
                <EmptyState icon={MessageSquare} title="Inbox Empty" description="No contact form submissions have been received yet." />
              ) : (
                messages.map((msg) => (
                  <GlassCard key={msg.id} className={`p-5 space-y-2 ${!msg.read ? 'border-[#4F8CFF]/50' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-semibold text-[#F5F7FF] text-sm">{msg.subject}</span>
                        {!msg.read && <span className="ml-2 px-2 py-0.5 rounded bg-[#4F8CFF]/20 text-[#4F8CFF] text-[10px] font-mono">NEW</span>}
                      </div>
                      <div className="flex items-center gap-2">
                        {!msg.read && (
                          <button onClick={() => onUpdateMessage(msg.id, { read: true })} className="text-xs font-mono text-[#22D3EE] hover:underline">
                            Mark Read
                          </button>
                        )}
                        <button
                          onClick={() => setConfirmState({
                            open: true,
                            title: 'Delete Message',
                            message: `Delete message from ${msg.name}?`,
                            onConfirm: () => onDeleteMessage(msg.id)
                          })}
                          className="p-1.5 rounded-lg bg-red-500/10 text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="text-xs font-mono text-[#A0AEC0]">From: {msg.name} ({msg.email})</div>
                    <p className="text-sm text-[#F5F7FF]/90 pt-1 whitespace-pre-wrap">{msg.message}</p>
                  </GlassCard>
                ))
              )}
            </div>
          )}

          {/* 10. WEBSITE & INTEGRATIONS SETTINGS */}
          {activeTab === 'settings' && (
            <GlassCard className="p-6 space-y-4">
              <h2 className="text-lg font-heading font-bold text-[#F5F7FF]">Website, SEO & Integration Settings</h2>
              <div>
                <label className="block text-xs font-mono text-[#A0AEC0] mb-1">Website Title</label>
                <input value={settingsDraft.siteTitle} onChange={(e) => setSettingsDraft({ ...settingsDraft, siteTitle: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#A0AEC0] mb-1">Public GitHub Username (for live repo sync)</label>
                <input value={settingsDraft.githubUsername || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, githubUsername: e.target.value })} placeholder="e.g. octocat" className="w-full px-3 py-2 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF]" />
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <label className="flex items-center gap-2.5 text-sm text-[#F5F7FF] cursor-pointer">
                  <input type="checkbox" checked={settingsDraft.terminalEnabled} onChange={(e) => setSettingsDraft({ ...settingsDraft, terminalEnabled: e.target.checked })} />
                  Enable Interactive Terminal
                </label>
                <label className="flex items-center gap-2.5 text-sm text-[#F5F7FF] cursor-pointer">
                  <input type="checkbox" checked={settingsDraft.aiAssistantEnabled} onChange={(e) => setSettingsDraft({ ...settingsDraft, aiAssistantEnabled: e.target.checked })} />
                  Enable Personal AI Assistant
                </label>
              </div>
              <button
                onClick={() => onSavePortfolioDoc('settings', settingsDraft)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F8CFF] text-white text-sm font-medium"
              >
                <Save className="w-4 h-4" /> Save Settings
              </button>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. MAIN APP COMPONENT
// ============================================================================
export default function App() {
  const [user, setUser] = useState(null);
  const [route, setRoute] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Portfolio state (seeded accurately, synced with Firestore)
  const [ownerUid, setOwnerUid] = useState(null);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [skills, setSkills] = useState(DEFAULT_SKILLS);
  const [education, setEducation] = useState(DEFAULT_EDUCATION);
  const [experiences, setExperiences] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [techLab, setTechLab] = useState(DEFAULT_TECH_LAB);
  const [articles, setArticles] = useState(DEFAULT_ARTICLES);
  const [timeline, setTimeline] = useState(DEFAULT_TIMELINE);
  const [currentlyBuilding, setCurrentlyBuilding] = useState(DEFAULT_CURRENTLY_BUILDING);
  const [contactMessages, setContactMessages] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  // 1. Firebase Auth Initialization (RULE 3: Auth FIRST)
  useEffect(() => {
    if (!auth) return;
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error('Auth init error:', err);
      }
    };
    initAuth();
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  // 2. Firestore Real-Time Sync (RULE 1 & RULE 2)
  useEffect(() => {
    if (!db || !user) return;
    const colRef = collection(db, 'artifacts', appId, 'public', 'data', 'portfolio_docs');
    const unsub = onSnapshot(
      colRef,
      (snap) => {
        snap.forEach((d) => {
          const val = d.data();
          if (d.id === 'owner_lock' && val.uid) setOwnerUid(val.uid);
          if (d.id === 'profile') setProfile(val);
          if (d.id === 'settings') setSettings(val);
          if (d.id === 'skills' && Array.isArray(val.items)) setSkills(val.items);
          if (d.id === 'education' && Array.isArray(val.items)) setEducation(val.items);
          if (d.id === 'projects' && Array.isArray(val.items)) setProjects(val.items);
          if (d.id === 'techLab' && Array.isArray(val.items)) setTechLab(val.items);
          if (d.id === 'articles' && Array.isArray(val.items)) setArticles(val.items);
          if (d.id === 'timeline' && Array.isArray(val.items)) setTimeline(val.items);
          if (d.id === 'currentlyBuilding') setCurrentlyBuilding(val);
        });
      },
      (err) => console.error('Portfolio sync error:', err)
    );
    return () => unsub();
  }, [user]);

  const isOwner = Boolean(user && ownerUid && user.uid === ownerUid);

  // 3. Private Contact Messages Listener (ONLY active when isOwner is true)
  useEffect(() => {
    if (!db || !user || !isOwner) {
      setContactMessages([]);
      return;
    }
    const msgRef = collection(db, 'artifacts', appId, 'public', 'data', 'contact_inbox');
    const unsub = onSnapshot(
      msgRef,
      (snap) => {
        const list = [];
        snap.forEach((d) => list.push({ id: d.id, ...d.data() }));
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setContactMessages(list);
      },
      (err) => console.error('Inbox sync error:', err)
    );
    return () => unsub();
  }, [user, isOwner]);

  // Global Keyboard Shortcuts (Ctrl+K / Cmd+K) & Scroll listener
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    const onScroll = () => setShowBackToTop(window.scrollY > 360);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Update document title
  useEffect(() => {
    document.title = settings.siteTitle || 'PERSONAL DIGITAL UNIVERSE';
  }, [settings.siteTitle]);

  const handleNavigate = (nextRoute) => {
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSavePortfolioDoc = async (docId, payload) => {
    if (!db || !user) {
      addToast('Saved locally (database unavailable).', 'info');
      return;
    }
    try {
      await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'portfolio_docs', docId), payload);
      addToast('Changes saved to database.', 'success');
    } catch (err) {
      console.error(err);
      addToast('Failed to save changes.', 'error');
    }
  };

  const handleClaimOwner = async () => {
    if (!db || !user) return;
    try {
      await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'portfolio_docs', 'owner_lock'), {
        uid: user.uid,
        claimedAt: Date.now()
      });
      setOwnerUid(user.uid);
      addToast('Owner lock initialized for your session.', 'success');
    } catch {
      addToast('Could not initialize owner lock.', 'error');
    }
  };

  const handleEmailSignIn = async (email, password) => {
    if (!auth) return;
    try {
      await signInWithEmailAndPassword(auth, email, password);
      addToast('Signed in successfully.', 'success');
    } catch {
      addToast('Invalid owner credentials or email/password auth not enabled.', 'error');
    }
  };

  const handleSignOut = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      await signInAnonymously(auth);
      addToast('Admin session locked.', 'info');
    } catch {
      addToast('Error signing out.', 'error');
    }
  };

  const handleSubmitMessage = async (msg) => {
    if (!db || !user) {
      addToast('Database not connected.', 'error');
      return false;
    }
    try {
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'contact_inbox'), {
        ...msg,
        read: false,
        createdAt: Date.now()
      });
      return true;
    } catch {
      addToast('Failed to send message.', 'error');
      return false;
    }
  };

  const handleUpdateMessage = async (id, patch) => {
    if (!db || !isOwner) return;
    await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'contact_inbox', id), patch);
  };

  const handleDeleteMessage = async (id) => {
    if (!db || !isOwner) return;
    await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'contact_inbox', id));
    addToast('Message deleted.', 'info');
  };

  const portfolioData = {
    profile,
    settings,
    skills,
    education,
    experiences,
    certifications,
    achievements,
    projects,
    techLab,
    articles,
    timeline,
    currentlyBuilding
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'professional', label: 'Profile' },
    { id: 'projects', label: 'Projects' },
    { id: 'techlab', label: 'Tech Lab' },
    { id: 'knowledge', label: 'Knowledge' },
    { id: 'journey', label: 'Journey' },
    { id: 'building', label: 'Building' },
    { id: 'contact', label: 'Contact' }
  ];

  const renderPage = () => {
    if (route.startsWith('project-detail:')) {
      const id = route.split(':')[1];
      const proj = projects.find((p) => p.id === id);
      return <ProjectDetailPage project={proj} onBack={() => handleNavigate('projects')} />;
    }
    if (route.startsWith('lab-detail:')) {
      const id = route.split(':')[1];
      return <TechLabPage data={portfolioData} selectedLabId={id} onSelectLab={(nid) => handleNavigate(nid ? `lab-detail:${nid}` : 'techlab')} />;
    }
    if (route.startsWith('article:')) {
      const id = route.split(':')[1];
      return <KnowledgeHubPage data={portfolioData} selectedArticleId={id} onSelectArticle={(nid) => handleNavigate(nid ? `article:${nid}` : 'knowledge')} />;
    }

    switch (route) {
      case 'home':
        return (
          <HomePage
            data={portfolioData}
            onNavigate={handleNavigate}
            onOpenTerminal={() => setTerminalOpen(true)}
            onOpenAI={() => setAiOpen(true)}
            onToast={addToast}
          />
        );
      case 'about':
        return <AboutPage data={portfolioData} onNavigate={handleNavigate} />;
      case 'professional':
        return <ProfessionalPage data={portfolioData} onToast={addToast} />;
      case 'projects':
        return <ProjectsPage data={portfolioData} onNavigate={handleNavigate} />;
      case 'techlab':
        return <TechLabPage data={portfolioData} selectedLabId={null} onSelectLab={(nid) => handleNavigate(nid ? `lab-detail:${nid}` : 'techlab')} />;
      case 'knowledge':
        return <KnowledgeHubPage data={portfolioData} selectedArticleId={null} onSelectArticle={(nid) => handleNavigate(nid ? `article:${nid}` : 'knowledge')} />;
      case 'journey':
        return <JourneyPage data={portfolioData} />;
      case 'building':
        return <CurrentlyBuildingPage data={portfolioData} />;
      case 'contact':
        return <ContactPage data={portfolioData} onSubmitMessage={handleSubmitMessage} onToast={addToast} />;
      case 'admin':
        return (
          <AdminDashboard
            user={user}
            isOwner={isOwner}
            ownerUid={ownerUid}
            onClaimOwner={handleClaimOwner}
            onEmailSignIn={handleEmailSignIn}
            onSignOut={handleSignOut}
            data={portfolioData}
            messages={contactMessages}
            onSavePortfolioDoc={handleSavePortfolioDoc}
            onUpdateMessage={handleUpdateMessage}
            onDeleteMessage={handleDeleteMessage}
            onToast={addToast}
          />
        );
      default:
        return (
          <EmptyState
            icon={Compass}
            title="404 — Sector Not Found"
            description="The coordinates you requested do not exist in this Personal Digital Universe."
            actionLabel="Return to Home"
            onAction={() => handleNavigate('home')}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#080B14] text-[#F5F7FF] font-sans selection:bg-[#4F8CFF]/30 selection:text-white relative overflow-x-hidden">
      {/* Fonts & Custom Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap');
        body { font-family: 'Inter', sans-serif; background-color: #080B14; color: #F5F7FF; }
        .font-heading { font-family: 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        .cosmic-grid {
          background-image:
            linear-gradient(to right, rgba(79, 140, 255, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(79, 140, 255, 0.06) 1px, transparent 1px);
          background-size: 48px 48px;
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spinSlow 45s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .animate-spin-slow, .animate-pulse { animation: none !important; }
        }
      `}</style>

      {/* Subtle Cosmic Grid & Ambient Glows */}
      <div className="fixed inset-0 cosmic-grid pointer-events-none" />
      <div className="fixed -top-40 -left-40 w-96 h-96 rounded-full bg-[#4F8CFF]/10 blur-[120px] pointer-events-none" />
      <div className="fixed top-1/3 -right-40 w-96 h-96 rounded-full bg-[#8B5CF6]/10 blur-[120px] pointer-events-none" />

      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-[#080B14]/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button onClick={() => handleNavigate('home')} className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] flex items-center justify-center shadow-[0_0_15px_rgba(79,140,255,0.4)]">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <span className="font-heading font-bold text-sm sm:text-base tracking-tight text-[#F5F7FF]">
              DIGITAL <span className="text-[#4F8CFF]">UNIVERSE</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = route === item.id || (item.id === 'projects' && route.startsWith('project-detail:'));
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    active
                      ? 'bg-[#4F8CFF]/15 text-[#4F8CFF] border border-[#4F8CFF]/35'
                      : 'text-[#A0AEC0] hover:text-[#F5F7FF] hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#131B2C] border border-white/10 hover:border-[#4F8CFF]/40 text-xs text-[#A0AEC0] hover:text-[#F5F7FF]"
              title="Global Search (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-[#4F8CFF]" />
              <span className="hidden sm:inline">Search</span>
              <span className="hidden md:inline px-1.5 py-0.5 rounded bg-[#080B14] font-mono text-[10px] border border-white/10">⌘K</span>
            </button>

            {settings.terminalEnabled && (
              <button
                onClick={() => setTerminalOpen(true)}
                className="p-2 rounded-xl bg-[#131B2C] border border-white/10 hover:border-[#22D3EE]/40 text-[#22D3EE]"
                title="Interactive Terminal"
              >
                <Terminal className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => handleNavigate('admin')}
              className={`p-2 rounded-xl border transition-colors ${
                route === 'admin'
                  ? 'bg-[#8B5CF6]/20 border-[#8B5CF6]/50 text-[#C4B5FD]'
                  : 'bg-[#131B2C] border-white/10 text-[#A0AEC0] hover:text-[#F5F7FF]'
              }`}
              title="Private Admin Dashboard"
            >
              {isOwner ? <Unlock className="w-4 h-4 text-emerald-400" /> : <Lock className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl bg-[#131B2C] border border-white/10 text-[#F5F7FF]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0E1423] px-4 py-3 grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`px-3 py-2.5 rounded-xl text-left text-sm font-medium ${
                  route === item.id ? 'bg-[#4F8CFF]/20 text-[#4F8CFF]' : 'text-[#A0AEC0] bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-8 min-h-[calc(100vh-140px)]">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0E1423]/60 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#A0AEC0]">
          <div>
            {settings.siteTitle} · {profile.fullName}
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => handleNavigate('projects')} className="hover:text-[#4F8CFF]">Projects</button>
            <button onClick={() => handleNavigate('knowledge')} className="hover:text-[#4F8CFF]">Knowledge</button>
            <button onClick={() => handleNavigate('contact')} className="hover:text-[#4F8CFF]">Contact</button>
            <button onClick={() => handleNavigate('admin')} className="hover:text-[#8B5CF6]">Admin</button>
          </div>
        </div>
      </footer>

      {/* Floating AI Assistant Trigger */}
      {settings.aiAssistantEnabled && !aiOpen && (
        <button
          onClick={() => setAiOpen(true)}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white text-xs font-mono shadow-[0_0_25px_rgba(139,92,246,0.45)] hover:scale-105 transition-transform"
        >
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">Ask Universe AI</span>
        </button>
      )}

      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-5 left-5 z-40 p-3 rounded-full bg-[#131B2C] border border-white/15 text-[#F5F7FF] hover:border-[#4F8CFF] shadow-lg"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Global Overlays */}
      <CommandSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} data={portfolioData} onNavigate={handleNavigate} />
      <InteractiveTerminal open={terminalOpen} onClose={() => setTerminalOpen(false)} data={portfolioData} onNavigate={handleNavigate} />
      <PersonalAIAssistant open={aiOpen} onClose={() => setAiOpen(false)} data={portfolioData} onNavigate={handleNavigate} />
      <ToastContainer toasts={toasts} onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))} />
    </div>
  );
}