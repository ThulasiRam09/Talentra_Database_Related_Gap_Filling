import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Database,
  GitCompare,
  Layers,
  LayoutDashboard,
  Menu,
  Presentation,
  ShieldCheck,
  X,
} from 'lucide-react';
import { DASHBOARD_META, PG_GLOSSARY } from './data/remediationData';
import { OverviewPage } from './components/OverviewPage';
import { GapsPage } from './components/GapsPage';
import { PhasesPage } from './components/PhasesPage';
import { PostgresExplainPage } from './components/PostgresExplainPage';
import { BeforeAfterPage } from './components/BeforeAfterPage';
import { SafetyScorecardPage } from './components/SafetyScorecardPage';
import { PresentationMode } from './components/PresentationMode';

type TabId = 'overview' | 'gaps' | 'phases' | 'pgadmin' | 'before-after' | 'safety';

const NAV_ITEMS: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'gaps', label: '6 DB Gaps', icon: Layers },
  { id: 'phases', label: '5 Phases', icon: Database },
  { id: 'pgadmin', label: 'PostgreSQL & pgAdmin', icon: Database },
  { id: 'before-after', label: 'Before vs After', icon: GitCompare },
  { id: 'safety', label: 'Safety & Scorecard', icon: ShieldCheck },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [selectedPhase, setSelectedPhase] = useState<'A' | 'B' | 'C' | 'D' | 'E'>('A');
  const [selectedGap, setSelectedGap] = useState<string | null>('GAP-02');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [presenting, setPresenting] = useState(false);

  const navigate = (tab: string) => {
    setActiveTab(tab as TabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD] text-[#0F172A]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            onClick={() => navigate('overview')}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-[#1E3A5F] text-white flex items-center justify-center font-bold text-sm">
              T
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="text-sm font-bold text-[#0F172A]">Talentra DB Remediation</div>
              <div className="text-[10px] font-mono text-[#64748B]">Phases A–E · 6 DB Gaps</div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Dashboard sections">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#1E3A5F] text-white'
                      : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setGlossaryOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-medium text-[#334155] hover:bg-[#F8FAFC]"
              title="Plain-English PostgreSQL Glossary"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#1E3A5F]" />
              <span className="hidden sm:inline">Glossary</span>
            </button>

            <button
              onClick={() => setPresenting(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold transition-colors shadow-xs"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Presentation Mode</span>
              <span className="sm:hidden">Present</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="xl:hidden p-2 rounded-lg border border-[#E2E8F0] text-[#334155] hover:bg-[#F8FAFC]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Tablet / Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav className="xl:hidden border-t border-[#E2E8F0] bg-white px-4 py-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`inline-flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium ${
                    active ? 'bg-[#1E3A5F] text-white' : 'bg-[#F8FAFC] text-[#334155]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-9">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            {activeTab === 'overview' && (
              <OverviewPage
                onNavigate={navigate}
                onSelectPhase={(p) => setSelectedPhase(p)}
                onSelectGap={(g) => setSelectedGap(g)}
              />
            )}
            {activeTab === 'gaps' && <GapsPage key={selectedGap ?? 'default'} initialExpandedGap={selectedGap} />}
            {activeTab === 'phases' && <PhasesPage key={selectedPhase} initialPhase={selectedPhase} />}
            {activeTab === 'pgadmin' && <PostgresExplainPage />}
            {activeTab === 'before-after' && <BeforeAfterPage />}
            {activeTab === 'safety' && <SafetyScorecardPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#64748B]">
          <span>
            {DASHBOARD_META.project} · {DASHBOARD_META.initiative} · {DASHBOARD_META.dbEngine} ({DASHBOARD_META.dbSize})
          </span>
          <span>
            Static read-only report · Zero live DB connection · Zero credentials or personal records
          </span>
        </div>
      </footer>

      {/* Glossary Modal */}
      {glossaryOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setGlossaryOpen(false)}
        >
          <div
            className="bg-white border border-[#E2E8F0] rounded-2xl max-w-3xl w-full p-6 space-y-4 shadow-xl max-h-[82vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div>
                <h2 className="text-base font-bold text-[#0F172A]">Plain-English PostgreSQL Glossary</h2>
                <p className="text-xs text-[#64748B]">Quick definitions to help explain technical terms to mentors and stakeholders.</p>
              </div>
              <button
                onClick={() => setGlossaryOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#F1F5F9] text-[#64748B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {Object.values(PG_GLOSSARY).map((g) => (
                <div key={g.term} className="rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-3.5 space-y-1">
                  <div className="font-semibold text-[#1E3A5F]">{g.term}</div>
                  <p className="text-[#334155] leading-relaxed">{g.explanation}</p>
                  {g.example && <p className="text-[11px] text-[#64748B] italic pt-0.5">Example: {g.example}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Presentation Mode */}
      {presenting && <PresentationMode onExit={() => setPresenting(false)} />}
    </div>
  );
}
