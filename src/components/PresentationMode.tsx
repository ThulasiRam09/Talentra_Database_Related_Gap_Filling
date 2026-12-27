import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareText,
  X,
} from 'lucide-react';
import { PRESENTATION_SLIDES } from '../data/remediationData';

interface PresentationModeProps {
  onExit: () => void;
}

export function PresentationMode({ onExit }: PresentationModeProps) {
  const [index, setIndex] = useState(0);
  const [notesOpen, setNotesOpen] = useState(true);

  const total = PRESENTATION_SLIDES.length;
  const slide = PRESENTATION_SLIDES[index];
  const progressPct = ((index + 1) / total) * 100;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setIndex((i) => Math.min(total - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIndex((i) => Math.max(0, i - 1));
      } else if (e.key.toLowerCase() === 'n') {
        setNotesOpen((o) => !o);
      } else if (e.key === 'Escape') {
        onExit();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [total, onExit]);

  return (
    <div className="fixed inset-0 z-50 bg-[#F6F8FC] flex flex-col text-[#0F172A]">
      {/* Progress Bar */}
      <div className="h-1 bg-slate-200 w-full shrink-0">
        <div
          className="h-full bg-gradient-to-r from-[#162447] via-[#7C3AED] to-[#0D9488] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Header */}
      <header className="px-4 sm:px-8 h-14 border-b border-slate-200 bg-white flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#162447] to-[#7C3AED] text-white text-xs font-bold flex items-center justify-center shrink-0">
            T
          </div>
          <span className="font-bold text-sm text-[#162447] truncate">
            2–3 Minute Walkthrough
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-slate-500">
            {index + 1} / {total}
          </span>
          <button
            onClick={() => setNotesOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold ${
              notesOpen
                ? 'border-violet-200 bg-violet-50 text-[#7C3AED]'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            <MessageSquareText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Speaker Notes</span>
          </button>
          <button
            onClick={onExit}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-[#162447] hover:bg-slate-50"
          >
            <X className="w-3.5 h-3.5" /> Close
          </button>
        </div>
      </header>

      {/* Slide Area */}
      <main className="flex-1 overflow-y-auto flex items-center justify-center p-5 sm:p-10">
        <div className="w-full max-w-4xl space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-white border border-slate-200/80 rounded-3xl p-7 sm:p-12 shadow-sm space-y-7"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] bg-violet-50 border border-violet-100 px-3 py-1 rounded-full">
                  {slide.tag}
                </span>
                <span className="text-xs text-slate-400 font-mono">~{slide.durationSec}s</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#162447] leading-tight">
                {slide.title}
              </h1>

              <div className={`grid gap-8 items-center ${slide.highlightMetric ? 'md:grid-cols-12' : ''}`}>
                <ul className={`space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed ${slide.highlightMetric ? 'md:col-span-8' : ''}`}>
                  {slide.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#0D9488] mt-2.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {slide.highlightMetric && (
                  <div className="md:col-span-4 rounded-2xl bg-gradient-to-br from-violet-50 to-teal-50 border border-violet-100 p-6 text-center space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {slide.highlightMetric.label}
                    </div>
                    <div className="text-4xl sm:text-5xl font-extrabold text-[#162447]">
                      {slide.highlightMetric.value}
                    </div>
                    <div className="text-xs font-medium text-[#0D9488]">{slide.highlightMetric.note}</div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {notesOpen && (
            <div className="rounded-2xl border border-violet-100 bg-violet-50/70 px-5 py-4 text-xs sm:text-sm text-[#162447] leading-relaxed">
              <span className="font-bold uppercase tracking-wider text-[10px] text-[#7C3AED] mr-2">
                Speaker Note:
              </span>
              {slide.speakerNotes}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Previous / Dots / Next */}
      <footer className="px-4 sm:px-8 h-16 border-t border-slate-200 bg-white flex items-center justify-between gap-3 shrink-0">
        <button
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs sm:text-sm font-semibold text-[#162447]"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>

        <div className="hidden sm:flex items-center gap-1.5">
          {PRESENTATION_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === index ? 'w-7 bg-[#7C3AED]' : 'w-2 bg-slate-200 hover:bg-slate-300'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
          disabled={index === total - 1}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#162447] hover:bg-[#23355E] disabled:opacity-40 text-xs sm:text-sm font-semibold text-white"
        >
          Next <ChevronRight className="w-4 h-4" />
        </button>
      </footer>
    </div>
  );
}
