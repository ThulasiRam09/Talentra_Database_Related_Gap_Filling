import {
  ArrowRight,
  CheckCircle2,
  Database,
  Layers,
  ShieldCheck,
  TestTube2,
  Users,
} from 'lucide-react';
import {
  DB_METRICS,
  DATABASE_GAPS,
  LATEST_VERIFICATION_SIGNALS,
  REMEDIATION_PHASES,
  TEAM_OTHER_GAPS,
} from '../data/remediationData';
import { EnvBadge, PriorityBadge, ScopeBadge, StatusBadge } from './StatusBadge';
import { TermTooltip } from './TermTooltip';

interface OverviewPageProps {
  onNavigate: (tab: string) => void;
  onSelectPhase: (phaseId: 'A' | 'B' | 'C' | 'D' | 'E') => void;
  onSelectGap: (gapId: string) => void;
}

export function OverviewPage({
  onNavigate,
  onSelectPhase,
  onSelectGap,
}: OverviewPageProps) {
  const completedCount = DATABASE_GAPS.filter((g) => g.status === 'Completed').length;
  const partialCount = DATABASE_GAPS.filter((g) => g.status === 'Partial').length;
  const pendingDbCount = DATABASE_GAPS.filter((g) => g.status === 'Pending').length;
  const phasesCompleted = REMEDIATION_PHASES.filter((p) => p.status === 'Completed').length;

  // Honest evidence-based breakdown donut across all 8 platform gaps (6 DB + 2 teammate)
  const size = 180;
  const cx = size / 2;
  const cy = size / 2;
  const r = 68;
  const stroke = 20;
  const circ = 2 * Math.PI * r;
  const segments = [
    { label: 'Completed (DB)', count: completedCount, color: '#10B981' },
    { label: 'Partial / Staged (DB)', count: partialCount, color: '#F59E0B' },
    { label: 'Pending (DB)', count: pendingDbCount, color: '#94A3B8' },
    { label: 'Other Team Scope', count: TEAM_OTHER_GAPS.length, color: '#CBD5E1' },
  ].filter((s) => s.count > 0);
  const totalForRing = segments.reduce((sum, s) => sum + s.count, 0);
  let acc = 0;

  return (
    <div className="space-y-8">
      {/* Verified KPI Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Staged Schema</span>
            <Database className="w-4 h-4 text-[#1E3A5F]" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-[#0F172A]">276 / 3,329</div>
          <p className="text-[11px] text-[#64748B]">
            276 logical tables · 3,329 cols · <strong>ZERO_DRIFT</strong> in isolation
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Live DB Records</span>
            <Layers className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-[#0F172A]">{DB_METRICS.estimatedRowsTotal}</div>
          <p className="text-[11px] text-[#64748B]">
            V001–V004 live · <strong>0 delta</strong> on 8 verified live tables
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Automated Tests (Isolation)</span>
            <TestTube2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-[#0F172A]">
            {DB_METRICS.phaseETests.passed} / {DB_METRICS.phaseETests.total}
          </div>
          <p className="text-[11px] text-[#64748B]">
            {DB_METRICS.phaseETests.suites} suites PASS · up from Phase C {DB_METRICS.phaseCTests.passed}/{DB_METRICS.phaseCTests.total}
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>RLS &amp; FORCE RLS</span>
            <ShieldCheck className="w-4 h-4 text-[#0F766E]" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-[#0F172A]">276 / 276</div>
          <p className="text-[11px] text-[#64748B]">
            Staged <TermTooltip termKey="FORCE RLS">FORCE RLS</TermTooltip> (V007) · live: 0/282
          </p>
        </div>
      </section>

      {/* Latest Verification Snapshot */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">Latest Verification Snapshot (Live vs Isolated)</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Every engineering remediation passed in isolation; live Talentra stays safely on V001–V004 until approvals A1–A8.
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <EnvBadge label="Isolated: 6/6 PASS" tone="emerald" />
            <EnvBadge label="Live: V001–V004" tone="amber" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {LATEST_VERIFICATION_SIGNALS.map((sig) => (
            <div key={sig.label} className="rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-3 space-y-1">
              <div className="text-[10px] font-medium text-[#64748B] leading-snug">{sig.label}</div>
              <div>
                <EnvBadge label={sig.value} tone={sig.tone} />
              </div>
              <div className="text-[10px] text-[#475569] leading-snug">{sig.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Evidence-Based Progress + 5-Phase Summary */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Progress Ring Card */}
        <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">Evidence-Based Gap Progress</h2>
            <p className="text-xs text-[#64748B] mt-1">
              Based strictly on verified Phase A–E outputs — staged migrations are marked <strong>Partial</strong>, not Completed.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-[176px] h-[176px] shrink-0">
              <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90">
                <circle cx={cx} cy={cy} r={r} fill="none" stroke="#F1F5F9" strokeWidth={stroke} />
                {segments.map((seg) => {
                  const len = (seg.count / totalForRing) * circ;
                  const dash = Math.max(4, len - 3);
                  const offset = -acc;
                  acc += len;
                  return (
                    <circle
                      key={seg.label}
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth={stroke}
                      strokeDasharray={`${dash} ${circ - dash}`}
                      strokeDashoffset={offset}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="text-3xl font-bold font-mono text-[#1E3A5F]">6 / 8</span>
                <span className="text-[11px] font-medium text-[#475569]">DB Gaps in Scope</span>
                <span className="text-[10px] text-[#64748B]">{phasesCompleted}/5 Phases Closed</span>
              </div>
            </div>

            <div className="space-y-2.5 w-full text-xs">
              {segments.map((seg) => (
                <div key={seg.label} className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[#334155]">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
                    {seg.label}
                  </span>
                  <span className="font-mono font-bold text-[#0F172A]">{seg.count}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-[#E2E8F0] text-[11px] text-[#64748B] leading-relaxed">
                <strong>Live vs Isolated:</strong> 2/6 Completed (GAP-01, GAP-06) · 4/6 Partial pending V005–V008 live deploy &amp; CI · 6/6 engineering PASS in isolation.
              </div>
            </div>
          </div>
        </div>

        {/* 5 Implementation Phases Strip */}
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h2 className="text-base font-semibold text-[#0F172A]">Five Implementation Phases</h2>
              <p className="text-xs text-[#64748B] mt-1">Click any phase to jump into the full walkthrough.</p>
            </div>
            <button
              onClick={() => onNavigate('phases')}
              className="text-xs font-semibold text-[#1E3A5F] hover:underline inline-flex items-center gap-1"
            >
              Open timeline <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {REMEDIATION_PHASES.map((phase) => (
              <button
                key={phase.id}
                onClick={() => {
                  onSelectPhase(phase.id);
                  onNavigate('phases');
                }}
                className="text-left rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] hover:border-[#1E3A5F]/60 hover:bg-white p-3.5 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#1E3A5F]">{phase.code}</span>
                  <StatusBadge status={phase.status} />
                </div>
                <div className="text-sm font-semibold text-[#0F172A] mt-1">{phase.title}</div>
                <div className="text-[11px] text-[#64748B] mt-0.5 line-clamp-2">{phase.subtitle}</div>
              </button>
            ))}

            {/* Quick Verified Fact Tile */}
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 flex flex-col justify-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Zero Data Loss Verified
              </div>
              <p className="text-[11px] text-emerald-900/80 mt-1 leading-relaxed">
                Exact row counts matched before &amp; after V001–V004 across candidates, jobs, applications, history, orgs, audit, wallet &amp; payments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Six Database Gaps Quick Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <h2 className="text-lg font-semibold text-[#0F172A]">Six Database-Related Gaps</h2>
            <p className="text-xs text-[#64748B]">Click any card to read the full 8-point plain-English explanation.</p>
          </div>
          <button
            onClick={() => onNavigate('gaps')}
            className="text-xs font-semibold text-[#1E3A5F] hover:underline inline-flex items-center gap-1"
          >
            Compare all 6 gaps <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DATABASE_GAPS.map((gap) => (
            <button
              key={gap.id}
              onClick={() => {
                onSelectGap(gap.id);
                onNavigate('gaps');
              }}
              className="text-left bg-white border border-[#E2E8F0] hover:border-[#1E3A5F]/60 hover:shadow-sm rounded-xl p-5 flex flex-col justify-between gap-3 transition-all"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs font-bold text-[#1E3A5F] bg-[#F1F5F9] px-2 py-0.5 rounded">
                      {gap.id}
                    </span>
                    <PriorityBadge priority={gap.priority} />
                  </div>
                  <StatusBadge status={gap.status} />
                </div>
                <h3 className="text-sm font-semibold text-[#0F172A] leading-snug">{gap.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">{gap.scorecardSolution}</p>
              </div>
              <div className="pt-2.5 border-t border-[#F1F5F9] flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <EnvBadge label="Isolated: PASS" tone="emerald" />
                  <ScopeBadge scope={gap.deploymentScope} />
                </div>
                <span className="text-[11px] font-medium text-[#1E3A5F] inline-flex items-center gap-1">
                  Details <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Teammate Ownership Note */}
      <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#F1F5F9] text-[#1E3A5F] shrink-0">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#0F172A]">Remaining 2 Platform Gaps (Other Team Members)</h3>
            <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
              <strong>GAP-04</strong> (OpenAPI 3.1 API Contract) and <strong>GAP-08</strong> (ADRs, KPI Goal Tree, AI Review Log &amp; Live Health) are outside database scope and are being worked on by teammates — names can be added in <code className="bg-[#F1F5F9] px-1 rounded text-[11px]">src/data/remediationData.ts</code>.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('safety')}
          className="text-xs font-semibold text-[#1E3A5F] border border-[#CBD5E1] rounded-lg px-3.5 py-2 hover:bg-[#F8FAFC] shrink-0"
        >
          View Full Scorecard
        </button>
      </section>
    </div>
  );
}
