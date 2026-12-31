import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Briefcase,
  ChevronDown,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  Github,
  GraduationCap,
  Heart,
  Info,
  Layers,
  Linkedin,
  Mail,
  MessageCircle,
  Quote,
  RefreshCw,
  Rocket,
  Search,
  Send,
  Shield,
  Sparkles,
  User,
  Wrench,
  ZoomIn,
} from 'lucide-react';
import type { CertificationItem, PortfolioData, ProjectItem } from '../types';
import { PROJECT_STATUSES, TECH_LAB_CATEGORIES } from '../types';
import {
  extractHeadings,
  groupSkillsByCategory,
  sanitizeExternalUrl,
  validateContactForm,
} from '../utils/portfolioLogic';
import { EmptyState, GlassCard, OrbitalUniverseVisual, SimpleMarkdown, StatusBadge } from './ui';

type ToastFn = (message: string, type?: 'success' | 'info' | 'error') => void;

export function HomePage({
  data,
  onNavigate,
  onOpenAI,
  onSelectCertificate,
}: {
  data: PortfolioData;
  onNavigate: (route: string) => void;
  onOpenAI: () => void;
  onSelectCertificate: (cert: CertificationItem) => void;
}) {
  const { profile, projects, certifications, currentlyBuilding, settings } = data;
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 2);
  const githubHref = sanitizeExternalUrl(profile.githubUrl);
  const linkedinHref = sanitizeExternalUrl(profile.linkedinUrl);
  const whatsappHref = sanitizeExternalUrl(profile.whatsappUrl);

  return (
    <div className="space-y-16 pb-12">
      {/* HERO SECTION */}
      <section className="relative pt-4 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#131B2C] border border-[#22D3EE]/30 text-xs font-mono text-[#22D3EE]">
              <span
                aria-hidden="true"
                className={`w-2 h-2 rounded-full ${profile.availabilityActive ? 'bg-emerald-400' : 'bg-slate-500'}`}
              />
              <span>{profile.availabilityStatus}</span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-sm text-[#4F8CFF] tracking-wider uppercase">
                Personal Digital Universe
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-[#F5F7FF] tracking-tight leading-[1.1] [text-wrap:balance]">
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

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-nowrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('journey')}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] hover:opacity-95 text-white font-medium text-xs sm:text-sm whitespace-nowrap shadow-[0_0_25px_rgba(79,140,255,0.35)] transition-all hover:scale-[1.02] cursor-pointer"
              >
                <Compass className="w-4 h-4 shrink-0" />
                Explore Journey
              </button>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl bg-[#131B2C] hover:bg-[#1a253b] text-[#F5F7FF] border border-white/15 font-medium text-xs sm:text-sm whitespace-nowrap transition-all hover:scale-[1.02] cursor-pointer"
              >
                <Rocket className="w-4 h-4 text-[#22D3EE] shrink-0" />
                View Projects
              </button>
              <button
                type="button"
                onClick={() => onNavigate('certificates')}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#F5F7FF] border border-white/10 text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer"
              >
                <Award className="w-4 h-4 text-[#4F8CFF] shrink-0" />
                Certificates
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#CBD5E1] hover:text-[#F5F7FF] border border-white/10 text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4 shrink-0" />
                Contact
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/10">
              <div className="flex items-center gap-2">
                {githubHref && (
                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub profile"
                    title="GitHub"
                    className="p-2 rounded-lg bg-[#131B2C] border border-white/10 text-[#A0AEC0] hover:text-[#F5F7FF] hover:border-[#4F8CFF]/50 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {linkedinHref && (
                  <a
                    href={linkedinHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    title="LinkedIn"
                    className="p-2 rounded-lg bg-[#131B2C] border border-white/10 text-[#A0AEC0] hover:text-[#22D3EE] hover:border-[#22D3EE]/50 transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email Neha Borkar"
                  title={profile.email}
                  className="p-2 rounded-lg bg-[#131B2C] border border-white/10 text-[#A0AEC0] hover:text-[#4F8CFF] hover:border-[#4F8CFF]/50 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp Neha Borkar"
                    title={`WhatsApp ${profile.whatsapp}`}
                    className="p-2 rounded-lg bg-[#131B2C] border border-white/10 text-[#A0AEC0] hover:text-emerald-400 hover:border-emerald-400/50 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                )}
              </div>
              <div className="flex items-center gap-2 sm:ml-auto">
                {settings.aiAssistantEnabled && (
                  <button
                    type="button"
                    onClick={onOpenAI}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E1423] border border-[#8B5CF6]/40 text-[#C4B5FD] text-xs font-mono hover:bg-[#8B5CF6]/15 cursor-pointer transition-colors"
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

      {/* ACADEMIC HIGHLIGHTS BAR */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Current CGPA', value: profile.cgpa, sub: 'B.Tech Computer Engineering', color: '#4F8CFF' },
          { label: 'Semester 1 SGPA', value: profile.sem1Sgpa, sub: 'Academic Excellence', color: '#8B5CF6' },
          { label: 'Certifications', value: String(certifications.length), sub: 'AWS · SmartBridge · Kaggle · Cisco · NPTEL', color: '#22D3EE' },
          { label: 'Focus Areas', value: 'AI + Web', sub: 'ML, DL, LLMs & Full-Stack', color: '#10B981' },
        ].map((stat, idx) => (
          <GlassCard key={stat.label} className={`p-5 animate-fade-up stagger-${idx + 1}`}>
            <div className="text-xs font-mono uppercase tracking-wider text-[#A0AEC0]">{stat.label}</div>
            <div className="text-2xl sm:text-3xl font-heading font-bold mt-1 tabular-nums" style={{ color: stat.color }}>
              {stat.value}
            </div>
            <div className="text-xs text-[#A0AEC0] mt-1 line-clamp-1">{stat.sub}</div>
          </GlassCard>
        ))}
      </section>

      {/* THREE IDENTITIES PILLARS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            icon: User,
            color: '#4F8CFF',
            title: 'Academic Journey',
            desc: '9.27 CGPA (9.50 Sem 1 SGPA) at D.Y. Patil College of Engineering and Innovation, Varale — First Year to Second Year.',
            route: 'journey',
          },
          {
            icon: GraduationCap,
            color: '#8B5CF6',
            title: 'Verified Certificates',
            desc: '5 completed credentials across AWS ML, SmartBridge BFSI AI Internship, Kaggle Deep Learning, Cisco Modern AI & NPTEL.',
            route: 'certificates',
          },
          {
            icon: Cpu,
            color: '#22D3EE',
            title: 'Projects & Upcoming AI',
            desc: 'Interactive architecture for AgentOS, SkillMatch documentation, and upcoming research paper, ML, DL & LLM projects.',
            route: 'building',
          },
        ].map((pillar) => (
          <GlassCard
            key={pillar.title}
            onClick={() => onNavigate(pillar.route)}
            ariaLabel={`Open ${pillar.title}`}
            className="p-6 group"
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 border"
              style={{
                backgroundColor: `${pillar.color}18`,
                borderColor: `${pillar.color}40`,
                color: pillar.color,
              }}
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
            <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">Featured Engineering</span>
            <h2 className="text-2xl font-heading font-bold text-[#F5F7FF] mt-1">Core Projects</h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="text-sm font-mono text-[#4F8CFF] hover:underline flex items-center gap-1 cursor-pointer"
          >
            All Projects <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((proj) => (
            <GlassCard
              key={proj.id}
              onClick={() => onNavigate(`project-detail:${proj.id}`)}
              ariaLabel={`Inspect ${proj.title}`}
              className="p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono text-[#22D3EE]">{proj.category}</span>
                  <StatusBadge status={proj.status} />
                </div>
                <h3 className="text-xl font-heading font-bold text-[#F5F7FF] group-hover:text-[#4F8CFF] transition-colors mb-2">
                  {proj.title}
                </h3>
                <p className="text-sm text-[#A0AEC0] leading-relaxed mb-4">{proj.shortDescription}</p>
                {proj.documentationPending && (
                  <div className="mb-4 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300">
                    Implementation details being documented.
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {(proj.technologies || []).slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-[#080B14] border border-white/10 text-[11px] font-mono text-[#CBD5E1]"
                    >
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
              <span className="text-xs font-mono text-[#C4B5FD] uppercase tracking-wider">Live Focus</span>
              <h2 className="text-2xl font-heading font-bold text-[#F5F7FF] mt-1">What I&apos;m Building Now</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('building')}
              className="px-4 py-2 rounded-xl bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/25 border border-[#8B5CF6]/35 text-[#C4B5FD] text-xs font-mono self-start cursor-pointer"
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
              <div className="text-xs font-mono text-[#C4B5FD] mb-2">UPCOMING: RESEARCH, ML, DL &amp; LLMS</div>
              <ul className="space-y-2 text-sm text-[#F5F7FF]/90">
                {(currentlyBuilding.upcomingTracks || []).map((track) => (
                  <li key={track.id} className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                    <span>
                      {track.title} <span className="text-xs font-mono text-[#22D3EE]">({track.status})</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* CERTIFICATES PREVIEW STRIP */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">Verified Credentials</span>
            <h2 className="text-2xl font-heading font-bold text-[#F5F7FF] mt-1">Certifications</h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('certificates')}
            className="text-sm font-mono text-[#4F8CFF] hover:underline flex items-center gap-1 cursor-pointer"
          >
            View All ({certifications.length}) <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.slice(0, 3).map((cert) => (
            <GlassCard
              key={cert.id}
              onClick={() => onSelectCertificate(cert)}
              ariaLabel={`View certificate: ${cert.title}`}
              className="overflow-hidden group flex flex-col"
            >
              <div className="relative aspect-[16/11] bg-white overflow-hidden border-b border-white/10">
                <img
                  src={cert.imageUrl}
                  alt={cert.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-full bg-[#080B14]/85 text-white text-xs font-mono inline-flex items-center gap-1.5">
                    <ZoomIn className="w-3.5 h-3.5" /> Inspect
                  </span>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono text-[#22D3EE]">{cert.issuer}</div>
                  <h3 className="text-sm font-heading font-semibold text-[#F5F7FF] mt-1 line-clamp-2">{cert.title}</h3>
                </div>
                <div className="text-[11px] font-mono text-[#A0AEC0]">{cert.date}</div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}

export function AboutPage({
  data,
  onNavigate,
}: {
  data: PortfolioData;
  onNavigate: (route: string) => void;
}) {
  const { profile, timeline } = data;
  const about = profile.about;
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
    { label: 'What I Am Learning', value: about.whatImLearning, icon: BookOpen },
  ];

  return (
    <div className="space-y-10 pb-12">
      <div>
        <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">Identity &amp; Story</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">About Me</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          An honest overview of my background as a B.Tech Computer Engineering student at {profile.college},
          my technical interests, values, and learning direction.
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

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-heading font-bold text-[#F5F7FF]">Journey Timeline Preview</h2>
          <button
            type="button"
            onClick={() => onNavigate('journey')}
            className="text-xs font-mono text-[#4F8CFF] hover:underline cursor-pointer"
          >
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

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  updated_at: string;
}

export function CertificatesPage({
  data,
  onSelectCertificate,
}: {
  data: PortfolioData;
  onSelectCertificate: (cert: CertificationItem) => void;
}) {
  const { certifications } = data;
  const [selectedIssuer, setSelectedIssuer] = useState('All');
  const issuers = useMemo(
    () => ['All', ...Array.from(new Set(certifications.map((c) => c.issuer.split('·')[0].trim())))],
    [certifications],
  );

  const filtered = useMemo(() => {
    if (selectedIssuer === 'All') return certifications;
    return certifications.filter((c) => c.issuer.startsWith(selectedIssuer));
  }, [certifications, selectedIssuer]);

  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">Verified Credentials</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">
          Certificates &amp; Internships
        </h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          {certifications.length} completed certifications and virtual internship credentials earned across AI/ML,
          Deep Learning, Data Science, Modern AI, and Cloud ML Engineering. Click any certificate to inspect it full size.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {issuers.map((issuer) => (
          <button
            type="button"
            key={issuer}
            onClick={() => setSelectedIssuer(issuer)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors cursor-pointer ${
              selectedIssuer === issuer
                ? 'bg-[#4F8CFF]/20 text-[#93C5FD] border border-[#4F8CFF]/40'
                : 'bg-[#131B2C] text-[#A0AEC0] border border-white/10 hover:text-[#F5F7FF]'
            }`}
          >
            {issuer}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((cert, idx) => (
          <GlassCard
            key={cert.id}
            onClick={() => onSelectCertificate(cert)}
            ariaLabel={`Open certificate preview for ${cert.title}`}
            className={`overflow-hidden group flex flex-col animate-fade-up stagger-${Math.min(idx + 1, 5)}`}
          >
            <div className="relative aspect-[16/11] bg-white overflow-hidden border-b border-white/10">
              <img
                src={cert.imageUrl}
                alt={cert.title}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3.5 py-1.5 rounded-full bg-[#080B14]/90 text-white text-xs font-mono inline-flex items-center gap-1.5 shadow-lg">
                  <ZoomIn className="w-3.5 h-3.5" /> View Full Certificate
                </span>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-[#22D3EE]">{cert.issuer}</span>
                </div>
                <h2 className="text-base font-heading font-bold text-[#F5F7FF] leading-snug group-hover:text-[#4F8CFF] transition-colors">
                  {cert.title}
                </h2>
                <p className="text-xs text-[#A0AEC0] leading-relaxed">{cert.summary}</p>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.slice(0, 3).map((sk) => (
                    <span
                      key={sk}
                      className="px-2 py-0.5 rounded bg-[#080B14] border border-white/10 text-[10px] font-mono text-[#CBD5E1]"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#A0AEC0]">
                  <span>{cert.date}</span>
                  {cert.credentialId && <span className="text-[#4F8CFF]">Verified ID</span>}
                </div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export function ProfessionalPage({
  data,
  onToast,
  onSelectCertificate,
  onNavigate,
}: {
  data: PortfolioData;
  onToast: ToastFn;
  onSelectCertificate: (cert: CertificationItem) => void;
  onNavigate: (route: string) => void;
}) {
  const { profile, education, skills, experiences, certifications, achievements, settings } = data;
  const [ghRepos, setGhRepos] = useState<GitHubRepo[]>([]);
  const [ghStatus, setGhStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');
  const [ghLastSync, setGhLastSync] = useState<string | null>(null);

  const groupedSkills = useMemo(() => groupSkillsByCategory(skills), [skills]);

  const fetchGitHub = useCallback(async () => {
    if (!settings.githubUsername) return;
    setGhStatus('loading');
    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(settings.githubUsername)}/repos?sort=updated&per_page=6`,
      );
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
    } else {
      setGhRepos([]);
      setGhStatus('idle');
    }
  }, [settings.githubUsername, fetchGitHub]);

  const safeResume = sanitizeExternalUrl(profile.resumeUrl);

  return (
    <div className="space-y-12 pb-12">
      <div>
        <span className="text-xs font-mono text-[#4F8CFF] uppercase tracking-wider">Engineering Credentials</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">Professional Profile</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          Education, academic scores, internships, verified certificates, technical skills, and live GitHub repositories.
        </p>
      </div>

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
            <FileText className="w-5 h-5 text-[#22D3EE]" /> Academic Snapshot
          </h2>
          <GlassCard className="p-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#080B14]/70 border border-white/10 text-center">
                <div className="text-2xl font-heading font-bold text-[#4F8CFF] tabular-nums">{profile.cgpa}</div>
                <div className="text-[11px] font-mono text-[#A0AEC0]">Current CGPA</div>
              </div>
              <div className="p-3 rounded-xl bg-[#080B14]/70 border border-white/10 text-center">
                <div className="text-2xl font-heading font-bold text-[#8B5CF6] tabular-nums">{profile.sem1Sgpa}</div>
                <div className="text-[11px] font-mono text-[#A0AEC0]">Sem 1 SGPA</div>
              </div>
            </div>
            {safeResume ? (
              <button
                type="button"
                onClick={() => window.open(safeResume, '_blank', 'noopener,noreferrer')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#4F8CFF]/15 hover:bg-[#4F8CFF]/25 border border-[#4F8CFF]/40 text-[#93C5FD] text-sm font-medium cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Open / Download Resume
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onNavigate('contact');
                  onToast('Reach out via Email or WhatsApp to request Neha’s latest resume PDF.', 'info');
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#4F8CFF]/15 hover:bg-[#4F8CFF]/25 border border-[#4F8CFF]/40 text-[#93C5FD] text-sm font-medium cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Request Resume
              </button>
            )}
          </GlassCard>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <h2 className="text-2xl font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
            <Code2 className="w-5 h-5 text-[#8B5CF6]" /> Technical Skills (Self-Reported)
          </h2>
          <p className="text-xs font-mono text-[#A0AEC0] mt-1">
            Self-reported learning and development levels with supporting context.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(groupedSkills).map(([category, catSkills]) => (
            <GlassCard key={category} className="p-5 space-y-3">
              <h3 className="font-heading font-semibold text-[#F5F7FF] border-b border-white/10 pb-2 flex items-center justify-between">
                <span>{category}</span>
                <span className="text-xs font-mono text-[#A0AEC0] tabular-nums">{catSkills.length} items</span>
              </h3>
              <div className="space-y-2.5">
                {catSkills.map((sk) => (
                  <div key={sk.id} className="p-3 rounded-xl bg-[#080B14]/70 border border-white/5 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[#F5F7FF]">{sk.name}</span>
                      <StatusBadge status={sk.level} />
                    </div>
                    {sk.evidence && <p className="text-xs text-[#A0AEC0]">{sk.evidence}</p>}
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-[#4F8CFF]" /> Experience &amp; Internships
          </h2>
          {experiences.map((exp) => (
            <GlassCard key={exp.id} className="p-5 space-y-1.5">
              <div className="font-semibold text-[#F5F7FF] text-base">{exp.role}</div>
              <div className="text-xs font-mono text-[#4F8CFF]">
                {exp.organization} · {exp.period}
              </div>
              <p className="text-sm text-[#A0AEC0] pt-1 leading-relaxed">{exp.description}</p>
            </GlassCard>
          ))}
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#8B5CF6]" /> Achievements
          </h2>
          <div className="space-y-3">
            {achievements.map((ach) => (
              <GlassCard key={ach.id} className="p-4 flex items-start gap-3">
                {ach.metric && (
                  <div className="px-2.5 py-1.5 rounded-xl bg-[#4F8CFF]/15 border border-[#4F8CFF]/35 text-sm font-heading font-bold text-[#4F8CFF] tabular-nums shrink-0">
                    {ach.metric}
                  </div>
                )}
                <div>
                  <div className="font-semibold text-[#F5F7FF] text-sm">{ach.title}</div>
                  <div className="text-xs text-[#A0AEC0] mt-0.5 leading-relaxed">{ach.description}</div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
            <Award className="w-5 h-5 text-[#22D3EE]" /> Certificates ({certifications.length})
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('certificates')}
            className="text-xs font-mono text-[#4F8CFF] hover:underline flex items-center gap-1 cursor-pointer"
          >
            Full Gallery <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert) => (
            <GlassCard
              key={cert.id}
              onClick={() => onSelectCertificate(cert)}
              ariaLabel={`Inspect ${cert.title}`}
              className="overflow-hidden group flex flex-col"
            >
              <div className="aspect-[16/11] bg-white overflow-hidden border-b border-white/10">
                <img
                  src={cert.imageUrl}
                  alt={cert.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <div className="text-[11px] font-mono text-[#22D3EE]">{cert.issuer}</div>
                <div className="font-semibold text-[#F5F7FF] text-sm mt-1 line-clamp-2">{cert.title}</div>
                <div className="text-[11px] font-mono text-[#A0AEC0] mt-1">{cert.date}</div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
            <Github className="w-5 h-5 text-[#F5F7FF]" /> Live GitHub Repositories
          </h2>
          {settings.githubUsername && (
            <div className="flex items-center gap-3 text-xs font-mono text-[#A0AEC0]">
              <a
                href={sanitizeExternalUrl(profile.githubUrl)}
                target="_blank"
                rel="noreferrer"
                className="text-[#4F8CFF] hover:underline"
              >
                @{settings.githubUsername}
              </a>
              {ghLastSync && <span className="text-[#22D3EE]">Synced: {ghLastSync}</span>}
              <button
                type="button"
                aria-label="Refresh GitHub repositories"
                onClick={fetchGitHub}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#F5F7FF] cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${ghStatus === 'loading' ? 'animate-spin' : ''}`} />
              </button>
            </div>
          )}
        </div>

        {ghStatus === 'error' ? (
          <EmptyState
            icon={AlertCircle}
            title="Unable to Reach GitHub API"
            description="GitHub public API rate limit or network error occurred. Visit github.com/nehuub08-code directly or retry syncing."
            actionLabel="Retry Sync"
            onAction={fetchGitHub}
          />
        ) : ghRepos.length === 0 && ghStatus === 'ok' ? (
          <EmptyState
            icon={FolderGit2}
            title="No Public Repositories Found"
            description="Check github.com/nehuub08-code for upcoming project releases."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ghRepos.map((repo) => (
              <GlassCard key={repo.id} className="p-4 flex flex-col justify-between">
                <div>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-heading font-semibold text-[#4F8CFF] hover:underline flex items-center gap-1.5"
                  >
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

export function ProjectsPage({
  data,
  onNavigate,
}: {
  data: PortfolioData;
  onNavigate: (route: string) => void;
}) {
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
        <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">Engineering Showcase</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">Projects</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          Interactive system architectures, active engineering builds, and transparently tracked development statuses.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#A0AEC0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            aria-label="Filter projects"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter projects by name or technology..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#131B2C] border border-white/10 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#4F8CFF]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['All', ...PROJECT_STATUSES].map((st) => (
            <button
              type="button"
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                statusFilter === st
                  ? 'bg-[#4F8CFF]/20 text-[#93C5FD] border border-[#4F8CFF]/40'
                  : 'bg-[#131B2C] text-[#A0AEC0] border border-white/10 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Rocket}
          title="No Matching Projects"
          description="Try clearing the search query or selecting another status filter."
          actionLabel="Show All Projects"
          onAction={() => {
            setStatusFilter('All');
            setSearch('');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((proj) => {
            const safeGh = sanitizeExternalUrl(proj.githubUrl);
            const safeLive = sanitizeExternalUrl(proj.liveUrl);
            return (
              <GlassCard key={proj.id} className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono text-[#22D3EE]">{proj.category}</span>
                    <StatusBadge status={proj.status} />
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`project-detail:${proj.id}`)}
                    className="text-left text-xl font-heading font-bold text-[#F5F7FF] hover:text-[#4F8CFF] transition-colors mb-2 cursor-pointer"
                  >
                    {proj.title}
                  </button>
                  <p className="text-sm text-[#A0AEC0] leading-relaxed mb-4">{proj.shortDescription}</p>
                  {proj.documentationPending && (
                    <div className="mb-4 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300">
                      Implementation details being documented.
                    </div>
                  )}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {(proj.technologies || []).map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-md bg-[#080B14] border border-white/10 text-xs font-mono text-[#CBD5E1]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-3 text-[#A0AEC0]">
                    {safeGh && (
                      <a
                        href={safeGh}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-white flex items-center gap-1"
                      >
                        <Github className="w-3.5 h-3.5" /> Source
                      </a>
                    )}
                    {safeLive && (
                      <a
                        href={safeLive}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[#22D3EE] flex items-center gap-1"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Demo
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`project-detail:${proj.id}`)}
                    className="text-[#4F8CFF] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    Open Project Profile <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ProjectDetailPage({
  project,
  onBack,
}: {
  project?: ProjectItem;
  onBack: () => void;
}) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(
    project?.architectureNodes?.[0]?.id || null,
  );

  useEffect(() => {
    setSelectedNodeId(project?.architectureNodes?.[0]?.id || null);
  }, [project?.id]);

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

  const activeNode =
    project.architectureNodes?.find((n) => n.id === selectedNodeId) || project.architectureNodes?.[0];

  const agentOSSections = project.sections
    ? ([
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
        ['13. GitHub Repository', sanitizeExternalUrl(project.githubUrl) || project.sections.githubNote],
        ['14. Live Demonstration', sanitizeExternalUrl(project.liveUrl) || project.sections.liveDemoNote],
      ] as Array<[string, string]>)
    : [];

  return (
    <div className="space-y-8 pb-12">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-mono text-[#A0AEC0] hover:text-[#4F8CFF] cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Projects
      </button>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-mono text-[#22D3EE] uppercase">{project.category}</span>
          <StatusBadge status={project.status} />
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF]">{project.title}</h1>
        <p className="text-base text-[#A0AEC0] max-w-3xl leading-relaxed">{project.shortDescription}</p>
        <div className="flex flex-wrap gap-2">
          {(project.technologies || []).map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-lg bg-[#131B2C] border border-white/10 text-xs font-mono text-[#F5F7FF]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {project.documentationPending && (
        <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/35 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <div className="font-heading font-semibold text-amber-200">
              Implementation details being documented.
            </div>
            <p className="text-sm text-amber-200/80 mt-1">
              To maintain strict technical accuracy, no algorithms, database schemas, authentication flows, or AI
              capabilities are fabricated here. Details will be added as implementation is verified.
            </p>
          </div>
        </div>
      )}

      {project.architectureNodes && project.architectureNodes.length > 0 && (
        <GlassCard className="p-6 space-y-6">
          <div>
            <span className="text-xs font-mono text-[#22D3EE] uppercase">Interactive System Architecture</span>
            <h2 className="text-xl font-heading font-bold text-[#F5F7FF] mt-1">
              Architecture Flow &amp; Module Status Explorer
            </h2>
            <p className="text-xs text-[#A0AEC0] mt-1">
              Click any stage below to inspect its responsibility, sub-modules, and honest implementation status.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch gap-3">
            {project.architectureNodes.map((node, idx) => (
              <React.Fragment key={node.id}>
                <button
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`flex-1 flex flex-col p-4 rounded-xl border text-left transition-all cursor-pointer ${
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
                {idx < project.architectureNodes!.length - 1 && (
                  <div className="flex items-center justify-center self-center text-[#4F8CFF]/60 shrink-0" aria-hidden="true">
                    <ArrowRight className="w-4 h-4 hidden lg:block" />
                    <ChevronDown className="w-4 h-4 lg:hidden" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {activeNode && (
            <div className="p-5 rounded-xl bg-[#080B14] border border-[#4F8CFF]/30 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-heading font-bold text-[#F5F7FF]">{activeNode.label}</h3>
                <StatusBadge status={activeNode.status} />
              </div>
              <p className="text-sm text-[#A0AEC0] leading-relaxed">{activeNode.responsibility}</p>

              {activeNode.subModules && activeNode.subModules.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-xs font-mono text-[#C4B5FD] uppercase">Associated Modules</div>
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

      {project.skillMatchFields && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {(
            [
              ['Problem Statement', project.skillMatchFields.problemStatement],
              ['Frontend Architecture', project.skillMatchFields.frontendArchitecture],
              ['Backend Architecture', project.skillMatchFields.backendArchitecture],
              ['Database Design', project.skillMatchFields.databaseDesign],
              ['Matching Logic', project.skillMatchFields.matchingLogic],
              ['APIs', project.skillMatchFields.apis],
              ['Implemented Features', project.skillMatchFields.implementedFeatures],
              ['Challenges', project.skillMatchFields.challenges],
            ] as Array<[string, string]>
          ).map(([label, val]) => (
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

export function TechLabPage({
  data,
  selectedLabId,
  onSelectLab,
}: {
  data: PortfolioData;
  selectedLabId: string | null;
  onSelectLab: (id: string | null) => void;
}) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  if (selectedLabId) {
    const item = data.techLab.find((l) => l.id === selectedLabId);
    if (!item) {
      return (
        <EmptyState
          icon={Cpu}
          title="Experiment Not Found"
          description="This Tech Lab item could not be found."
          actionLabel="Back to Tech Lab"
          onAction={() => onSelectLab(null)}
        />
      );
    }
    return (
      <div className="space-y-6 pb-12">
        <button
          type="button"
          onClick={() => onSelectLab(null)}
          className="inline-flex items-center gap-1.5 text-sm font-mono text-[#A0AEC0] hover:text-[#4F8CFF] cursor-pointer"
        >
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
              <span
                key={t}
                className="px-2.5 py-0.5 rounded bg-[#080B14] border border-white/10 text-xs font-mono text-[#93C5FD]"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="pt-4 border-t border-white/10">
            <SimpleMarkdown content={item.content} />
          </div>
        </GlassCard>
      </div>
    );
  }

  const categories = ['All', ...TECH_LAB_CATEGORIES];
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
        <span className="text-xs font-mono text-[#C4B5FD] uppercase tracking-wider">Technical Laboratory</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">Tech Lab</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          Experiments, architecture explorations, and development notes across AI, backend, and frontend engineering.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#A0AEC0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            aria-label="Search experiments and notes"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search experiments & notes..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#131B2C] border border-white/10 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#4F8CFF]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              type="button"
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer whitespace-nowrap ${
                category === c
                  ? 'bg-[#8B5CF6]/20 text-[#C4B5FD] border border-[#8B5CF6]/40'
                  : 'bg-[#131B2C] text-[#A0AEC0] border border-white/10 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Cpu}
          title="No Matching Lab Entries"
          description="Try selecting another category to explore Neha's Tech Lab experiments."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((item) => (
            <GlassCard
              key={item.id}
              onClick={() => onSelectLab(item.id)}
              ariaLabel={`Open lab note: ${item.title}`}
              className="p-5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-[#22D3EE]">{item.category}</span>
                  <StatusBadge status={item.status} />
                </div>
                <h3 className="text-lg font-heading font-bold text-[#F5F7FF] group-hover:text-[#4F8CFF] mb-2">
                  {item.title}
                </h3>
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

export function KnowledgeHubPage({
  data,
  selectedArticleId,
  onSelectArticle,
}: {
  data: PortfolioData;
  selectedArticleId: string | null;
  onSelectArticle: (id: string | null) => void;
}) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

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
        <button
          type="button"
          onClick={() => onSelectArticle(null)}
          className="inline-flex items-center gap-1.5 text-sm font-mono text-[#A0AEC0] hover:text-[#4F8CFF] cursor-pointer"
        >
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
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded bg-[#080B14] border border-white/10 text-xs font-mono text-[#93C5FD]"
                  >
                    #{t}
                  </span>
                ))}
              </div>
              <div className="pt-4 border-t border-white/10">
                <SimpleMarkdown content={article.content} />
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-4 space-y-5">
            {headings.length > 0 && (
              <GlassCard className="p-5 lg:sticky lg:top-24">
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
                <div className="text-xs font-mono text-[#C4B5FD] uppercase">Related Articles</div>
                {related.map((r) => (
                  <button
                    type="button"
                    key={r.id}
                    onClick={() => onSelectArticle(r.id)}
                    className="w-full text-left p-3 rounded-xl bg-[#080B14]/70 hover:bg-white/5 border border-white/10 cursor-pointer"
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
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        (a.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">Technical Writing</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">Knowledge Hub</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          Published engineering notes, Python &amp; FastAPI guides, React learning logs, SQL, DSA, and AI agent
          architecture concepts.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#A0AEC0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            aria-label="Search articles"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles, topics, or tags..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#131B2C] border border-white/10 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#4F8CFF]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              type="button"
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer whitespace-nowrap ${
                category === c
                  ? 'bg-[#4F8CFF]/20 text-[#93C5FD] border border-[#4F8CFF]/40'
                  : 'bg-[#131B2C] text-[#A0AEC0] border border-white/10 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No Published Articles Found"
          description="Try adjusting your search query or category filter."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((art) => (
            <GlassCard
              key={art.id}
              onClick={() => onSelectArticle(art.id)}
              ariaLabel={`Read article: ${art.title}`}
              className="p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-[#22D3EE]">{art.category}</span>
                  <span className="text-[#A0AEC0]">{art.readingTime}</span>
                </div>
                <h2 className="text-xl font-heading font-bold text-[#F5F7FF] group-hover:text-[#4F8CFF] mb-2">
                  {art.title}
                </h2>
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

export function JourneyPage({ data }: { data: PortfolioData }) {
  const { profile, timeline, skillMatrix, softSkills } = data;
  const sorted = [...timeline].sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <div className="space-y-12 pb-12">
      {/* Header */}
      <div className="space-y-3">
        <span className="text-xs font-mono text-[#C4B5FD] uppercase tracking-wider">
          First Year to Second Year – Semester 2
        </span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF]">
          My Academic &amp; Technical Journey
        </h1>
        <p className="text-[#A0AEC0] max-w-2xl leading-relaxed">
          {profile.degree} at <span className="text-[#F5F7FF] font-medium">{profile.college}</span>.
        </p>
      </div>

      {/* Section 7: Academic Achievements Highlight */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <GlassCard className="p-6 text-center space-y-1 animate-fade-up stagger-1">
          <div className="text-4xl sm:text-5xl font-heading font-bold bg-gradient-to-r from-[#8B5CF6] to-[#4F8CFF] bg-clip-text text-transparent tabular-nums">
            {profile.sem1Sgpa}
          </div>
          <div className="text-xs font-mono uppercase tracking-wider text-[#22D3EE]">Semester 1 SGPA</div>
        </GlassCard>

        <GlassCard className="p-6 text-center space-y-1 animate-fade-up stagger-2">
          <div className="text-4xl sm:text-5xl font-heading font-bold bg-gradient-to-r from-[#4F8CFF] to-[#22D3EE] bg-clip-text text-transparent tabular-nums">
            {profile.cgpa}
          </div>
          <div className="text-xs font-mono uppercase tracking-wider text-[#22D3EE]">Current CGPA</div>
        </GlassCard>

        <GlassCard className="p-6 flex flex-col justify-center gap-1.5 animate-fade-up stagger-3">
          <div className="text-xs font-mono uppercase tracking-wider text-[#C4B5FD]">Degree &amp; College</div>
          <div className="font-heading font-bold text-[#F5F7FF] text-base">{profile.degree}</div>
          <div className="text-xs text-[#A0AEC0]">{profile.college}</div>
        </GlassCard>
      </section>

      {/* Sections 1-4: Timeline */}
      <section className="space-y-5">
        <h2 className="text-2xl font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[#4F8CFF]" /> Academic Timeline
        </h2>
        <div className="relative pl-6 sm:pl-8 border-l-2 border-[#4F8CFF]/35 space-y-6">
          {sorted.map((item, idx) => (
            <div key={item.id} className={`relative animate-fade-up stagger-${Math.min(idx + 1, 5)}`}>
              <span
                aria-hidden="true"
                className="absolute -left-[32px] sm:-left-[40px] top-6 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#4F8CFF] to-[#22D3EE] ring-4 ring-[#080B14]"
              />
              <GlassCard className="p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono text-[#22D3EE]">{item.date}</span>
                  <StatusBadge status={item.category} />
                </div>
                <h3 className="text-xl font-heading font-bold text-[#F5F7FF]">{item.title}</h3>
                <p className="text-sm text-[#A0AEC0] leading-relaxed">{item.description}</p>
                {item.bullets && item.bullets.length > 0 && (
                  <ul className="space-y-2 pt-2 border-t border-white/10">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                        <ChevronRight className="w-4 h-4 text-[#4F8CFF] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </GlassCard>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Technical Skills Gained Table */}
      <section className="space-y-4">
        <h2 className="text-2xl font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
          <Code2 className="w-5 h-5 text-[#22D3EE]" /> 5. Technical Skills Gained
        </h2>
        <GlassCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0E1423] border-b border-white/10">
                  <th className="px-5 py-3.5 text-xs font-mono uppercase tracking-wider text-[#22D3EE]">Category</th>
                  <th className="px-5 py-3.5 text-xs font-mono uppercase tracking-wider text-[#22D3EE]">Skills</th>
                </tr>
              </thead>
              <tbody>
                {skillMatrix.map((row) => (
                  <tr key={row.category} className="border-b border-white/10 last:border-0 hover:bg-white/5 transition-colors">
                    <td className="px-5 py-3.5 font-heading font-semibold text-sm text-[#F5F7FF] whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-[#A0AEC0]">{row.skills}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </section>

      {/* Section 6: Soft Skills & Personal Growth */}
      <section className="space-y-4">
        <h2 className="text-2xl font-heading font-bold text-[#F5F7FF] flex items-center gap-2">
          <Heart className="w-5 h-5 text-[#8B5CF6]" /> 6. Soft Skills &amp; Personal Growth
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {softSkills.map((sk) => (
            <GlassCard key={sk.id} className="p-4 space-y-1.5">
              <div className="font-heading font-semibold text-sm text-[#F5F7FF]">{sk.label}</div>
              <p className="text-xs text-[#A0AEC0] leading-relaxed">{sk.detail}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* One Line Summary */}
      <section>
        <GlassCard className="p-6 sm:p-8 border-[#4F8CFF]/30 bg-gradient-to-br from-[#4F8CFF]/10 via-[#8B5CF6]/10 to-[#22D3EE]/10">
          <div className="flex items-start gap-4">
            <Quote className="w-7 h-7 text-[#22D3EE] shrink-0 mt-1" />
            <div className="space-y-1.5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#22D3EE]">My Journey in One Line</div>
              <p className="text-base sm:text-lg font-heading font-medium text-[#F5F7FF] leading-relaxed">
                {profile.journeyOneLiner}
              </p>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}

export function CurrentlyBuildingPage({ data }: { data: PortfolioData }) {
  const cb = data.currentlyBuilding;
  const trackIcons = {
    'Research Paper': FileText,
    'Machine Learning': Brain,
    'Deep Learning': Layers,
    'LLM & AI Agents': Sparkles,
  };
  const trackColors = {
    'Research Paper': '#8B5CF6',
    'Machine Learning': '#4F8CFF',
    'Deep Learning': '#22D3EE',
    'LLM & AI Agents': '#10B981',
  };

  return (
    <div className="space-y-10 pb-12">
      <div>
        <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">Active Focus &amp; Roadmap</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">
          What I&apos;m Building Now
        </h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">{cb.focusSummary}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { title: 'Current Projects', items: cb.currentProjects, color: '#4F8CFF', icon: Rocket },
          { title: 'Current Learning Topics', items: cb.learningTopics, color: '#8B5CF6', icon: BookOpen },
          { title: 'Technical Goals', items: cb.technicalGoals, color: '#22D3EE', icon: Compass },
          { title: 'Experiments in Progress', items: cb.activeExperiments, color: '#10B981', icon: Cpu },
        ].map((block, idx) => (
          <GlassCard key={block.title} className={`p-6 space-y-4 animate-fade-up stagger-${idx + 1}`}>
            <div className="flex items-center gap-2.5">
              <block.icon className="w-5 h-5" style={{ color: block.color }} />
              <h2 className="text-lg font-heading font-bold text-[#F5F7FF]">{block.title}</h2>
            </div>
            <ul className="space-y-2.5">
              {(block.items || []).map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#A0AEC0]">
                  <ChevronRight className="w-4 h-4 shrink-0 mt-0.5" style={{ color: block.color }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>

      {/* UPCOMING SECTION: Research Paper, ML, DL, LLM Learning with Projects */}
      <section className="space-y-5">
        <div>
          <span className="text-xs font-mono text-[#C4B5FD] uppercase tracking-wider">Upcoming Roadmap</span>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FF] mt-1">
            Research Papers, ML, Deep Learning &amp; LLM Projects
          </h2>
          <p className="text-sm text-[#A0AEC0] mt-1.5 max-w-2xl">
            Upcoming learning tracks focused on research-oriented reading, hands-on Machine Learning &amp; Deep
            Learning implementations, and LLM-powered AI systems with real projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(cb.upcomingTracks || []).map((item, idx) => {
            const Icon = trackIcons[item.track] || Sparkles;
            const color = trackColors[item.track] || '#4F8CFF';
            return (
              <GlassCard key={item.id} className={`p-6 space-y-4 animate-fade-up stagger-${Math.min(idx + 1, 5)}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0"
                      style={{
                        backgroundColor: `${color}18`,
                        borderColor: `${color}45`,
                        color,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color }}>
                        {item.track}
                      </div>
                      <h3 className="text-lg font-heading font-bold text-[#F5F7FF]">{item.title}</h3>
                    </div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                <p className="text-sm text-[#A0AEC0] leading-relaxed">{item.description}</p>

                <div className="pt-3 border-t border-white/10 space-y-2">
                  <div className="text-[11px] font-mono text-[#22D3EE] uppercase">Planned Focus &amp; Outputs</div>
                  <ul className="space-y-1.5">
                    {item.plannedOutputs.map((out, oIdx) => (
                      <li key={oIdx} className="flex items-start gap-2 text-xs text-[#CBD5E1]">
                        <ChevronRight className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color }} />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function ContactPage({
  data,
  onToast,
}: {
  data: PortfolioData;
  onToast: ToastFn;
}) {
  const { profile } = data;
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', website: '' });
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    subject: string;
    message: string;
  } | null>(null);

  const githubHref = sanitizeExternalUrl(profile.githubUrl);
  const linkedinHref = sanitizeExternalUrl(profile.linkedinUrl);
  const whatsappHref = sanitizeExternalUrl(profile.whatsappUrl);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const validation = validateContactForm(form);
    if (validation.isSpam) return;
    if (!validation.ok) {
      setErrorMsg(validation.error || 'Please review your inputs.');
      onToast(validation.error || 'Please review your inputs.', 'error');
      return;
    }

    setSubmittedData({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });
    setForm({ name: '', email: '', subject: '', message: '', website: '' });
    onToast('Message ready! Choose Email or WhatsApp below to send directly to Neha.', 'success');
  };

  const mailtoUrl = submittedData
    ? `mailto:${profile.email}?subject=${encodeURIComponent(submittedData.subject)}&body=${encodeURIComponent(
        `Hi Neha,\n\n${submittedData.message}\n\nBest regards,\n${submittedData.name} (${submittedData.email})`,
      )}`
    : `mailto:${profile.email}`;

  const prefilledWhatsappUrl = submittedData
    ? `${whatsappHref}?text=${encodeURIComponent(
        `Hi Neha, I'm ${submittedData.name} (${submittedData.email}). Subject: ${submittedData.subject}\n\n${submittedData.message}`,
      )}`
    : whatsappHref;

  return (
    <div className="space-y-8 pb-12">
      <div>
        <span className="text-xs font-mono text-[#4F8CFF] uppercase tracking-wider">Connect With Neha</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-[#F5F7FF] mt-1">Contact</h1>
        <p className="text-[#A0AEC0] mt-2 max-w-2xl">
          Reach out for internships, AI/ML &amp; full-stack collaborations, research discussions, or engineering projects.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <GlassCard className="p-6 sm:p-8 space-y-5">
            {submittedData && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/35 space-y-3 animate-pop-in">
                <div className="text-sm font-heading font-semibold text-emerald-300">
                  Your message is ready to send to {profile.fullName}!
                </div>
                <p className="text-xs text-[#A0AEC0]">
                  Choose your preferred channel below to send it directly with your details pre-filled:
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4F8CFF] text-white text-xs font-medium hover:opacity-90"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Send via Email
                  </a>
                  <a
                    href={prefilledWhatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-medium hover:opacity-90"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Send via WhatsApp
                  </a>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-red-500/10 border border-red-500/35 text-xs font-mono text-red-200"
                >
                  {errorMsg}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono text-[#CBD5E1] mb-1.5">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#4F8CFF]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono text-[#CBD5E1] mb-1.5">
                    Email *
                  </label>
                  <input
                    id="contact-email"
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
                <label htmlFor="contact-subject" className="block text-xs font-mono text-[#CBD5E1] mb-1.5">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship opportunity / Collaboration / Question"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#4F8CFF]"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono text-[#CBD5E1] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here (at least 10 characters)..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#080B14] border border-white/10 text-sm text-[#F5F7FF] focus:outline-none focus:border-[#4F8CFF]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white font-medium text-sm cursor-pointer hover:opacity-95 transition-opacity"
              >
                <Send className="w-4 h-4" />
                Prepare Message
              </button>
            </form>
          </GlassCard>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <GlassCard className="p-6 space-y-4">
            <h2 className="font-heading font-semibold text-[#F5F7FF]">Direct Channels</h2>
            <div className="space-y-3.5 text-sm">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#080B14]/70 border border-white/10 hover:border-[#4F8CFF]/45 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#4F8CFF] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-[#A0AEC0]">Email</div>
                  <div className="text-[#F5F7FF] truncate">{profile.email}</div>
                </div>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#080B14]/70 border border-white/10 hover:border-emerald-400/45 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-[#A0AEC0]">WhatsApp</div>
                  <div className="text-[#F5F7FF]">{profile.whatsapp}</div>
                </div>
              </a>

              <a
                href={linkedinHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#080B14]/70 border border-white/10 hover:border-[#22D3EE]/45 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#22D3EE] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-[#A0AEC0]">LinkedIn</div>
                  <div className="text-[#4F8CFF] truncate">linkedin.com/in/neha-borkar-a6a6ba390</div>
                </div>
              </a>

              <a
                href={githubHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#080B14]/70 border border-white/10 hover:border-[#8B5CF6]/45 transition-colors"
              >
                <Github className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-[#A0AEC0]">GitHub</div>
                  <div className="text-[#4F8CFF] truncate">github.com/nehuub08-code</div>
                </div>
              </a>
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
