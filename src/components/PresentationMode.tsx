import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  LayoutGrid,
  Maximize2,
  MessageSquareText,
  Minimize2,
  X,
} from 'lucide-react';
import { PRESENTATION_SLIDES } from '../data/remediationData';

interface PresentationModeProps {
  onExit: () => void;
}

export function PresentationMode({ onExit }: PresentationModeProps) {
  const [index, setIndex] = useState(0);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const total = PRESENTATION_SLIDES.length;
  const slide = PRESENTATION_SLIDES[index];
  const totalSeconds = PRESENTATION_SLIDES.reduce((sum, s) => sum + s.durationSec, 0);
  const progressPct = ((index + 1) / total) * 100;

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setOverviewOpen(false);
        setIndex((i) => Math.min(total - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setOverviewOpen(false);
        setIndex((i) => Math.max(0, i - 1));
      } else if (e.key.toLowerCase() === 'g') {
        setOverviewOpen((o) => !o);
      } else if (e.key.toLowerCase() === 'n') {
        setNotesOpen((o) => !o);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        if (overviewOpen) setOverviewOpen(false);
        else onExit();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [total, overviewOpen, onExit]);

  const formattedTotalTime = `${Math.floor(totalSeconds / 60)}m ${String(totalSeconds % 60).padStart(2, '0')}s`;

  return (
    <div className="fixed inset-0 z-50 bg-[#FAFBFD] flex flex-col text-[#0F172A]">
      {/* Progress Bar */}
      <div className="h-1 bg-[#E2E8F0] w-full shrink-0">
        <div
          className="h-full bg-[#1E3A5F] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Top Controls */}
      <header className="px-4 sm:px-8 h-14 border-b border-[#E2E8F0] bg-white flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-semibold text-sm text-[#1E3A5F] truncate">
            Talentra Remediation Deck
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded">
            <Clock className="w-3 h-3" /> ~{formattedTotalTime} talk
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="font-mono text-xs text-[#64748B] mr-1">
            {String(index + 1).padStart(2, '0')} / {total}
          </span>
          <button
            onClick={() => setNotesOpen((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${
              notesOpen
                ? 'border-[#1E3A5F] bg-[#F1F5F9] text-[#1E3A5F]'
                : 'border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]'
            }`}
            title="Toggle speaker notes (N)"
          >
            <MessageSquareText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Notes</span>
          </button>
          <button
            onClick={() => setOverviewOpen(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-medium text-[#475569] hover:bg-[#F8FAFC]"
            title="Slide overview (G)"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Overview</span>
          </button>
          <button
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-medium text-[#475569] hover:bg-[#F8FAFC]"
            title="Fullscreen (F)"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={onExit}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9]"
          >
            <X className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Exit</span>
          </button>
        </div>
      </header>

      {/* Main Slide Canvas */}
      <main className="flex-1 overflow-y-auto flex items-center justify-center p-4 sm:p-8 lg:p-10">
        <div className="w-full max-w-5xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-10 shadow-sm space-y-6"
            >
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                  {slide.tag}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#64748B]">
                  <Clock className="w-3 h-3" /> ~{slide.durationSec}s
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold text-[#0F172A] leading-tight">
                {slide.title}
              </h1>

              <div className={`grid gap-6 items-center ${slide.highlightMetric ? 'md:grid-cols-12' : 'grid-cols-1'}`}>
                <ul className={`space-y-3.5 text-sm sm:text-base text-[#334155] leading-relaxed ${slide.highlightMetric ? 'md:col-span-8' : ''}`}>
                  {slide.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#1E3A5F] mt-2 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {slide.highlightMetric && (
                  <div className="md:col-span-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-6 text-center space-y-1.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      {slide.highlightMetric.label}
                    </div>
                    <div className="text-4xl sm:text-5xl font-bold font-mono text-[#1E3A5F]">
                      {slide.highlightMetric.value}
                    </div>
                    <div className="text-xs text-[#475569]">{slide.highlightMetric.note}</div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Speaker Notes Bar */}
          {notesOpen && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 px-5 py-3.5 text-xs sm:text-sm text-amber-950 leading-relaxed">
              <span className="font-bold uppercase tracking-wider text-[10px] text-amber-800 mr-2">
                Speaker Notes (~{slide.durationSec}s):
              </span>
              {slide.speakerNotes}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation */}
      <footer className="px-4 sm:px-8 h-14 border-t border-[#E2E8F0] bg-white flex items-center justify-between text-xs shrink-0">
        <div className="text-[#64748B] hidden md:block">
          Keys: <kbd className="px-1.5 py-0.5 rounded bg-[#F1F5F9] font-mono text-[11px]">←</kbd>{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-[#F1F5F9] font-mono text-[11px]">→</kbd> navigate ·{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-[#F1F5F9] font-mono text-[11px]">N</kbd> notes ·{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-[#F1F5F9] font-mono text-[11px]">G</kbd> overview ·{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-[#F1F5F9] font-mono text-[11px]">F</kbd> fullscreen
        </div>

        <div className="flex items-center gap-1.5 mx-auto md:mx-0">
          {PRESENTATION_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setIndex(idx)}
              title={`${idx + 1}. ${s.title}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === index ? 'w-6 bg-[#1E3A5F]' : 'w-1.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] disabled:opacity-40 text-[#0F172A] font-medium"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Prev
          </button>
          <button
            onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
            disabled={index === total - 1}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1E3A5F] hover:bg-[#162D4A] disabled:opacity-40 text-white font-medium"
          >
            Next <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>

      {/* Overview Modal */}
      {overviewOpen && (
        <div className="fixed inset-0 z-[60] bg-[#0F172A]/45 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl max-w-4xl w-full p-6 space-y-4 shadow-xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Slide Overview ({total} Slides · ~{formattedTotalTime})
              </h3>
              <button
                onClick={() => setOverviewOpen(false)}
                className="p-1.5 rounded-md hover:bg-[#F1F5F9] text-[#64748B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {PRESENTATION_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setIndex(idx);
                    setOverviewOpen(false);
                  }}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
                    idx === index
                      ? 'border-[#1E3A5F] bg-[#1E3A5F] text-white'
                      : 'border-[#E2E8F0] bg-[#FAFBFD] hover:border-[#94A3B8] text-[#0F172A]'
                  }`}
                >
                  <div className={`font-mono text-[10px] ${idx === index ? 'text-slate-200' : 'text-[#64748B]'}`}>
                    {s.tag} · ~{s.durationSec}s
                  </div>
                  <div className="text-xs font-semibold mt-1 leading-snug">{s.title}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
