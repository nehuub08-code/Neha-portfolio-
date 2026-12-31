import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Award, Calendar, ExternalLink, RefreshCw, Search, Send, Sparkles, X } from 'lucide-react';
import type { CertificationItem, PortfolioData } from '../types';
import {
  buildPublicAiContext,
  buildSearchIndex,
  deriveAssistantSources,
  filterSearchItems,
} from '../utils/portfolioLogic';
import { SimpleMarkdown } from './ui';

export function CommandSearchModal({
  open,
  onClose,
  data,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  data: PortfolioData;
  onNavigate: (route: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const items = useMemo(() => buildSearchIndex(data), [data]);
  const filtered = useMemo(() => filterSearchItems(items, query, category), [items, query, category]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, category]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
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

  const categories = ['All', 'Projects', 'Certificates', 'Knowledge', 'Tech Lab', 'Skills', 'Timeline'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global portfolio search"
      className="fixed inset-0 z-[95] flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#0E1423] border border-[#4F8CFF]/40 shadow-[0_20px_60px_rgba(0,0,0,0.45)] overflow-hidden animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-5 h-5 text-[#4F8CFF] shrink-0" />
          <input
            ref={inputRef}
            aria-label="Search published content"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search projects, certificates, knowledge, skills, journey..."
            className="flex-1 bg-transparent text-[#F5F7FF] placeholder-[#A0AEC0]/70 text-sm focus:outline-none"
          />
          <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[11px] font-mono text-[#A0AEC0]">
            ESC
          </span>
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="text-[#A0AEC0] hover:text-[#F5F7FF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/10 overflow-x-auto">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#4F8CFF]/20 text-[#93C5FD] border border-[#4F8CFF]/40'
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
              No items matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.slice(0, 20).map((item, idx) => (
              <button
                type="button"
                key={item.id}
                onClick={() => {
                  onNavigate(item.route);
                  onClose();
                }}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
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
          <span>↑↓ Navigate · ↵ Open</span>
          <span>{filtered.length} results</span>
        </div>
      </div>
    </div>
  );
}

export function CertificateLightbox({
  certificate,
  onClose,
}: {
  certificate: CertificationItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] rounded-2xl bg-[#0E1423] border border-[#4F8CFF]/40 shadow-2xl overflow-hidden flex flex-col animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 bg-[#131B2C] border-b border-white/10 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE]">
              <Award className="w-4 h-4 shrink-0" />
              <span>{certificate.issuer}</span>
            </div>
            <h3 className="text-base sm:text-lg font-heading font-bold text-[#F5F7FF] mt-0.5">
              {certificate.title}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close certificate preview"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#A0AEC0] hover:text-[#F5F7FF] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 space-y-4">
          <div className="rounded-xl overflow-hidden border border-white/10 bg-white flex items-center justify-center">
            <img
              src={certificate.imageUrl}
              alt={certificate.title}
              className="w-full h-auto max-h-[60vh] object-contain"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#A0AEC0]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#4F8CFF]" />
              {certificate.date}
            </span>
            {certificate.credentialId && (
              <span className="px-2.5 py-1 rounded bg-[#080B14] border border-white/10 text-[#CBD5E1] break-all">
                ID: {certificate.credentialId}
              </span>
            )}
          </div>

          <p className="text-sm text-[#A0AEC0] leading-relaxed">{certificate.summary}</p>

          <div className="flex flex-wrap gap-2">
            {certificate.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 rounded-lg bg-[#4F8CFF]/10 border border-[#4F8CFF]/30 text-xs font-mono text-[#93C5FD]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  sources?: Array<{ label: string; route: string }>;
}

export function PersonalAIAssistant({
  open,
  onClose,
  data,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  data: PortfolioData;
  onNavigate: (route: string) => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: "Hello! I am Neha Borkar's portfolio AI assistant. Ask me about her academic record (9.27 CGPA), certificates, technical skills, AgentOS, SkillMatch, or upcoming ML/DL/LLM & research goals.",
      sources: [
        { label: 'Academic Journey', route: 'journey' },
        { label: 'Certificates', route: 'certificates' },
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [requestCount, setRequestCount] = useState(0);
  const MAX_SESSION_REQUESTS = 12;
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const quickPrompts = [
    "Tell me about Neha's CGPA & college",
    'What certificates has Neha earned?',
    'Explain AgentOS architecture & status',
    'What are her upcoming ML/DL/LLM plans?',
  ];

  const handleSend = async (textOverride?: string) => {
    const query = (textOverride ?? input).trim();
    if (!query || loading) return;

    if (requestCount >= MAX_SESSION_REQUESTS) {
      setMessages((prev) => [
        ...prev,
        { role: 'user', text: query },
        {
          role: 'assistant',
          text: 'Session limit reached (12 questions per session). Feel free to explore all sections directly or reach Neha via the Contact page.',
          sources: [{ label: 'Contact', route: 'contact' }],
        },
      ]);
      setInput('');
      return;
    }

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setLoading(true);
    setRequestCount((c) => c + 1);

    const publicContext = buildPublicAiContext(data);
    const sources = deriveAssistantSources(query);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, publicContext }),
      });

      const payload = (await response.json().catch(() => ({}))) as { text?: string; error?: string };

      if (!response.ok || !payload.text) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text:
              payload.error ||
              'Unable to reach the AI assistant right now. You can browse all sections directly using the links below.',
            sources,
          },
        ]);
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', text: payload.text!, sources }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Network error while contacting the AI assistant. Please browse the portfolio sections below or try again.',
          sources,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Neha's AI Assistant"
      className="fixed bottom-4 right-4 z-[85] w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] max-h-[82vh] rounded-2xl bg-[#0E1423] border border-[#8B5CF6]/45 shadow-[0_20px_60px_rgba(0,0,0,0.45)] flex flex-col overflow-hidden animate-pop-in"
    >
      <div className="px-4 py-3 bg-[#131B2C] border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] flex items-center justify-center text-white">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-heading font-semibold text-[#F5F7FF]">Neha&apos;s AI Assistant</div>
            <div className="text-[11px] font-mono text-[#22D3EE]">Grounded in portfolio data</div>
          </div>
        </div>
        <button
          type="button"
          aria-label="Close AI Assistant"
          onClick={onClose}
          className="text-[#A0AEC0] hover:text-[#F5F7FF] p-1 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div
              className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'bg-[#4F8CFF] text-white rounded-br-sm whitespace-pre-wrap'
                  : 'bg-[#131B2C] border border-white/10 text-[#F5F7FF] rounded-bl-sm'
              }`}
            >
              {m.role === 'assistant' ? <SimpleMarkdown content={m.text} compact /> : m.text}
            </div>
            {m.sources && m.sources.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {m.sources.map((src, sIdx) => (
                  <button
                    type="button"
                    key={sIdx}
                    onClick={() => {
                      onNavigate(src.route);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#4F8CFF]/10 hover:bg-[#4F8CFF]/20 border border-[#4F8CFF]/30 text-[11px] font-mono text-[#93C5FD] cursor-pointer"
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
            Querying Neha&apos;s portfolio...
          </div>
        )}
        <div ref={endRef} />
      </div>

      {messages.length <= 2 && (
        <div className="px-3 pb-2 flex flex-wrap gap-1.5">
          {quickPrompts.map((qp) => (
            <button
              type="button"
              key={qp}
              onClick={() => handleSend(qp)}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[#CBD5E1] hover:text-[#F5F7FF] transition-colors text-left cursor-pointer"
            >
              {qp}
            </button>
          ))}
        </div>
      )}

      <div className="p-3 bg-[#080B14] border-t border-white/10 flex items-center gap-2">
        <input
          aria-label="Ask a question about Neha Borkar"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask about Neha's projects, skills, certificates..."
          className="flex-1 bg-[#131B2C] border border-white/10 rounded-xl px-3 py-2 text-sm text-[#F5F7FF] placeholder-[#A0AEC0]/60 focus:outline-none focus:border-[#4F8CFF] min-w-0"
        />
        <button
          type="button"
          aria-label="Send message"
          onClick={() => handleSend()}
          disabled={loading || !input.trim()}
          className="p-2.5 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white disabled:opacity-40 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
