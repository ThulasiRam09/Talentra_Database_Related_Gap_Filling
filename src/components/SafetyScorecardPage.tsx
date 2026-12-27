import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Database,
  FlaskConical,
  FolderGit2,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  DATABASE_GAPS,
  LATEST_VERIFICATION_SIGNALS,
  PENDING_APPROVALS,
  PGADMIN_COMPARISON,
  ROW_COUNT_PROOF,
  TEAM_OTHER_GAPS,
  TEST_SUITE_RESULTS,
} from '../data/remediationData';
import { EnvBadge, PriorityBadge, StatusBadge } from './StatusBadge';

export function SafetyScorecardPage() {
  const [showTeamGaps, setShowTeamGaps] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="space-y-8">
      {/* Header & Honest Verdict */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#162447]">Final Results</h1>
            <p className="text-sm text-slate-600">
              Honest summary of what passed in isolation, what is live on Talentra, and what still needs sign-off.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <EnvBadge label="Isolated: 6 / 6 PASS" tone="teal" />
            <EnvBadge label="Live: 2 Complete · 4 Partial" tone="purple" />
          </div>
        </div>

        {/* Clean Operational Signals Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {LATEST_VERIFICATION_SIGNALS.map((sig) => {
            const tone =
              sig.tone === 'sky' ? 'navy' : sig.tone;
            return (
              <div
                key={sig.label}
                className="bg-white border border-slate-200/80 rounded-2xl p-3.5 shadow-xs space-y-1.5"
              >
                <div className="text-[11px] font-medium text-slate-500 leading-snug">{sig.label}</div>
                <EnvBadge label={sig.value} tone={tone} />
                <div className="text-[10px] text-slate-500 leading-snug">{sig.note}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Database Safety — 4 Simple Cards */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-[#162447]">Database Safety</h2>
          <p className="text-xs text-slate-500 mt-0.5">How existing records stayed safe throughout all five phases.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-teal-200/80 rounded-2xl p-5 shadow-xs space-y-2">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#162447]">Records Preserved</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Verified <strong>0 row delta</strong> across all 8 audited live tables (~22.06M estimated rows untouched).
            </p>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-2">
            <div className="w-9 h-9 rounded-xl bg-[#162447]/8 text-[#162447] flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#162447]">Rules Only</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Functions, triggers, views, and grants update database logic without rewriting stored rows.
            </p>
          </div>

          <div className="bg-white border border-violet-200/80 rounded-2xl p-5 shadow-xs space-y-2">
            <div className="w-9 h-9 rounded-xl bg-violet-50 text-[#7C3AED] flex items-center justify-center">
              <FlaskConical className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#162447]">Staged in Isolation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              V005–V008, backup/restore (2.28s / 28.02s), and rollback R008→R001 ran in temp databases only.
            </p>
          </div>

          <div className="bg-white border border-amber-200/80 rounded-2xl p-5 shadow-xs space-y-2">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#162447]">Approval Required</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Only V001–V004 are live today. V005–V008 wait for DB Owner sign-off (<strong>A1</strong>).
            </p>
          </div>
        </div>

        {/* Where to Verify Table */}
        <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-2 flex-wrap">
            <h3 className="text-sm font-bold text-[#162447]">Where to Verify Changes (pgAdmin vs. Repository)</h3>
            <button
              type="button"
              onClick={() => setShowDetails((v) => !v)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C3AED] hover:underline"
            >
              {showDetails ? 'Hide raw counts & test suites' : 'View row counts & 8 test suites (104/104)'}
              {showDetails ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200/70 text-slate-500">
                  <th className="py-2.5 px-4 font-semibold">Gap</th>
                  <th className="py-2.5 px-4 font-semibold">What Changes</th>
                  <th className="py-2.5 px-4 font-semibold">Where to Check</th>
                  <th className="py-2.5 px-4 font-semibold">Location</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PGADMIN_COMPARISON.map((row) => (
                  <tr key={row.gapId} className="hover:bg-slate-50/50">
                    <td className="py-3 px-4 font-mono font-bold text-[#162447] whitespace-nowrap">{row.gapId}</td>
                    <td className="py-3 px-4 text-slate-700">{row.whatChanges}</td>
                    <td className="py-3 px-4 text-slate-500">{row.whereToVerify}</td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#162447]">
                        {row.visibleIn === 'Repository' ? (
                          <FolderGit2 className="w-3 h-3 text-[#7C3AED]" />
                        ) : (
                          <Database className="w-3 h-3 text-[#0D9488]" />
                        )}
                        {row.visibleIn}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {showDetails && (
            <div className="border-t border-slate-200/70 bg-slate-50/60 p-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-4 py-2.5 border-b border-slate-100 text-xs font-bold text-[#162447] flex justify-between">
                  <span>Live Record Counts (V001–V004)</span>
                  <span className="text-[#0D9488]">0 delta</span>
                </div>
                <table className="w-full text-left text-[11px]">
                  <tbody className="divide-y divide-slate-100">
                    {ROW_COUNT_PROOF.map((r) => (
                      <tr key={r.table}>
                        <td className="py-2 px-4 font-mono text-slate-700">{r.table}</td>
                        <td className="py-2 px-4 font-mono text-right font-semibold text-[#162447]">{r.postCount}</td>
                        <td className="py-2 px-4 font-mono text-right text-[#0D9488] font-bold">{r.delta}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-4 py-2.5 border-b border-slate-100 text-xs font-bold text-[#162447] flex justify-between">
                  <span>All 8 Automated Suites (Isolation)</span>
                  <span className="text-[#0D9488]">104 / 104 PASS</span>
                </div>
                <table className="w-full text-left text-[11px]">
                  <tbody className="divide-y divide-slate-100">
                    {TEST_SUITE_RESULTS.map((s) => (
                      <tr key={s.suite}>
                        <td className="py-2 px-4">
                          <div className="font-mono text-[#162447]">{s.suite}</div>
                          <div className="text-[10px] text-slate-400">{s.label}</div>
                        </td>
                        <td className="py-2 px-4 font-mono text-right font-semibold text-[#0D9488] whitespace-nowrap">
                          {s.phaseE}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Final Six-Gap Scorecard */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#162447]">Six-Gap Scorecard</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              2 Complete (GAP-01, GAP-06) · 4 Partial pending live rollout &amp; CI · 6/6 PASS in isolation.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs text-slate-600 font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={showTeamGaps}
              onChange={(e) => setShowTeamGaps(e.target.checked)}
              className="rounded border-slate-300 accent-[#7C3AED]"
            />
            <Users className="w-3.5 h-3.5 text-[#7C3AED]" />
            Show teammate gaps (GAP-04, GAP-08)
          </label>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200/70 text-slate-500">
                  <th className="py-3 px-4 font-semibold">Gap</th>
                  <th className="py-3 px-4 font-semibold">Summary</th>
                  <th className="py-3 px-4 font-semibold">Isolated</th>
                  <th className="py-3 px-4 font-semibold">Live Status</th>
                  <th className="py-3 px-4 font-semibold">Next Step</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DATABASE_GAPS.map((g) => (
                  <tr key={g.id} className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-4 align-top whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-bold text-[#162447]">{g.id}</span>
                        <PriorityBadge priority={g.priority} />
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{g.title}</div>
                    </td>
                    <td className="py-3.5 px-4 align-top text-slate-700 min-w-[230px]">{g.simpleImpact}</td>
                    <td className="py-3.5 px-4 align-top">
                      <EnvBadge label="PASS" tone="teal" />
                    </td>
                    <td className="py-3.5 px-4 align-top">
                      <StatusBadge status={g.status} />
                    </td>
                    <td className="py-3.5 px-4 align-top text-slate-600 min-w-[200px]">{g.remainingWork[0]}</td>
                  </tr>
                ))}

                {showTeamGaps &&
                  TEAM_OTHER_GAPS.map((tg) => (
                    <tr key={tg.id} className="bg-slate-50/50">
                      <td className="py-3.5 px-4 align-top whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-slate-500">{tg.id}</span>
                          <PriorityBadge priority={tg.priority} />
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top text-slate-500">{tg.topic}</td>
                      <td className="py-3.5 px-4 align-top">
                        <EnvBadge label="Team" tone="slate" />
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <StatusBadge status={tg.status} />
                      </td>
                      <td className="py-3.5 px-4 align-top text-slate-500">{tg.owner}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pending Approvals A1–A8 */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-[#162447]">Pending Approvals (A1–A8)</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Required stakeholder sign-offs before live deployment and full project closure.
          </p>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200/70 text-slate-500">
                  <th className="py-3 px-4 font-semibold">ID</th>
                  <th className="py-3 px-4 font-semibold">Action Needed</th>
                  <th className="py-3 px-4 font-semibold">Owner</th>
                  <th className="py-3 px-4 font-semibold">Gaps</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PENDING_APPROVALS.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/50">
                    <td className="py-3 px-4 font-mono font-bold text-[#7C3AED] whitespace-nowrap">{a.id}</td>
                    <td className="py-3 px-4 text-slate-700 min-w-[260px]">{a.decision}</td>
                    <td className="py-3 px-4 font-semibold text-[#162447] whitespace-nowrap">{a.owner}</td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">{a.gaps}</td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <EnvBadge label={a.status} tone="amber" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
