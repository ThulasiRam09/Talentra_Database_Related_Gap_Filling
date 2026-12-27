import { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Database,
  FolderGit2,
  Users,
} from 'lucide-react';
import {
  DATABASE_GAPS,
  TEAM_OTHER_GAPS,
  type GapDetail,
} from '../data/remediationData';
import { EnvBadge, PriorityBadge, StatusBadge } from './StatusBadge';

type StatusFilter = 'ALL' | 'ISOLATION' | 'PARTIAL' | 'PENDING' | 'LIVE';
type PhaseFilter = 'ALL' | 'A' | 'B' | 'C' | 'D' | 'E';

const STATUS_FILTERS: { id: StatusFilter; label: string }[] = [
  { id: 'ALL', label: 'All gaps' },
  { id: 'ISOLATION', label: 'Completed in isolation' },
  { id: 'PARTIAL', label: 'Partially completed' },
  { id: 'PENDING', label: 'Pending' },
  { id: 'LIVE', label: 'Live deployed' },
];

const PHASE_FILTERS: PhaseFilter[] = ['ALL', 'A', 'B', 'C', 'D', 'E'];

function matchesStatus(gap: GapDetail, filter: StatusFilter): boolean {
  if (filter === 'ALL') return true;
  if (filter === 'ISOLATION') return gap.isolatedPass;
  if (filter === 'PARTIAL') return gap.status === 'Partial';
  if (filter === 'PENDING') return gap.hasPendingWork;
  if (filter === 'LIVE') return gap.hasLiveChanges;
  return true;
}

function SimpleGapCard({
  gap,
  expanded,
  onToggle,
}: {
  gap: GapDetail;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <article
      className={`bg-white border rounded-2xl transition-all flex flex-col justify-between overflow-hidden shadow-xs ${
        expanded ? 'border-[#7C3AED]/60 ring-2 ring-violet-100' : 'border-slate-200/80 hover:border-slate-300'
      }`}
    >
      <div className="p-5 sm:p-6 space-y-4">
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xs font-bold text-[#162447] bg-[#162447]/6 px-2.5 py-0.5 rounded-full">
                {gap.id}
              </span>
              <PriorityBadge priority={gap.priority} />
              <span className="text-[11px] font-medium text-slate-400">
                Phases {gap.phaseIds.join(', ')}
              </span>
            </div>
            <h2 className="text-lg font-bold text-[#162447] pt-0.5">{gap.title}</h2>
          </div>
          <StatusBadge status={gap.status} />
        </div>

        {/* 4 Concise Answers */}
        <div className="space-y-3 text-xs leading-relaxed">
          <div className="rounded-xl bg-rose-50/50 border border-rose-100 p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700 mb-0.5">
              What was the problem?
            </div>
            <p className="text-slate-700">{gap.simpleProblem}</p>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#162447] mb-0.5">
              What did I do?
            </div>
            <p className="text-slate-700">{gap.simpleAction}</p>
          </div>

          <div className="rounded-xl bg-teal-50/50 border border-teal-100 p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#0D9488] mb-0.5">
              How did it help?
            </div>
            <p className="text-slate-800">{gap.simpleImpact}</p>
          </div>
        </div>

        {/* Current Status Row + View Details Button */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap">
            <EnvBadge label="Isolated: PASS" tone="teal" />
            <EnvBadge
              label={gap.status === 'Completed' ? 'Live: Complete' : 'Live: Partial'}
              tone={gap.status === 'Completed' ? 'teal' : 'purple'}
            />
          </div>

          <button
            type="button"
            onClick={onToggle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-50 hover:bg-violet-100 text-[#7C3AED] text-xs font-semibold transition-colors"
          >
            {expanded ? 'Hide Details' : 'View Details'}
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Expandable Technical Evidence */}
      {expanded && (
        <div className="border-t border-violet-100 bg-slate-50/80 p-5 sm:p-6 space-y-4 text-xs leading-relaxed">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white border border-slate-200 rounded-xl p-3.5">
              <div className="inline-flex items-center gap-1.5 font-semibold text-[#162447] mb-1">
                <Database className="w-3.5 h-3.5 text-[#0D9488]" /> pgAdmin 4
              </div>
              <p className="text-slate-600">{gap.whereToVerify.pgAdmin}</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-3.5">
              <div className="inline-flex items-center gap-1.5 font-semibold text-[#162447] mb-1">
                <FolderGit2 className="w-3.5 h-3.5 text-[#7C3AED]" /> Repository Evidence
              </div>
              <p className="text-slate-600 font-mono text-[11px] break-words">{gap.whereToVerify.repository}</p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-1.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Verified Technical Evidence
            </div>
            <ul className="space-y-1 text-slate-700">
              {gap.evidence.map((e) => (
                <li key={e} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] mt-1.5 shrink-0" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-1.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
              Records Impact &amp; Remaining Work
            </div>
            <p className="text-slate-600">{gap.recordsAffected}</p>
            <ul className="space-y-1 text-slate-700 pt-1">
              {gap.remainingWork.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-1.5 shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
}

export function GapsPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [phaseFilter, setPhaseFilter] = useState<PhaseFilter>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      DATABASE_GAPS.filter((gap) => {
        if (!matchesStatus(gap, statusFilter)) return false;
        if (phaseFilter !== 'ALL' && !gap.phaseIds.includes(phaseFilter)) return false;
        return true;
      }),
    [statusFilter, phaseFilter]
  );

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#162447]">Six Database Gaps</h1>
        <p className="text-sm text-slate-600">
          Short, clear summaries of each gap. Click <strong>View Details</strong> on any card to inspect technical evidence.
        </p>
      </div>

      {/* Filters Panel */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">Status</span>
          {STATUS_FILTERS.map((f) => {
            const count = DATABASE_GAPS.filter((g) => matchesStatus(g, f.id)).length;
            const active = statusFilter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setStatusFilter(f.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-[#162447] text-white border-[#162447]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {f.label}
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-white text-slate-500'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">Phase</span>
          {PHASE_FILTERS.map((p) => {
            const active = phaseFilter === p;
            return (
              <button
                key={p}
                onClick={() => setPhaseFilter(p)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#7C3AED]/40'
                }`}
              >
                {p === 'ALL' ? 'All Phases' : `Phase ${p}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gap Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
          <p className="text-sm font-medium text-slate-700">No gaps match both selected filters.</p>
          <button
            onClick={() => {
              setStatusFilter('ALL');
              setPhaseFilter('ALL');
            }}
            className="text-xs font-semibold text-[#7C3AED] hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {filtered.map((gap) => (
            <SimpleGapCard
              key={gap.id}
              gap={gap}
              expanded={expandedId === gap.id}
              onToggle={() => setExpandedId(expandedId === gap.id ? null : gap.id)}
            />
          ))}
        </div>
      )}

      {/* Subtle Teammate Scope Note */}
      <section className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 text-xs text-slate-600">
          <Users className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#162447]">2 non-database gaps are handled by teammates:</strong>{' '}
            {TEAM_OTHER_GAPS.map((tg) => `${tg.id} (${tg.topic})`).join(' · ')}.
          </div>
        </div>
      </section>
    </div>
  );
}
