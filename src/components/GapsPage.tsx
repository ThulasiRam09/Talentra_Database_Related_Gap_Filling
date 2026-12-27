import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Database,
  FolderGit2,
  Info,
  Users,
} from 'lucide-react';
import {
  DATABASE_GAPS,
  TEAM_OTHER_GAPS,
  type GapDetail,
  type GapStatus,
  type Priority,
} from '../data/remediationData';
import { EnvBadge, PriorityBadge, ScopeBadge, StatusBadge } from './StatusBadge';

interface GapsPageProps {
  initialExpandedGap?: string | null;
}

function GapCard({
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
      className={`bg-white border rounded-2xl transition-all overflow-hidden ${
        expanded ? 'border-[#1E3A5F] shadow-sm' : 'border-[#E2E8F0] hover:border-[#94A3B8]'
      }`}
    >
      {/* Header / Clickable Trigger */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full text-left p-5 flex items-start justify-between gap-4 hover:bg-[#FAFBFD] transition-colors"
      >
        <div className="space-y-2 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-xs font-bold text-[#1E3A5F] bg-[#F1F5F9] px-2.5 py-0.5 rounded">
              {gap.id}
            </span>
            <PriorityBadge priority={gap.priority} />
            <StatusBadge status={gap.status} />
            <EnvBadge label="Isolated: PASS" tone="emerald" />
            {gap.status === 'Completed' ? (
              <EnvBadge label="Live: COMPLETE" tone="emerald" />
            ) : (
              <EnvBadge label="Live: PARTIAL" tone="amber" />
            )}
            <ScopeBadge scope={gap.deploymentScope} />
            <span className="text-[11px] font-mono text-[#64748B]">
              {gap.phases.join(' · ')}
            </span>
          </div>
          <h3 className="text-base font-semibold text-[#0F172A]">{gap.title}</h3>
          <p className="text-xs text-[#64748B]">{gap.topic}</p>
        </div>

        <span className="p-1.5 rounded-lg bg-[#F1F5F9] text-[#475569] shrink-0 mt-1">
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </span>
      </button>

      {/* Expanded 8-Question Explanation */}
      {expanded && (
        <div className="border-t border-[#E2E8F0] p-5 space-y-5 bg-[#FAFBFD]/60">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700 mb-1.5">
                1. What was the original problem?
              </div>
              <p className="text-[#334155]">{gap.originalProblem}</p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 mb-1.5">
                2. Why was it important?
              </div>
              <p className="text-[#334155]">{gap.whyImportant}</p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">
                3. What did I change?
              </div>
              <p className="text-[#334155]">{gap.whatChanged}</p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#0F766E] mb-1.5">
                4. How does the fix work?
              </div>
              <p className="text-[#334155]">{gap.howFixWorks}</p>
            </div>
          </div>

          {/* 5. Records Affected */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 text-xs leading-relaxed flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold uppercase tracking-wider text-[10px] text-emerald-800 block mb-0.5">
                5. Were existing records affected?
              </span>
              <p className="text-emerald-950">{gap.recordsAffected}</p>
            </div>
          </div>

          {/* 6. Where to Verify */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-3 text-xs leading-relaxed">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A5F]">
                6. Where can I verify the fix?
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#F1F5F9] text-[#334155]">
                Visible in: {gap.whereToVerify.visibleIn}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                <div className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A] mb-1">
                  <Database className="w-3.5 h-3.5 text-[#1E3A5F]" /> pgAdmin 4
                </div>
                <p className="text-[#475569]">{gap.whereToVerify.pgAdmin}</p>
              </div>
              <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                <div className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A] mb-1">
                  <FolderGit2 className="w-3.5 h-3.5 text-[#0F766E]" /> Repository / Files
                </div>
                <p className="text-[#475569] font-mono text-[11px] break-words">{gap.whereToVerify.repository}</p>
              </div>
            </div>
          </div>

          {/* 7. Evidence & 8. Current Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                7. What evidence confirms the result?
              </div>
              <ul className="space-y-1.5 text-[#334155]">
                {gap.evidence.map((e) => (
                  <li key={e} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#475569]">
                  8. Current status &amp; remaining work
                </span>
                <StatusBadge status={gap.status} />
              </div>
              <p className="text-[#0F172A] font-medium">{gap.statusSummary}</p>
              <ul className="space-y-1 text-[#475569] pt-1">
                {gap.remainingWork.map((r) => (
                  <li key={r} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

export function GapsPage({ initialExpandedGap }: GapsPageProps) {
  const [priorityFilter, setPriorityFilter] = useState<'ALL' | Priority>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | GapStatus>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(initialExpandedGap ?? 'GAP-02');

  const filtered = useMemo(
    () =>
      DATABASE_GAPS.filter((g) => {
        if (priorityFilter !== 'ALL' && g.priority !== priorityFilter) return false;
        if (statusFilter !== 'ALL' && g.status !== statusFilter) return false;
        return true;
      }),
    [priorityFilter, statusFilter]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">Six Database-Related Gaps</h1>
          <p className="text-sm text-[#64748B] mt-1">
            Click any card to expand all 8 simple-English explanations — problem, fix, record safety, verification location, and honest status.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {(['ALL', 'P0', 'P1', 'P2'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPriorityFilter(p)}
              className={`px-3 py-1.5 rounded-lg border font-medium transition-colors ${
                priorityFilter === p
                  ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                  : 'bg-white text-[#334155] border-[#E2E8F0] hover:bg-[#F8FAFC]'
              }`}
            >
              {p === 'ALL' ? 'All Priorities' : p}
            </button>
          ))}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'ALL' | GapStatus)}
            aria-label="Filter by status"
            className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[#334155] font-medium"
          >
            <option value="ALL">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="Partial">Partial</option>
            <option value="Pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Interactive Gap Cards */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-8 text-center text-sm text-[#64748B]">
            No gaps match the selected filters.
          </div>
        ) : (
          filtered.map((gap) => (
            <GapCard
              key={gap.id}
              gap={gap}
              expanded={expandedId === gap.id}
              onToggle={() => setExpandedId(expandedId === gap.id ? null : gap.id)}
            />
          ))
        )}
      </div>

      {/* Teammate Non-DB Gaps */}
      <section className="pt-4 space-y-3">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-[#1E3A5F]" />
          <h2 className="text-base font-semibold text-[#0F172A]">
            Other Platform Gaps (Handled by Teammates)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TEAM_OTHER_GAPS.map((tg) => (
            <div
              key={tg.id}
              className="bg-white border border-dashed border-[#CBD5E1] rounded-xl p-5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#475569] bg-[#F1F5F9] px-2 py-0.5 rounded">
                    {tg.id}
                  </span>
                  <PriorityBadge priority={tg.priority} />
                </div>
                <StatusBadge status={tg.status} />
              </div>
              <h3 className="text-sm font-semibold text-[#0F172A]">{tg.topic}</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">{tg.scopeNote}</p>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#1E3A5F] bg-[#F1F5F9] rounded-md px-2.5 py-1">
                <Info className="w-3 h-3" /> Owner: {tg.owner}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
