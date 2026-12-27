import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Database,
  RefreshCw,
  ShieldCheck,
  TestTube2,
  Users,
} from 'lucide-react';
import {
  DATABASE_GAPS,
  PENDING_APPROVALS,
  ROW_COUNT_PROOF,
  SAFETY_CATEGORIES,
  TEAM_OTHER_GAPS,
  TEST_SUITE_RESULTS,
  UNVERIFIED_AND_OPEN_ITEMS,
} from '../data/remediationData';
import { EnvBadge, PriorityBadge, StatusBadge } from './StatusBadge';
import { TermTooltip } from './TermTooltip';

export function SafetyScorecardPage() {
  const [showTeamGaps, setShowTeamGaps] = useState(true);

  return (
    <div className="space-y-10">
      {/* DATABASE SAFETY */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-[#0F172A]">Database Safety &amp; Final Scorecard</h1>
            <p className="text-sm text-[#64748B] mt-1">
              Transparent proof of what touched live <strong>Talentra</strong>, what ran only in isolated test databases, and what remains pending or unverified.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Public Dashboard Never Connects to PostgreSQL
          </span>
        </div>

        {/* 3 Change Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {SAFETY_CATEGORIES.map((cat) => (
            <div key={cat.category} className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-sm font-semibold text-[#0F172A] leading-snug">{cat.category}</h2>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0 ${
                    cat.status === 'Verified'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}
                >
                  {cat.status}
                </span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#475569] leading-relaxed">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 border-t border-[#F1F5F9] text-[11px] font-medium text-[#1E3A5F]">
                {cat.touchedLiveDb}
              </div>
            </div>
          ))}
        </div>

        {/* Exact Row Count Proof */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#1E3A5F]" />
              <h2 className="text-base font-semibold text-[#0F172A]">
                Verified Live Record Counts (Before vs After V001–V004)
              </h2>
            </div>
            <span className="text-xs text-emerald-700 font-semibold">Zero delta across all 8 audited tables</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#475569]">
                  <th className="py-2.5 px-4 font-semibold">Table</th>
                  <th className="py-2.5 px-4 font-semibold">Scope</th>
                  <th className="py-2.5 px-4 font-semibold text-right">Pre-Apply Exact</th>
                  <th className="py-2.5 px-4 font-semibold text-right">Post-Apply Exact</th>
                  <th className="py-2.5 px-4 font-semibold text-right">Delta</th>
                  <th className="py-2.5 px-4 font-semibold">Checked In</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {ROW_COUNT_PROOF.map((r) => (
                  <tr key={r.table} className="hover:bg-[#FAFBFD]">
                    <td className="py-2.5 px-4 font-mono text-[#0F172A]">{r.table}</td>
                    <td className="py-2.5 px-4 text-[#64748B] font-mono text-[11px]">{r.filter}</td>
                    <td className="py-2.5 px-4 font-mono text-right text-[#334155]">{r.preCount}</td>
                    <td className="py-2.5 px-4 font-mono text-right text-[#0F172A] font-semibold">{r.postCount}</td>
                    <td className="py-2.5 px-4 font-mono text-right text-emerald-700 font-bold">{r.delta}</td>
                    <td className="py-2.5 px-4 text-[#64748B]">{r.checkedIn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Backup, Rollback & Suite Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-3 text-xs leading-relaxed">
            <div className="flex items-center gap-2 text-[#1E3A5F]">
              <RefreshCw className="w-4 h-4" />
              <h2 className="text-base font-semibold text-[#0F172A]">Backup, Restore &amp; Rollback Proof</h2>
            </div>
            <ul className="space-y-2 text-[#334155]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Isolated <TermTooltip termKey="pg_dump / pg_restore">pg_dump &amp; pg_restore</TermTooltip> drill:</strong>{' '}
                  Restored the expanded golden dataset identically (<code className="bg-[#F1F5F9] px-1 rounded">users=12, orgs=4, apps=2, gigs=2, invs=1, migs=8</code>) in <strong>2.28s dump / 28.02s restore RTO</strong> on a fresh temporary DB.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Full reverse rollback verified:</strong> Ran <code className="bg-[#F1F5F9] px-1 rounded">R008 → R001</code> confirming clean teardown (<code className="bg-[#F1F5F9] px-1 rounded">NONE|NONE|0|0|0</code>: no migration/quarantine tables, 0 comments, 0 FORCE RLS, 0 custom triggers).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong><TermTooltip termKey="Idempotent Migration">Idempotent</TermTooltip> re-apply verified:</strong> Re-ran <code className="bg-[#F1F5F9] px-1 rounded">V001 → V008</code> twice cleanly restoring all 8 migration records; temporary test DBs auto-dropped afterward.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Portability &amp; CI status:</strong> Windows 11 clean install <strong>PASS</strong> · Linux/macOS <strong>Untested</strong> · GitHub Actions remote run <strong>Pending (A7)</strong>.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-[#E2E8F0] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <TestTube2 className="w-4 h-4 text-[#0F766E]" />
                <h2 className="text-sm font-semibold text-[#0F172A]">All 8 Automated Suites (Phase C → E)</h2>
              </div>
              <span className="font-mono text-xs font-bold text-emerald-700">104 / 104 PASS</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#475569]">
                    <th className="py-2 px-3 font-semibold">Suite</th>
                    <th className="py-2 px-3 font-semibold">Phase C</th>
                    <th className="py-2 px-3 font-semibold">Phase E (V001–V008)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {TEST_SUITE_RESULTS.map((s) => (
                    <tr key={s.suite}>
                      <td className="py-2 px-3">
                        <div className="font-mono text-[#0F172A]">{s.suite}</div>
                        <div className="text-[10px] text-[#64748B]">{s.label}</div>
                      </td>
                      <td className="py-2 px-3 font-mono text-[#475569]">{s.phaseC}</td>
                      <td className="py-2 px-3 font-mono font-semibold text-emerald-700">{s.phaseE}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL GAP SCORECARD */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#0F172A]">Evidence-Based Final Gap Scorecard</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Every status badge matches actual completed and verified work — staged items stay <strong>Partial</strong> until approved live.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs text-[#334155] font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={showTeamGaps}
              onChange={(e) => setShowTeamGaps(e.target.checked)}
              className="rounded border-[#CBD5E1] accent-[#1E3A5F]"
            />
            <Users className="w-3.5 h-3.5 text-[#1E3A5F]" />
            Show 2 teammate gaps (GAP-04, GAP-08)
          </label>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#475569]">
                  <th className="py-3 px-4 font-semibold">Gap ID</th>
                  <th className="py-3 px-4 font-semibold">Original Issue</th>
                  <th className="py-3 px-4 font-semibold">Implemented Solution</th>
                  <th className="py-3 px-4 font-semibold">Phase</th>
                  <th className="py-3 px-4 font-semibold">Verification Evidence</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold">Remaining Work</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {DATABASE_GAPS.map((g) => (
                  <tr key={g.id} className="hover:bg-[#FAFBFD]">
                    <td className="py-3.5 px-4 align-top">
                      <div className="flex flex-col gap-1 items-start">
                        <span className="font-mono font-bold text-[#1E3A5F] bg-[#F1F5F9] px-2 py-0.5 rounded">
                          {g.id}
                        </span>
                        <PriorityBadge priority={g.priority} />
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top text-[#334155] min-w-[180px]">{g.scorecardIssue}</td>
                    <td className="py-3.5 px-4 align-top text-[#0F172A] min-w-[190px]">{g.scorecardSolution}</td>
                    <td className="py-3.5 px-4 align-top font-mono text-[11px] text-[#475569] whitespace-nowrap">
                      {g.phases.map((p) => p.replace('Phase ', '')).join(', ')}
                    </td>
                    <td className="py-3.5 px-4 align-top text-[#475569] min-w-[180px]">{g.evidence[0]}</td>
                    <td className="py-3.5 px-4 align-top">
                      <div className="flex flex-col gap-1 items-start">
                        <EnvBadge label="Isolated: PASS" tone="emerald" />
                        <StatusBadge status={g.status} />
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top text-[#475569] min-w-[200px]">
                      {g.remainingWork[0]}
                    </td>
                  </tr>
                ))}

                {showTeamGaps &&
                  TEAM_OTHER_GAPS.map((tg) => (
                    <tr key={tg.id} className="bg-[#FAFBFD]/60 hover:bg-[#F8FAFC]">
                      <td className="py-3.5 px-4 align-top">
                        <div className="flex flex-col gap-1 items-start">
                          <span className="font-mono font-bold text-[#475569] bg-[#E2E8F0]/70 px-2 py-0.5 rounded">
                            {tg.id}
                          </span>
                          <PriorityBadge priority={tg.priority} />
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top text-[#64748B]">{tg.topic}</td>
                      <td className="py-3.5 px-4 align-top text-[#64748B] italic">Handled by another team member</td>
                      <td className="py-3.5 px-4 align-top font-mono text-[11px] text-[#64748B]">Team</td>
                      <td className="py-3.5 px-4 align-top text-[#64748B]">Pending teammate submission</td>
                      <td className="py-3.5 px-4 align-top">
                        <StatusBadge status={tg.status} />
                      </td>
                      <td className="py-3.5 px-4 align-top text-[#64748B]">{tg.owner}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* PENDING APPROVALS A1–A8 */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A]">Pending Approvals Required for 6/6 Live Closure (A1–A8)</h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Engineering verification passed 6/6 in isolation. These approvals are required before marking live Talentra 6/6 PASS.
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#475569]">
                  <th className="py-3 px-4 font-semibold">ID</th>
                  <th className="py-3 px-4 font-semibold">Decision / Action Needed</th>
                  <th className="py-3 px-4 font-semibold">Owner</th>
                  <th className="py-3 px-4 font-semibold">Gaps</th>
                  <th className="py-3 px-4 font-semibold">Current Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {PENDING_APPROVALS.map((a) => (
                  <tr key={a.id} className="hover:bg-[#FAFBFD]">
                    <td className="py-3 px-4 align-top font-mono font-bold text-[#1E3A5F]">
                      <span className="bg-[#F1F5F9] px-2 py-0.5 rounded">{a.id}</span>
                    </td>
                    <td className="py-3 px-4 align-top text-[#0F172A] min-w-[260px]">{a.decision}</td>
                    <td className="py-3 px-4 align-top font-medium text-[#334155] whitespace-nowrap">{a.owner}</td>
                    <td className="py-3 px-4 align-top font-mono text-[11px] text-[#475569] whitespace-nowrap">{a.gaps}</td>
                    <td className="py-3 px-4 align-top">
                      <EnvBadge label={a.status} tone="amber" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* HONEST DISCLOSURE: UNVERIFIED & OPEN ITEMS */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-violet-600" />
          <h2 className="text-base font-semibold text-[#0F172A]">
            Unverified Claims &amp; Targeted-Repair Notes
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {UNVERIFIED_AND_OPEN_ITEMS.map((item) => (
            <div key={item.id} className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-mono font-bold text-[#334155] bg-[#F1F5F9] px-2 py-0.5 rounded">
                  {item.id}
                </span>
                <StatusBadge status={item.badge} />
              </div>
              <h3 className="text-sm font-semibold text-[#0F172A]">{item.title}</h3>
              <p className="text-[#475569] leading-relaxed">{item.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
