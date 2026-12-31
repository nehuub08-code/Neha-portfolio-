import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import type { ToastItem } from '../types';

const STATUS_STYLE_MAP: Record<string, string> = {
  'In Progress': 'bg-[#4F8CFF]/15 text-[#93C5FD] border-[#4F8CFF]/40',
  Planned: 'bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/40',
  Upcoming: 'bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/40',
  Exploring: 'bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/40',
  Completed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  Implemented: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  'Partially Implemented': 'bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/40',
  Experimental: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  Unverified: 'bg-slate-500/20 text-slate-300 border-slate-500/40',
  Archived: 'bg-slate-600/20 text-slate-300 border-slate-600/40',
  Published: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  Draft: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  Learning: 'bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/35',
  Practiced: 'bg-[#4F8CFF]/15 text-[#93C5FD] border-[#4F8CFF]/35',
  'Independently implemented': 'bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/35',
  'Advanced practical experience': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  Foundation: 'bg-[#4F8CFF]/15 text-[#93C5FD] border-[#4F8CFF]/40',
  Skills: 'bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/40',
  'Core CS & AI': 'bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/40',
  'Full Stack & Agents': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  'Research Paper': 'bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/40',
  'Machine Learning': 'bg-[#4F8CFF]/15 text-[#93C5FD] border-[#4F8CFF]/40',
  'Deep Learning': 'bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/40',
  'LLM & AI Agents': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
};

export function StatusBadge({ status }: { status: string }) {
  const style = STATUS_STYLE_MAP[status] || 'bg-white/10 text-[#CBD5E1] border-white/15';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono border whitespace-nowrap ${style}`}>
      {status}
    </span>
  );
}

export function GlassCard({
  children,
  className = '',
  onClick,
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}) {
  if (onClick) {
    return (
      <div
        role="button"
        tabIndex={0}
        aria-label={ariaLabel}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
        className={`rounded-2xl bg-[#131B2C]/80 backdrop-blur-md border border-white/10 hover:border-[#4F8CFF]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F8CFF] card-interactive cursor-pointer text-left ${className}`}
      >
        {children}
      </div>
    );
  }
  return (
    <div
      className={`rounded-2xl bg-[#131B2C]/80 backdrop-blur-md border border-white/10 card-interactive ${className}`}
    >
      {children}
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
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
          type="button"
          onClick={onAction}
          className="mt-4 px-4 py-2 rounded-xl bg-[#4F8CFF]/15 hover:bg-[#4F8CFF]/25 text-[#93C5FD] border border-[#4F8CFF]/35 text-sm font-medium transition-colors cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}) {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-auto sm:right-4 z-[110] flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className={`pointer-events-auto animate-pop-in flex items-start gap-3 p-3.5 rounded-xl border backdrop-blur-md shadow-xl text-sm ${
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
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => onDismiss(t.id)}
            className="text-[#A0AEC0] hover:text-[#F5F7FF] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

export function SimpleMarkdown({ content = '', compact = false }: { content?: string; compact?: boolean }) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];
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
          <div
            key={`code-${idx}`}
            className={
              compact
                ? 'my-2 rounded-lg overflow-hidden border border-[#4F8CFF]/25 bg-[#080B14]'
                : 'my-4 rounded-xl overflow-hidden border border-[#4F8CFF]/25 bg-[#080B14]'
            }
          >
            <div className="px-3 py-1 bg-[#0E1423] border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-[#A0AEC0]">
              <span>{codeLang || 'code'}</span>
              <span className="text-[#22D3EE]">snippet</span>
            </div>
            <pre
              className={
                compact
                  ? 'p-2.5 overflow-x-auto text-xs font-mono text-[#F5F7FF] leading-relaxed'
                  : 'p-4 overflow-x-auto text-sm font-mono text-[#F5F7FF] leading-relaxed'
              }
            >
              <code>{codeLines.join('\n')}</code>
            </pre>
          </div>,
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
      const cls = compact
        ? 'text-xs font-semibold text-[#22D3EE] mt-2.5 mb-1 font-heading uppercase tracking-wide'
        : level === 1
          ? 'text-2xl font-bold text-[#F5F7FF] mt-6 mb-3 font-heading'
          : level === 2
            ? 'text-xl font-semibold text-[#F5F7FF] mt-5 mb-2 font-heading border-b border-white/10 pb-1'
            : 'text-lg font-semibold text-[#22D3EE] mt-4 mb-2 font-heading';
      elements.push(
        <div key={idx} id={compact ? undefined : `heading-${idx}`} className={cls}>
          {text}
        </div>,
      );
      return;
    }

    if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      elements.push(
        <li
          key={idx}
          className={
            compact
              ? 'ml-4 list-disc text-[#E2E8F0] leading-relaxed my-0.5 text-[13px]'
              : 'ml-5 list-disc text-[#A0AEC0] leading-relaxed my-1'
          }
        >
          {renderInlineFormatting(line.trim().slice(2))}
        </li>,
      );
      return;
    }

    if (line.trim() === '') {
      elements.push(<div key={idx} className={compact ? 'h-1' : 'h-2'} />);
      return;
    }

    elements.push(
      <p
        key={idx}
        className={
          compact
            ? 'text-[#E2E8F0] leading-relaxed my-1 text-[13px]'
            : 'text-[#A0AEC0] leading-relaxed my-1.5'
        }
      >
        {renderInlineFormatting(line)}
      </p>,
    );
  });

  if (inCodeBlock && codeLines.length > 0) {
    elements.push(
      <pre key="code-unclosed" className="p-4 rounded-xl bg-[#080B14] border border-white/10 overflow-x-auto text-sm font-mono text-[#F5F7FF]">
        <code>{codeLines.join('\n')}</code>
      </pre>,
    );
  }

  return <div className="space-y-1">{elements}</div>;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return parts.map((part, pIdx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={pIdx} className="font-semibold text-[#F5F7FF]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={pIdx}
          className="px-1.5 py-0.5 rounded bg-[#0E1423] border border-white/10 font-mono text-xs text-[#22D3EE]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
      return (
        <em key={pIdx} className="italic text-[#CBD5E1]">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={pIdx}>{part}</span>;
  });
}

