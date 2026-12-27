import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileCode2,
  ShieldCheck,
} from 'lucide-react';
import { REMEDIATION_PHASES } from '../data/remediationData';
import { StatusBadge } from './StatusBadge';

interface PhasesPageProps {
  initialPhase?: 'A' | 'B' | 'C' | 'D' | 'E';
}

export function PhasesPage({ initialPhase = 'A' }: PhasesPageProps) {
  const [selectedId, setSelectedId] = useState<'A' | 'B' | 'C' | 'D' | 'E'>(initialPhase);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const phase = REMEDIATION_PHASES.find((p) => p.id === selectedId) ?? REMEDIATION_PHASES[0];

  const handleSelect = (id: 'A' | 'B' | 'C' | 'D' | 'E') => {
    setSelectedId(id);
    setDetailsOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#162447]">Five Phases</h1>
        <p className="text-sm text-slate-600">
          Click any phase below to see its goal, related gaps, work completed, and result in simple English.
        </p>
      </div>

      {/* 5 Connected Phase Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch">
        {REMEDIATION_PHASES.map((p, idx) => {
          const active = p.id === selectedId;
          return (
            <div key={p.id} className="relative flex items-stretch">
              <button
                onClick={() => handleSelect(p.id)}
                className={`flex-1 text-left rounded-2xl border p-4 transition-all ${
                  active
                    ? 'bg-gradient-to-br from-[#162447] to-[#23355E] border-[#162447] text-white shadow-md'
                    : 'bg-white border-slate-200/80 hover:border-[#7C3AED]/50 text-[#162447] shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`w-8 h-8 rounded-xl font-bold text-xs flex items-center justify-center ${
                      active ? 'bg-white/15 text-teal-200' : 'bg-violet-50 text-[#7C3AED]'
                    }`}
                  >
                    {p.id}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      active
                        ? 'bg-teal-400/20 text-teal-100'
                        : p.status === 'Completed'
                          ? 'bg-teal-50 text-teal-800'
                          : 'bg-violet-50 text-violet-800'
                    }`}
                  >
                    {p.status === 'Completed' ? 'Complete' : 'Partial'}
                  </span>
                </div>
                <div className="text-sm font-bold mt-3">{p.title}</div>
                <div className={`text-[11px] mt-1 ${active ? 'text-slate-200' : 'text-slate-500'}`}>
                  {p.relatedGaps.length} gaps linked
                </div>
              </button>

              {idx < REMEDIATION_PHASES.length - 1 && (
                <ArrowRight
                  className="hidden md:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-4 h-4 text-[#7C3AED]/60 bg-[#F6F8FC] rounded-full"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Phase Simple Summary */}
      <section className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#162447] text-white">
                Phase {phase.id}
              </span>
              <StatusBadge status={phase.status} />
              {phase.relatedGaps.map((gid) => (
                <span
                  key={gid}
                  className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-violet-50 text-[#7C3AED]"
                >
                  {gid}
                </span>
              ))}
            </div>
            <h2 className="text-2xl font-bold text-[#162447]">{phase.title}</h2>
            <p className="text-sm text-slate-500">{phase.subtitle}</p>
          </div>
        </div>

        {/* Simple Objective & Result */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-4 space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#162447]">Objective</div>
            <p className="text-sm text-slate-700 leading-relaxed">{phase.objective}</p>
          </div>
          <div className="rounded-2xl bg-teal-50/60 border border-teal-100 p-4 space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#0D9488]">Result</div>
            <p className="text-sm text-slate-800 leading-relaxed">{phase.result}</p>
          </div>
        </div>

        {/* Work Completed */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[#162447]">Work Completed</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
            {phase.workPerformed.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5 text-slate-700"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Expandable Technical Details */}
        <div className="pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setDetailsOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-50 hover:bg-violet-100 text-[#7C3AED] text-xs font-semibold transition-colors"
          >
            {detailsOpen ? 'Hide Technical Details' : 'View Technical Details & Where to Verify'}
            {detailsOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {detailsOpen && (
            <div className="mt-4 space-y-4 text-xs leading-relaxed">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-rose-50/50 border border-rose-100 p-4 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700">Original Problem</div>
                  <p className="text-slate-700">{phase.problem}</p>
                </div>
                <div className="rounded-xl bg-teal-50/50 border border-teal-100 p-4 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#0D9488]">How It Worked</div>
                  <p className="text-slate-700">{phase.howItWorked}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#7C3AED]">
                    <FileCode2 className="w-3.5 h-3.5" /> Evidence Files
                  </div>
                  <p className="text-slate-600">{phase.whereToVerify}</p>
                  <ul className="space-y-1 font-mono text-[11px] text-slate-500 pt-1">
                    {phase.evidence.map((ev) => (
                      <li key={ev} className="break-all">• {ev}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-amber-50/50 border border-amber-200/70 p-4 space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber-800">What Remains Pending</div>
                  <p className="text-slate-700">{phase.remainingPending}</p>
                  <div className="pt-2 border-t border-amber-200/50 flex items-start gap-2 text-teal-900">
                    <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>{phase.safetyNote}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
