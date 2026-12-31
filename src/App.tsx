import { useCallback, useEffect, useState } from 'react';
import { ArrowUp, Compass, Cpu, Menu, Moon, Search, Sparkles, Sun, X } from 'lucide-react';
import type { CertificationItem, PortfolioData, ThemeMode, ToastItem } from './types';
import { loadPortfolioData, loadThemeMode, saveThemeMode } from './utils/storage';
import { EmptyState, ToastContainer } from './components/ui';
import { CertificateLightbox, CommandSearchModal, PersonalAIAssistant } from './components/Overlays';
import {
  AboutPage,
  CertificatesPage,
  ContactPage,
  CurrentlyBuildingPage,
  HomePage,
  JourneyPage,
  KnowledgeHubPage,
  ProfessionalPage,
  ProjectDetailPage,
  ProjectsPage,
  TechLabPage,
} from './components/PublicPages';

export default function App() {
  const [route, setRoute] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [theme, setTheme] = useState<ThemeMode>(() => loadThemeMode());

  const [portfolioData] = useState<PortfolioData>(() => loadPortfolioData());
  const { profile, settings, projects } = portfolioData;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
    saveThemeMode(theme);
  }, [theme]);

  const addToast = useCallback((message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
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

  useEffect(() => {
    document.title = settings.siteTitle || 'Neha Borkar · Personal Digital Universe';
  }, [settings.siteTitle]);

  const handleNavigate = (nextRoute: string) => {
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'professional', label: 'Profile' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'projects', label: 'Projects' },
    { id: 'journey', label: 'Journey' },
    { id: 'building', label: 'Building' },
    { id: 'knowledge', label: 'Knowledge' },
    { id: 'contact', label: 'Contact' },
  ];

  const renderPage = () => {
    if (route.startsWith('project-detail:')) {
      const id = route.split(':')[1];
      const proj = projects.find((p) => p.id === id);
      return <ProjectDetailPage project={proj} onBack={() => handleNavigate('projects')} />;
    }
    if (route.startsWith('lab-detail:')) {
      const id = route.split(':')[1];
      return (
        <TechLabPage
          data={portfolioData}
          selectedLabId={id}
          onSelectLab={(nid) => handleNavigate(nid ? `lab-detail:${nid}` : 'techlab')}
        />
      );
    }
    if (route.startsWith('article:')) {
      const id = route.split(':')[1];
      return (
        <KnowledgeHubPage
          data={portfolioData}
          selectedArticleId={id}
          onSelectArticle={(nid) => handleNavigate(nid ? `article:${nid}` : 'knowledge')}
        />
      );
    }

    switch (route) {
      case 'home':
        return (
          <HomePage
            data={portfolioData}
            onNavigate={handleNavigate}
            onOpenAI={() => setAiOpen(true)}
            onSelectCertificate={setSelectedCert}
          />
        );
      case 'about':
        return <AboutPage data={portfolioData} onNavigate={handleNavigate} />;
      case 'professional':
        return (
          <ProfessionalPage
            data={portfolioData}
            onToast={addToast}
            onSelectCertificate={setSelectedCert}
            onNavigate={handleNavigate}
          />
        );
      case 'certificates':
        return (
          <CertificatesPage
            data={portfolioData}
            onSelectCertificate={setSelectedCert}
          />
        );
      case 'projects':
        return <ProjectsPage data={portfolioData} onNavigate={handleNavigate} />;
      case 'techlab':
        return (
          <TechLabPage
            data={portfolioData}
            selectedLabId={null}
            onSelectLab={(nid) => handleNavigate(nid ? `lab-detail:${nid}` : 'techlab')}
          />
        );
      case 'knowledge':
        return (
          <KnowledgeHubPage
            data={portfolioData}
            selectedArticleId={null}
            onSelectArticle={(nid) => handleNavigate(nid ? `article:${nid}` : 'knowledge')}
          />
        );
      case 'journey':
        return <JourneyPage data={portfolioData} />;
      case 'building':
        return <CurrentlyBuildingPage data={portfolioData} />;
      case 'contact':
        return <ContactPage data={portfolioData} onToast={addToast} />;
      default:
        return (
          <EmptyState
            icon={Compass}
            title="404 — Sector Not Found"
            description="The page you requested does not exist in Neha Borkar's Digital Universe."
            actionLabel="Return to Home"
            onAction={() => handleNavigate('home')}
          />
        );
    }
  };

  return (
    <div
      className="min-h-screen font-sans selection:bg-[#4F8CFF]/30 selection:text-[#F5F7FF] relative overflow-x-hidden transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      <div className="fixed inset-0 cosmic-grid pointer-events-none" aria-hidden="true" />
      <div
        className="fixed -top-40 -left-40 w-96 h-96 rounded-full bg-[#4F8CFF]/12 blur-[120px] pointer-events-none animate-pulse-ring"
        aria-hidden="true"
      />
      <div
        className="fixed top-1/3 -right-40 w-96 h-96 rounded-full bg-[#8B5CF6]/12 blur-[120px] pointer-events-none animate-pulse-ring"
        aria-hidden="true"
      />

      <header
        className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 transition-colors duration-300"
        style={{ backgroundColor: 'var(--bg-header)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] flex items-center justify-center shadow-[0_0_15px_rgba(79,140,255,0.4)]">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <span className="font-heading font-bold text-sm sm:text-base tracking-tight text-[#F5F7FF] whitespace-nowrap">
              NEHA <span className="text-[#4F8CFF]">BORKAR</span>
            </span>
          </button>

          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const active =
                route === item.id ||
                (item.id === 'projects' && route.startsWith('project-detail:')) ||
                (item.id === 'knowledge' && route.startsWith('article:')) ||
                (item.id === 'home' && route === 'techlab');
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#4F8CFF]/15 text-[#93C5FD] border border-[#4F8CFF]/35'
                      : 'text-[#A0AEC0] hover:text-[#F5F7FF] hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Global Search"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#131B2C] border border-white/10 hover:border-[#4F8CFF]/40 text-xs text-[#CBD5E1] hover:text-[#F5F7FF] cursor-pointer transition-colors"
              title="Global Search (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-[#4F8CFF]" />
              <span className="hidden sm:inline">Search</span>
              <span className="hidden md:inline px-1.5 py-0.5 rounded bg-[#080B14] font-mono text-[10px] border border-white/10">
                ⌘K
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              className="p-2 rounded-xl bg-[#131B2C] border border-white/10 hover:border-[#4F8CFF]/40 text-[#22D3EE] cursor-pointer transition-transform hover:scale-105"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#4F8CFF]" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="xl:hidden p-2 rounded-xl bg-[#131B2C] border border-white/10 text-[#F5F7FF] cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="xl:hidden border-t border-white/10 bg-[#0E1423] px-4 py-3 grid grid-cols-2 sm:grid-cols-3 gap-2 animate-fade-up"
          >
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`px-3 py-2.5 rounded-xl text-left text-sm font-medium cursor-pointer transition-colors ${
                  route === item.id ? 'bg-[#4F8CFF]/20 text-[#93C5FD]' : 'text-[#A0AEC0] bg-white/5 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-8 min-h-[calc(100vh-140px)]">
        <div key={route} className="animate-fade-up">
          {renderPage()}
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#0E1423]/60 mt-12 pb-14 sm:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#A0AEC0]">
          <div>
            {profile.fullName} · B.Tech Computer Engineering · {profile.cgpa} CGPA
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button type="button" onClick={() => handleNavigate('certificates')} className="hover:text-[#4F8CFF] cursor-pointer">
              Certificates
            </button>
            <button type="button" onClick={() => handleNavigate('projects')} className="hover:text-[#4F8CFF] cursor-pointer">
              Projects
            </button>
            <button type="button" onClick={() => handleNavigate('journey')} className="hover:text-[#4F8CFF] cursor-pointer">
              Journey
            </button>
            <button type="button" onClick={() => handleNavigate('building')} className="hover:text-[#4F8CFF] cursor-pointer">
              Upcoming
            </button>
            <button type="button" onClick={() => handleNavigate('contact')} className="hover:text-[#4F8CFF] cursor-pointer">
              Contact
            </button>
          </div>
        </div>
      </footer>

      {settings.aiAssistantEnabled && !aiOpen && (
        <button
          type="button"
          onClick={() => setAiOpen(true)}
          aria-label="Ask Universe AI"
          className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white text-xs font-mono shadow-[0_0_22px_rgba(139,92,246,0.45)] hover:scale-105 transition-transform cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">Ask AI</span>
        </button>
      )}

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-5 left-5 z-40 p-3 rounded-full bg-[#131B2C] border border-white/15 text-[#F5F7FF] hover:border-[#4F8CFF] shadow-lg cursor-pointer transition-transform hover:scale-105"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <CommandSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        data={portfolioData}
        onNavigate={handleNavigate}
      />
      <CertificateLightbox certificate={selectedCert} onClose={() => setSelectedCert(null)} />
      <PersonalAIAssistant
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        data={portfolioData}
        onNavigate={handleNavigate}
      />
      <ToastContainer toasts={toasts} onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))} />
    </div>
  );
}