export function OrbitalUniverseVisual({ onSelectNode }: { onSelectNode: (route: string) => void }) {
  const [activeOrbit, setActiveOrbit] = useState('core');
  const nodes = [
    { id: 'projects', label: 'Projects', x: 250, y: 52, color: '#4F8CFF', route: 'projects' },
    { id: 'agents', label: 'AI Agents', x: 430, y: 175, color: '#8B5CF6', route: 'project-detail:agentos' },
    { id: 'certs', label: 'Certificates', x: 375, y: 365, color: '#22D3EE', route: 'certificates' },
    { id: 'journey', label: '9.27 CGPA', x: 125, y: 365, color: '#4F8CFF', route: 'journey' },
    { id: 'building', label: 'ML / DL / LLM', x: 70, y: 175, color: '#8B5CF6', route: 'building' },
  ];

  const handleKey = (e: React.KeyboardEvent, route: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectNode(route);
    }
  };

  return (
    <div className="relative w-full max-w-[460px] mx-auto select-none animate-float-slow">
      <svg
        viewBox="0 0 500 440"
        className="w-full h-auto drop-shadow-[0_0_32px_rgba(79,140,255,0.22)]"
        aria-label="Interactive orbital navigation diagram"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4F8CFF" stopOpacity="0.4" />
            <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#4F8CFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F8CFF" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        <circle cx="250" cy="220" r="185" fill="url(#coreGlow)" className="animate-pulse-ring" style={{ transformOrigin: '250px 220px' }} />

        <circle
          cx="250"
          cy="220"
          r="170"
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          className="animate-spin-slow"
          style={{ transformOrigin: '250px 220px' }}
        />
        <circle cx="250" cy="220" r="118" fill="none" stroke="#4F8CFF" strokeOpacity="0.28" strokeWidth="1" />
        <circle
          cx="250"
          cy="220"
          r="68"
          fill="none"
          stroke="#22D3EE"
          strokeOpacity="0.38"
          strokeWidth="1"
          strokeDasharray="3 5"
        />

        {nodes.map((n) => (
          <line
            key={`line-${n.id}`}
            x1="250"
            y1="220"
            x2={n.x}
            y2={n.y}
            stroke={activeOrbit === n.id ? n.color : '#4F8CFF'}
            strokeOpacity={activeOrbit === n.id ? '0.9' : '0.26'}
            strokeWidth={activeOrbit === n.id ? '2.2' : '1'}
            style={{ transition: 'stroke-opacity 0.25s ease, stroke-width 0.25s ease' }}
          />
        ))}

        <g
          role="button"
          tabIndex={0}
          aria-label="Open About Me"
          className="cursor-pointer focus:outline-none"
          onMouseEnter={() => setActiveOrbit('core')}
          onClick={() => onSelectNode('about')}
          onKeyDown={(e) => handleKey(e, 'about')}
        >
          <circle cx="250" cy="220" r="46" style={{ fill: 'var(--bg-surface)' }} stroke="#4F8CFF" strokeWidth="2.2" />
          <circle cx="250" cy="220" r="37" style={{ fill: 'var(--bg-card-solid)' }} stroke="#22D3EE" strokeOpacity="0.45" strokeWidth="1" />
          <text
            x="250"
            y="216"
            textAnchor="middle"
            style={{ fill: 'var(--text-primary)' }}
            fontSize="10.5"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
          >
            NEHA
          </text>
          <text x="250" y="232" textAnchor="middle" fill="#22D3EE" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            B.TECH CE
          </text>
        </g>

        {nodes.map((n) => (
          <g
            key={n.id}
            role="button"
            tabIndex={0}
            aria-label={`Open ${n.label}`}
            className="cursor-pointer focus:outline-none"
            onMouseEnter={() => setActiveOrbit(n.id)}
            onClick={() => onSelectNode(n.route)}
            onKeyDown={(e) => handleKey(e, n.route)}
          >
            <circle
              cx={n.x}
              cy={n.y}
              r={activeOrbit === n.id ? '28' : '23'}
              style={{ fill: 'var(--bg-surface)', transition: 'r 0.22s ease, stroke-width 0.22s ease' }}
              stroke={n.color}
              strokeWidth={activeOrbit === n.id ? '2.5' : '1.5'}
            />
            <circle cx={n.x} cy={n.y} r="5.5" fill={n.color} />
            <rect
              x={n.x - 50}
              y={n.y + 30}
              width="100"
              height="21"
              rx="6"
              style={{ fill: 'var(--bg-card-solid)' }}
              fillOpacity="0.95"
              stroke={n.color}
              strokeOpacity="0.5"
              strokeWidth="1"
            />
            <text
              x={n.x}
              y={n.y + 44}
              textAnchor="middle"
              style={{ fill: 'var(--text-primary)' }}
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="text-center text-xs font-mono text-[#A0AEC0] mt-2">
        Click any orbital node to explore Neha&apos;s universe
      </div>
    </div>
  );
}
