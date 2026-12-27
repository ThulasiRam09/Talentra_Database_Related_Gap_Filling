import { useState } from 'react';
import { HelpCircle } from 'lucide-react';
import { PG_GLOSSARY } from '../data/remediationData';

export function TermTooltip({ termKey, children }: { termKey: string; children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const entry = PG_GLOSSARY[termKey];
  if (!entry) return <span>{children ?? termKey}</span>;

  return (
    <span
      className="relative inline-flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="inline-flex items-center gap-0.5 font-medium text-[#1E3A5F] underline decoration-dotted decoration-[#1E3A5F]/50 underline-offset-2 hover:decoration-[#1E3A5F]"
        aria-label={`Explain ${entry.term}`}
      >
        {children ?? entry.shortLabel}
        <HelpCircle className="w-3 h-3 shrink-0 opacity-70" />
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute z-40 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 sm:w-72 rounded-xl border border-[#CBD5E1] bg-white p-3 text-left shadow-lg text-xs text-[#334155] leading-relaxed"
        >
          <span className="block font-semibold text-[#0F172A] mb-1">{entry.term}</span>
          <span className="block">{entry.explanation}</span>
          {entry.example && (
            <span className="block mt-1.5 text-[11px] text-[#475569] italic">Example: {entry.example}</span>
          )}
        </span>
      )}
    </span>
  );
}
