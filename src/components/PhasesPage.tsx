import { useState } from 'react';
import { ArrowRight, CheckCircle2, FileCode2, ShieldCheck } from 'lucide-react';
import { REMEDIATION_PHASES } from '../data/remediationData';
import { StatusBadge } from './StatusBadge';

interface PhasesPageProps {
  initialPhase?: 'A' | 'B' | 'C' | 'D' | 'E';
}

export function PhasesPage({ initialPhase = 'A' }: PhasesPageProps) {
  const [selectedId, setSelectedId] = useState<'A' | 'B' | 'C' | 'D' | 'E'>(initialPhase);
  const phase = REMEDIATION_PHASES.find((p) => p.id === selectedId) ?? REMEDIATION_PHASES[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A]">Five-Phase Remediation Walkthrough</h1>
        <p className="text-sm text-[#64748B] mt-1">
          A sequential, safety-gated plan moving from read-only audit to automated verification and recovery proof. Click any phase on the timeline.
        </p>
      </div>

      {/* Interactive Timeline */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-5 overflow-x-auto">
        <div className="flex items-stretch gap-2 min-w-[640px]">
          {REMEDIATION_PHASES.map((p, idx) => {
            const active = p.id === selectedId;
            return (
              <div key={p.id} className="flex items-center flex-1 gap-2">
                <button
                  onClick={() => setSelectedId(p.id)}
                  className={`flex-1 text-left rounded-xl border p-3.5 transition-all ${
                    active
                      ? 'border-[#1E3A5F] bg-[#1E3A5F] text-white shadow-sm'
                      : 'border-[#E2E8F0] bg-[#FAFBFD] hover:border-[#94A3B8] text-[#0F172A]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-xs font-bold ${active ? 'text-emerald-200' : 'text-[#1E3A5F]'}`}>
                      {p.code}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        active
                          ? 'bg-white/20 text-white'
                          : p.status === 'Completed'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>
                  <div className="text-sm font-semibold mt-1">{p.title}</div>
                  <div className={`text-[11px] mt-0.5 ${active ? 'text-slate-200' : 'text-[#64748B]'}`}>
                    {p.relatedGaps.length} gaps linked
                  </div>
                </button>
                {idx < REMEDIATION_PHASES.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Phase Detail Panel */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#1E3A5F] text-white">
                {phase.code}
              </span>
              <StatusBadge status={phase.status} />
              {phase.relatedGaps.map((gid) => (
                <span
                  key={gid}
                  className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-[#F1F5F9] text-[#334155]"
                >
                  {gid}
                </span>
              ))}
            </div>
            <h2 className="text-2xl font-bold text-[#0F172A]">{phase.title}</h2>
            <p className="text-sm text-[#64748B]">{phase.subtitle}</p>
          </div>
        </div>

        {/* Objective */}
        <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A5F] mb-1">Objective</div>
          <p className="text-sm text-[#334155] leading-relaxed">{phase.objective}</p>
        </div>

        {/* 5 Simple Mentor Questions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-4 space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700">1. What was the problem?</div>
            <p className="text-[#334155]">{phase.problem}</p>
          </div>
          <div className="rounded-xl border border-[#0F766E]/25 bg-teal-50/40 p-4 space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#0F766E]">3. How did the fix work?</div>
            <p className="text-[#334155]">{phase.howItWorked}</p>
          </div>
        </div>

        {/* Work Performed */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-semibold text-[#0F172A]">2. What did I do?</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
            {phase.workPerformed.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-3.5 text-[#334155]"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Before vs After */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700 mb-1">Before {phase.code}</div>
            <p className="text-[#334155]">{phase.before}</p>
          </div>
          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-1">After {phase.code}</div>
            <p className="text-[#0F172A]">{phase.after}</p>
          </div>
        </div>

        {/* Where to Verify & What Remains Pending */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0F766E]">
              <FileCode2 className="w-3.5 h-3.5" /> 4. Where can my mentor verify it?
            </div>
            <p className="text-[#334155]">{phase.whereToVerify}</p>
            <ul className="space-y-1 font-mono text-[11px] text-[#475569] pt-1 border-t border-[#F1F5F9]">
              {phase.evidence.map((ev) => (
                <li key={ev} className="break-all">
                  • {ev}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200/80 bg-amber-50/40 p-4 space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-800">5. What remains pending?</div>
            <p className="text-[#334155]">{phase.remainingPending}</p>
            <div className="pt-2 border-t border-amber-200/60">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A5F] mb-0.5">Verified Result</div>
              <p className="text-[#0F172A]">{phase.result}</p>
            </div>
          </div>
        </div>

        {/* Safety Note */}
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 flex items-start gap-2.5 text-xs text-emerald-950">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <strong className="text-emerald-800">Record Safety Note:</strong> {phase.safetyNote}
          </div>
        </div>
      </section>
    </div>
  );
}
