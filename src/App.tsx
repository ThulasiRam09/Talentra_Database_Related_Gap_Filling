import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Database,
  GitCompare,
  Layers,
  LayoutDashboard,
  Menu,
  Presentation,
  X,
} from 'lucide-react';
import { DASHBOARD_META } from './data/remediationData';
import { OverviewPage } from './components/OverviewPage';
import { GapsPage } from './components/GapsPage';
import { PhasesPage } from './components/PhasesPage';
import { BeforeAfterPage } from './components/BeforeAfterPage';
import { SafetyScorecardPage } from './components/SafetyScorecardPage';
import { PresentationMode } from './components/PresentationMode';

type TabId = 'overview' | 'gaps' | 'phases' | 'before-after' | 'results';

const NAV_ITEMS: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'gaps', label: 'Six Database Gaps', icon: Layers },
  { id: 'phases', label: 'Five Phases', icon: Database },
  { id: 'before-after', label: 'Before & After', icon: GitCompare },
  { id: 'results', label: 'Final Results', icon: CheckCircle2 },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [selectedPhase, setSelectedPhase] = useState<'A' | 'B' | 'C' | 'D' | 'E'>('A');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [presenting, setPresenting] = useState(false);

  const navigate = (tab: string) => {
    setActiveTab(tab as TabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col text-[#0F172A]">
      {/* Floating Light Glass Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200/80 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            onClick={() => navigate('overview')}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#162447] via-[#23355E] to-[#7C3AED] text-white flex items-center justify-center font-bold text-sm shadow-sm">
              T
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold text-[#162447]">Talentra DB Progress</div>
              <div className="text-[11px] text-slate-500">6 Gaps &middot; Phases A–E</div>
            </div>
          </button>

          {/* Desktop 5-Section Pill Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 p-1 rounded-2xl bg-slate-100/80 border border-slate-200/70"
            aria-label="Main sections"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#162447] shadow-xs ring-1 ring-slate-200/80'
                      : 'text-slate-600 hover:text-[#162447]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#0D9488]' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setPresenting(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#162447] to-[#7C3AED] hover:opacity-95 text-white text-xs font-semibold transition-opacity shadow-xs"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Presentation</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold ${
                    active ? 'bg-[#162447] text-white' : 'bg-slate-50 text-slate-700'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-teal-300' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-9">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            {activeTab === 'overview' && (
              <OverviewPage
                onNavigate={navigate}
                onSelectPhase={(p) => setSelectedPhase(p)}
              />
            )}
            {activeTab === 'gaps' && <GapsPage />}
            {activeTab === 'phases' && <PhasesPage key={selectedPhase} initialPhase={selectedPhase} />}
            {activeTab === 'before-after' && <BeforeAfterPage />}
            {activeTab === 'results' && <SafetyScorecardPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-slate-200/80 bg-white/70 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            {DASHBOARD_META.project} &middot; {DASHBOARD_META.dbEngine} &middot; Audit {DASHBOARD_META.auditDate}
          </span>
          <span>
            Static progress dashboard &middot; Zero live DB connection &middot; No private data or credentials
          </span>
        </div>
      </footer>

      {/* Fullscreen Simple Walkthrough */}
      {presenting && <PresentationMode onExit={() => setPresenting(false)} />}
    </div>
  );
}
