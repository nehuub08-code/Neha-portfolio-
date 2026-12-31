export type SkillLevel =
  | 'Learning'
  | 'Practiced'
  | 'Independently implemented'
  | 'Advanced practical experience';

export type ProjectStatus = 'Planned' | 'In Progress' | 'Completed' | 'Archived';

export type ArchStatus =
  | 'Implemented'
  | 'Partially Implemented'
  | 'Planned'
  | 'Experimental'
  | 'Unverified';

export type ThemeMode = 'dark' | 'light';

export const SKILL_LEVELS: SkillLevel[] = [
  'Learning',
  'Practiced',
  'Independently implemented',
  'Advanced practical experience',
];

export const PROJECT_STATUSES: ProjectStatus[] = ['Planned', 'In Progress', 'Completed', 'Archived'];

export const ARCH_STATUSES: ArchStatus[] = [
  'Implemented',
  'Partially Implemented',
  'Planned',
  'Experimental',
  'Unverified',
];

export const SKILL_CATEGORIES = [
  'Programming',
  'Frontend',
  'Backend',
  'Database',
  'AI/ML',
  'Tools',
  'Concepts',
] as const;

export const TECH_LAB_CATEGORIES = [
  'AI Experiments',
  'Backend Experiments',
  'Frontend Experiments',
  'Research & Learning',
  'Development Notes',
  'Architecture Explorations',
] as const;

export interface AboutContent {
  personalIntro: string;
  educationalBackground: string;
  technicalInterests: string;
  developmentJourney: string;
  personalValues: string;
  careerGoals: string;
  currentFocus: string;
  whatImBuilding: string;
  whatImLearning: string;
}

export interface ProfileData {
  fullName: string;
  headline: string;
  supportingStatement: string;
  availabilityStatus: string;
  availabilityActive: boolean;
  email: string;
  whatsapp: string;
  whatsappUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  otherSocialUrl: string;
  resumeUrl: string;
  resumeFileName: string;
  college: string;
  degree: string;
  cgpa: string;
  sem1Sgpa: string;
  journeyOneLiner: string;
  collaborationInterests: string;
  about: AboutContent;
}

export interface SiteSettings {
  siteTitle: string;
  siteDescription: string;
  aiAssistantEnabled: boolean;
  githubUsername: string;
  seoKeywords: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  level: SkillLevel;
  evidence: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl: string;
  credentialId?: string;
  summary: string;
  skills: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  metric?: string;
}

export interface ArchSubModule {
  name: string;
  status: ArchStatus;
  detail: string;
}

export interface ArchNode {
  id: string;
  stage: number;
  label: string;
  shortRole: string;
  responsibility: string;
  status: ArchStatus;
  subModules: ArchSubModule[];
}

export interface AgentOSSections {
  overview: string;
  problemStatement: string;
  objectives: string;
  systemArchitecture: string;
  agentResponsibilities: string;
  backendDesign: string;
  memoryDesign: string;
  taskLifecycle: string;
  securityConsiderations: string;
  challenges: string;
  currentStatus: string;
  futureImprovements: string;
  githubNote: string;
  liveDemoNote: string;
}

export interface SkillMatchFields {
  problemStatement: string;
  frontendArchitecture: string;
  backendArchitecture: string;
  databaseDesign: string;
  matchingLogic: string;
  apis: string;
  implementedFeatures: string;
  challenges: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  status: ProjectStatus;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  isAgentOS?: boolean;
  isSkillMatch?: boolean;
  documentationPending?: boolean;
  architectureNodes?: ArchNode[];
  sections?: AgentOSSections;
  skillMatchFields?: SkillMatchFields;
}

export interface TechLabItem {
  id: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  technologies: string[];
  content: string;
  updatedAt: string;
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  tags: string[];
  status: 'Draft' | 'Published';
  readingTime: string;
  publishedAt: string;
  excerpt: string;
  content: string;
}

export interface TimelineItem {
  id: string;
  order: number;
  date: string;
  category: string;
  title: string;
  description: string;
  bullets?: string[];
}

export interface UpcomingItem {
  id: string;
  title: string;
  track: 'Research Paper' | 'Machine Learning' | 'Deep Learning' | 'LLM & AI Agents';
  status: 'Planned' | 'Exploring' | 'Upcoming';
  description: string;
  plannedOutputs: string[];
}

export interface CurrentlyBuildingData {
  focusSummary: string;
  currentProjects: string[];
  learningTopics: string[];
  technicalGoals: string[];
  activeExperiments: string[];
  upcomingTracks: UpcomingItem[];
}

export interface SoftSkillItem {
  id: string;
  label: string;
  detail: string;
}

export interface PortfolioData {
  profile: ProfileData;
  settings: SiteSettings;
  skills: SkillItem[];
  skillMatrix: Array<{ category: string; skills: string }>;
  softSkills: SoftSkillItem[];
  education: EducationItem[];
  experiences: ExperienceItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  projects: ProjectItem[];
  techLab: TechLabItem[];
  articles: ArticleItem[];
  timeline: TimelineItem[];
  currentlyBuilding: CurrentlyBuildingData;
}

export interface ToastItem {
  id: number;
  message: string;
  type: 'success' | 'info' | 'error';
}

export interface SearchIndexItem {
  id: string;
  type: 'Projects' | 'Knowledge' | 'Tech Lab' | 'Skills' | 'Certificates' | 'Timeline';
  title: string;
  subtitle: string;
  keywords: string;
  route: string;
}

export interface MarkdownHeading {
  id: string;
  level: number;
  text: string;
}
