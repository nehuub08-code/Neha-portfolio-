import type { MarkdownHeading, PortfolioData, SearchIndexItem, SkillItem } from '../types';

export function extractHeadings(markdown = ''): MarkdownHeading[] {
  const lines = markdown.split('\n');
  const headings: MarkdownHeading[] = [];
  let inCodeBlock = false;
  lines.forEach((line, idx) => {
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      return;
    }
    if (inCodeBlock) return;
    const match = line.match(/^(#{1,3})\s+(.+)$/);
    if (match) {
      headings.push({
        id: `heading-${idx}`,
        level: match[1].length,
        text: match[2].trim(),
      });
    }
  });
  return headings;
}

export function groupSkillsByCategory(skills: SkillItem[]): Record<string, SkillItem[]> {
  const groups: Record<string, SkillItem[]> = {};
  skills.forEach((s) => {
    if (!groups[s.category]) groups[s.category] = [];
    groups[s.category].push(s);
  });
  return groups;
}

export function buildSearchIndex(data: PortfolioData): SearchIndexItem[] {
  const list: SearchIndexItem[] = [];

  data.projects.forEach((p) => {
    list.push({
      id: `proj-${p.id}`,
      type: 'Projects',
      title: p.title,
      subtitle: `${p.status} · ${p.category}`,
      keywords: `${p.title} ${p.shortDescription} ${(p.technologies || []).join(' ')}`,
      route: `project-detail:${p.id}`,
    });
  });

  data.certifications.forEach((c) => {
    list.push({
      id: `cert-${c.id}`,
      type: 'Certificates',
      title: c.title,
      subtitle: `${c.issuer} · ${c.date}`,
      keywords: `${c.title} ${c.issuer} ${c.summary} ${c.skills.join(' ')}`,
      route: 'certificates',
    });
  });

  // Strictly index Published articles only (never drafts)
  data.articles
    .filter((a) => a.status === 'Published')
    .forEach((a) => {
      list.push({
        id: `art-${a.id}`,
        type: 'Knowledge',
        title: a.title,
        subtitle: `${a.category} · ${a.readingTime}`,
        keywords: `${a.title} ${a.excerpt} ${(a.tags || []).join(' ')}`,
        route: `article:${a.id}`,
      });
    });

  data.techLab.forEach((l) => {
    list.push({
      id: `lab-${l.id}`,
      type: 'Tech Lab',
      title: l.title,
      subtitle: `${l.category} · ${l.status}`,
      keywords: `${l.title} ${l.summary} ${(l.technologies || []).join(' ')}`,
      route: `lab-detail:${l.id}`,
    });
  });

  data.skills.forEach((s) => {
    list.push({
      id: `skill-${s.id}`,
      type: 'Skills',
      title: s.name,
      subtitle: `${s.category} · Self-Reported (${s.level})`,
      keywords: `${s.name} ${s.category} ${s.evidence || ''}`,
      route: 'professional',
    });
  });

  data.timeline.forEach((t) => {
    list.push({
      id: `tl-${t.id}`,
      type: 'Timeline',
      title: t.title,
      subtitle: `${t.date} · ${t.category}`,
      keywords: `${t.title} ${t.description} ${(t.bullets || []).join(' ')}`,
      route: 'journey',
    });
  });

  return list;
}

export function filterSearchItems(
  items: SearchIndexItem[],
  query: string,
  category: string,
): SearchIndexItem[] {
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
}

export function validateContactForm(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}): { ok: boolean; isSpam?: boolean; error?: string } {
  if (input.website && input.website.trim().length > 0) {
    return { ok: false, isSpam: true };
  }
  if (!input.name.trim()) {
    return { ok: false, error: 'Please enter your name.' };
  }
  const email = input.email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (!input.subject.trim()) {
    return { ok: false, error: 'Please enter a subject.' };
  }
  if (input.message.trim().length < 10) {
    return { ok: false, error: 'Message must be at least 10 characters long.' };
  }
  return { ok: true };
}

export function buildPublicAiContext(data: PortfolioData) {
  return {
    profile: {
      fullName: data.profile.fullName,
      headline: data.profile.headline,
      supportingStatement: data.profile.supportingStatement,
      degree: data.profile.degree,
      college: data.profile.college,
      cgpa: data.profile.cgpa,
      sem1Sgpa: data.profile.sem1Sgpa,
      availability: data.profile.availabilityStatus,
      about: data.profile.about,
      email: data.profile.email,
      whatsapp: data.profile.whatsapp,
      githubUrl: data.profile.githubUrl,
      linkedinUrl: data.profile.linkedinUrl,
      collaborationInterests: data.profile.collaborationInterests,
    },
    education: data.education,
    experiences: data.experiences,
    certifications: data.certifications.map((c) => ({
      title: c.title,
      issuer: c.issuer,
      date: c.date,
      credentialId: c.credentialId,
      skills: c.skills,
    })),
    achievements: data.achievements,
    skills: data.skills.map((s) => ({
      name: s.name,
      category: s.category,
      selfReportedLevel: s.level,
      evidence: s.evidence,
    })),
    softSkills: data.softSkills.map((s) => s.label),
    projects: data.projects.map((p) => ({
      id: p.id,
      title: p.title,
      status: p.status,
      shortDescription: p.shortDescription,
      technologies: p.technologies,
      documentationPending: Boolean(p.documentationPending),
      architectureNodes: p.architectureNodes?.map((n) => ({
        label: n.label,
        status: n.status,
        responsibility: n.responsibility,
      })),
    })),
    publishedArticles: data.articles
      .filter((a) => a.status === 'Published')
      .map((a) => ({ title: a.title, category: a.category, excerpt: a.excerpt })),
    currentlyBuilding: data.currentlyBuilding,
    timeline: data.timeline,
  };
}

export function deriveAssistantSources(query: string): Array<{ label: string; route: string }> {
  const qLower = query.toLowerCase();
  const sources: Array<{ label: string; route: string }> = [];
  if (qLower.includes('agentos') || qLower.includes('agent')) {
    sources.push({ label: 'AgentOS Details', route: 'project-detail:agentos' });
  }
  if (qLower.includes('skillmatch')) {
    sources.push({ label: 'SkillMatch Details', route: 'project-detail:skillmatch' });
  }
  if (qLower.includes('cert') || qLower.includes('aws') || qLower.includes('kaggle') || qLower.includes('nptel') || qLower.includes('cisco') || qLower.includes('smartbridge')) {
    sources.push({ label: 'Certificates', route: 'certificates' });
  }
  if (
    qLower.includes('skill') ||
    qLower.includes('tech') ||
    qLower.includes('python') ||
    qLower.includes('react') ||
    qLower.includes('cgpa') ||
    qLower.includes('sgpa')
  ) {
    sources.push({ label: 'Professional Profile', route: 'professional' });
  }
  if (qLower.includes('journey') || qLower.includes('semester') || qLower.includes('year')) {
    sources.push({ label: 'Academic Journey', route: 'journey' });
  }
  if (qLower.includes('contact') || qLower.includes('email') || qLower.includes('whatsapp') || qLower.includes('linkedin')) {
    sources.push({ label: 'Contact Page', route: 'contact' });
  }
  if (qLower.includes('learn') || qLower.includes('building') || qLower.includes('research') || qLower.includes('llm') || qLower.includes('deep learning')) {
    sources.push({ label: 'Building & Upcoming', route: 'building' });
  }
  if (sources.length === 0) {
    sources.push({ label: 'Academic Journey', route: 'journey' }, { label: 'Certificates', route: 'certificates' });
  }
  return sources;
}

export function sanitizeExternalUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return '';
}
