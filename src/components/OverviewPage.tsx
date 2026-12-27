import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FlaskConical,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  DATABASE_GAPS,
  PENDING_APPROVALS,
  REMEDIATION_PHASES,
  TEAM_OTHER_GAPS,
} from '../data/remediationData';
import { EnvBadge } from './StatusBadge';

interface OverviewPageProps {
  onNavigate: (tab: string) => void;
  onSelectPhase: (phaseId: 'A' | 'B' | 'C' | 'D' | 'E') => void;
}

export function OverviewPage({ onNavigate, onSelectPhase }: OverviewPageProps) {
  const completedCount = DATABASE_GAPS.filter((g) => g.status === 'Completed').length;
  const partialCount = DATABASE_GAPS.filter((g) => g.status === 'Partial').length;
  const totalWithTeam = DATABASE_GAPS.length + TEAM_OTHER_GAPS.length;

  return (
    <div className="space-y-8">
      {/* Clean Page Title */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7C3AED] bg-violet-50 border border-violet-200 px-3 py-1 rounded-full">
            <Sparkles className="w-3 h-3" /> Project Progress Summary
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#162447]">
            Database Remediation Overview
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Simple summary of all 6 PostgreSQL database gaps across Phases A–E — clearly separating what is tested in isolation from what is live on Talentra.
          </p>
        </div>

        <button
          onClick={() => onNavigate('gaps')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#162447] hover:bg-[#23355E] text-white text-xs font-semibold transition-colors shrink-0 self-start md:self-auto"
        >
          Explore 6 Gaps <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* 5 Summary Cards */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-[#162447]/8 text-[#162447] flex items-center justify-center">
            <Layers className="w-4 h-4" />
          </div>
          <div className="text-3xl font-extrabold text-[#162447]">6</div>
          <div className="text-xs font-semibold text-slate-800">Database Gaps</div>
          <div className="text-[11px] text-slate-500">{completedCount} Complete &middot; {partialCount} Partial live</div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-violet-50 text-[#7C3AED] flex items-center justify-center">
            <Database className="w-4 h-4" />
          </div>
          <div className="text-3xl font-extrabold text-[#162447]">5</div>
          <div className="text-xs font-semibold text-slate-800">Phases (A–E)</div>
          <div className="text-[11px] text-slate-500">Audit to final verification</div>
        </div>

        <div className="bg-white border border-teal-200/80 rounded-2xl p-5 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center">
            <FlaskConical className="w-4 h-4" />
          </div>
          <div className="text-3xl font-extrabold text-[#0D9488]">104/104</div>
          <div className="text-xs font-semibold text-slate-800">Isolated Tests</div>
          <div className="text-[11px] text-slate-500">8 suites passed &middot; ZERO_DRIFT</div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#162447]">V1–V4</div>
          <div className="text-xs font-semibold text-slate-800">Live Migrations</div>
          <div className="text-[11px] text-slate-500">V005–V008 staged safely</div>
        </div>

        <div className="bg-white border border-violet-200/80 rounded-2xl p-5 shadow-xs space-y-2 col-span-2 md:col-span-1">
          <div className="w-9 h-9 rounded-xl bg-violet-50 text-[#7C3AED] flex items-center justify-center">
            <ClipboardCheck className="w-4 h-4" />
          </div>
          <div className="text-3xl font-extrabold text-[#7C3AED]">{PENDING_APPROVALS.length}</div>
          <div className="text-xs font-semibold text-slate-800">Pending Approvals</div>
          <div className="text-[11px] text-slate-500">A1–A8 sign-offs needed</div>
        </div>
      </section>

      {/* Visual Split: Isolated Verification vs Live Deployment */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-teal-200/90 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center">
                <FlaskConical className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#162447]">Isolated Test Environment</h2>
                <p className="text-xs text-slate-500">Disposable database copies only</p>
              </div>
            </div>
            <EnvBadge label="6 / 6 PASS" tone="teal" />
          </div>
          <ul className="space-y-2.5 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
              <span>Migrations <strong>V001–V008</strong> applied, rolled back (<strong>R008→R001</strong>), and re-applied twice.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
              <span><strong>104 / 104 tests passed</strong> across 8 suites (privacy, rules, concurrency, DQ, perf).</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
              <span><strong>ZERO_DRIFT</strong> dictionary check (276 tables, 3,329 columns, 100% commented).</span>
            </li>
          </ul>
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
            <EnvBadge label="Windows Clean Install: PASS" tone="teal" />
            <EnvBadge label="Backup & Restore: PASS" tone="teal" />
          </div>
        </div>

        <div className="bg-white border border-violet-200/90 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-violet-50 text-[#7C3AED] flex items-center justify-center">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#162447]">Live Talentra Database</h2>
                <p className="text-xs text-slate-500">PostgreSQL 18.7 &middot; ~22.06M rows</p>
              </div>
            </div>
            <EnvBadge label="2 Complete · 4 Partial" tone="purple" />
          </div>
          <ul className="space-y-2.5 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
              <span><strong>V001–V004</strong> are live (11 function fixes, view security &amp; least privilege).</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
              <span><strong>0 row delta</strong> verified read-only across all 8 audited live tables.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">!</span>
              <span><strong>V005–V008</strong> are staged and waiting for approval <strong>A1</strong> before going live.</span>
            </li>
          </ul>
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
            <EnvBadge label="Linux / macOS: Untested" tone="slate" />
            <EnvBadge label="GitHub CI: Pending (A7)" tone="amber" />
            <EnvBadge label="OLAP Recon: Drift Detected" tone="rose" />
          </div>
        </div>
      </section>

      {/* Clean Progress Bar & 5 Connected Phases Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs flex flex-col justify-between gap-5">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-[#162447]">Platform Gap Progress</h2>
            <p className="text-xs text-slate-500">Out of 8 total gaps (6 database + 2 handled by teammates).</p>
          </div>

          <div className="space-y-3">
            <div className="h-4 rounded-full bg-slate-100 overflow-hidden flex p-0.5 gap-0.5">
              <div
                className="h-full rounded-l-full bg-[#0D9488]"
                style={{ width: `${(completedCount / totalWithTeam) * 100}%` }}
                title={`${completedCount} Complete`}
              />
              <div
                className="h-full bg-[#7C3AED]"
                style={{ width: `${(partialCount / totalWithTeam) * 100}%` }}
                title={`${partialCount} Partial`}
              />
              <div
                className="h-full rounded-r-full bg-slate-300"
                style={{ width: `${(TEAM_OTHER_GAPS.length / totalWithTeam) * 100}%` }}
                title={`${TEAM_OTHER_GAPS.length} Teammate Scope`}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs pt-1">
              <div className="rounded-xl bg-teal-50/70 border border-teal-100 p-2.5 text-center">
                <div className="text-lg font-extrabold text-[#0D9488]">{completedCount}</div>
                <div className="text-[11px] font-medium text-teal-900">Complete</div>
              </div>
              <div className="rounded-xl bg-violet-50/70 border border-violet-100 p-2.5 text-center">
                <div className="text-lg font-extrabold text-[#7C3AED]">{partialCount}</div>
                <div className="text-[11px] font-medium text-violet-900">Partial</div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-center">
                <div className="text-lg font-extrabold text-slate-600">{TEAM_OTHER_GAPS.length}</div>
                <div className="text-[11px] font-medium text-slate-600">Teammates</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#162447]">Five Phases at a Glance</h2>
              <p className="text-xs text-slate-500">Click any phase to open its simple summary.</p>
            </div>
            <button
              onClick={() => onNavigate('phases')}
              className="text-xs font-semibold text-[#7C3AED] hover:underline inline-flex items-center gap-1"
            >
              Open timeline <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {REMEDIATION_PHASES.map((phase) => (
              <button
                key={phase.id}
                onClick={() => {
                  onSelectPhase(phase.id);
                  onNavigate('phases');
                }}
                className="text-left rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-[#7C3AED]/50 p-3 transition-all group"
              >
                <div className="w-7 h-7 rounded-lg bg-[#162447] group-hover:bg-[#7C3AED] text-white font-bold text-xs flex items-center justify-center transition-colors">
                  {phase.id}
                </div>
                <div className="text-xs font-bold text-[#162447] mt-2 leading-tight">{phase.title}</div>
                <div className="text-[10px] text-slate-500 mt-1">
                  {phase.status === 'Completed' ? 'Complete' : 'Partial'}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Safety Callout */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#162447]">Existing Records Stayed Safe</h3>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              PostgreSQL rules can be upgraded without changing existing rows. All risky tests and staged migrations ran in isolated temporary databases.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('results')}
          className="text-xs font-semibold text-[#162447] border border-slate-300 rounded-xl px-4 py-2 hover:bg-slate-50 shrink-0 self-start sm:self-auto"
        >
          View Final Results
        </button>
      </section>
    </div>
  );
}
