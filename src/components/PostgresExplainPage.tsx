import { AlertTriangle, Database, FolderGit2, Layers, ShieldCheck } from 'lucide-react';
import { PGADMIN_COMPARISON, VERIFIED_RULE_EXAMPLES } from '../data/remediationData';
import { TermTooltip } from './TermTooltip';

export function PostgresExplainPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A]">
          How Were the Gaps Fixed Without Changing Existing Records?
        </h1>
        <p className="text-sm text-[#64748B] mt-1 max-w-3xl leading-relaxed">
          PostgreSQL stores <strong>two separate things</strong> inside your database: your{' '}
          <strong>stored data (rows)</strong> and your <strong>rules &amp; metadata</strong> (functions, triggers,
          views, permissions, and RLS policies). Most of our fixes upgraded the rules — not the rows.
        </p>
      </div>

      {/* Visual 2-Layer Explanation */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-emerald-200 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#0F172A]">Layer 1: Stored Records (Rows)</h2>
              <span className="text-[11px] font-semibold text-emerald-700">~22.06M rows — PRESERVED (0 delta)</span>
            </div>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed">
            Candidate profiles, job postings, applications, application history, organisations, audit logs, and payment
            records live here. No <code className="bg-[#F1F5F9] px-1 rounded">DELETE</code>,{' '}
            <code className="bg-[#F1F5F9] px-1 rounded">TRUNCATE</code>, or bulk row rewrites were executed on{' '}
            <strong>Talentra</strong>.
          </p>
        </div>

        <div className="bg-white border border-[#1E3A5F]/30 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#F1F5F9] text-[#1E3A5F]">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#0F172A]">Layer 2: Database Rules &amp; Tooling</h2>
              <span className="text-[11px] font-semibold text-[#1E3A5F]">Functions · Triggers · Views · RLS · Tests</span>
            </div>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed">
            <TermTooltip termKey="PL/pgSQL">PL/pgSQL functions</TermTooltip>,{' '}
            <TermTooltip termKey="Trigger">triggers</TermTooltip>,{' '}
            <TermTooltip termKey="security_invoker">view options</TermTooltip>,{' '}
            <TermTooltip termKey="RLS">RLS policies</TermTooltip>, and access grants define how future reads &amp;
            writes behave — updating them keeps existing rows completely untouched.
          </p>
        </div>
      </section>

      {/* Required Comparison Table */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-[#E2E8F0]">
          <h2 className="text-base font-semibold text-[#0F172A]">
            What Changed &amp; Where Can Your Mentor Verify It?
          </h2>
          <p className="text-xs text-[#64748B] mt-1">
            Some improvements are visible directly inside <strong>pgAdmin 4</strong>; others live in{' '}
            <strong>repository scripts, reports &amp; staged migrations</strong>.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#475569]">
                <th className="py-3 px-4 font-semibold">Gap</th>
                <th className="py-3 px-4 font-semibold">What changes</th>
                <th className="py-3 px-4 font-semibold">Where to verify</th>
                <th className="py-3 px-4 font-semibold">pgAdmin vs Repository</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {PGADMIN_COMPARISON.map((row) => (
                <tr key={row.gapId} className="hover:bg-[#FAFBFD]">
                  <td className="py-3.5 px-4 align-top">
                    <span className="font-mono font-bold text-[#1E3A5F] bg-[#F1F5F9] px-2 py-0.5 rounded">
                      {row.gapId}
                    </span>
                    <div className="text-[11px] text-[#64748B] mt-1">{row.topic}</div>
                  </td>
                  <td className="py-3.5 px-4 align-top text-[#0F172A] font-medium">{row.whatChanges}</td>
                  <td className="py-3.5 px-4 align-top text-[#475569]">{row.whereToVerify}</td>
                  <td className="py-3.5 px-4 align-top space-y-1">
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F1F5F9] text-[#1E3A5F]">
                      {row.visibleIn === 'Repository' ? (
                        <FolderGit2 className="w-3 h-3" />
                      ) : (
                        <Database className="w-3 h-3" />
                      )}
                      {row.visibleIn}
                    </span>
                    <p className="text-[11px] text-[#64748B] leading-relaxed max-w-sm">{row.detail}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Verified Examples */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#0F172A]">Real Project Examples (Before → After)</h2>
          <p className="text-xs text-[#64748B]">
            All three examples below are backed by actual Phase A–E test and catalog evidence — not hypothetical mockups.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {VERIFIED_RULE_EXAMPLES.map((ex) => (
            <div key={ex.id} className="bg-white border border-[#E2E8F0] rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="w-3 h-3" /> {ex.label}
                  </span>
                  <span className="font-mono text-[11px] text-[#64748B]">{ex.gapId} · {ex.phase}</span>
                </div>
                <h3 className="text-sm font-semibold text-[#0F172A]">{ex.title}</h3>

                <div className="space-y-2 text-xs leading-relaxed">
                  <div className="rounded-lg bg-rose-50/50 border border-rose-200/70 p-3">
                    <span className="block text-[10px] font-bold uppercase text-rose-700 mb-0.5">Before</span>
                    <span className="text-[#334155]">{ex.before}</span>
                  </div>
                  <div className="rounded-lg bg-emerald-50/50 border border-emerald-200/70 p-3">
                    <span className="block text-[10px] font-bold uppercase text-emerald-700 mb-0.5">After</span>
                    <span className="text-[#0F172A]">{ex.after}</span>
                  </div>
                  <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                    <span className="block text-[10px] font-bold uppercase text-[#1E3A5F] mb-0.5">Existing records</span>
                    <span className="text-[#475569]">{ex.existingRecords}</span>
                  </div>
                </div>
              </div>

              <div className="text-[10px] font-mono text-[#64748B] pt-2 border-t border-[#F1F5F9]">
                Proof: {ex.proofRef}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Crucial Concept Callout */}
      <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6 flex items-start gap-4">
        <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="space-y-2 text-xs sm:text-sm leading-relaxed text-amber-950">
          <h2 className="text-base font-semibold text-amber-950">
            Why Unchanged Record Counts Alone Cannot Prove Data Integrity
          </h2>
          <p>
            Matching row counts (e.g., <strong>5,000,076</strong> applications before and after) only proves we did not
            accidentally drop or duplicate rows during a migration. It does <strong>not</strong> prove that the data is
            accurate, private, or obeying business rules.
          </p>
          <p>
            For example, our read-only Phase A audit found that <code className="bg-amber-100/80 px-1 rounded">analytics.agg_hiring_funnel_daily</code> had{' '}
            <strong>2.6 million rows</strong>, yet <code className="bg-amber-100/80 px-1 rounded">SUM(jobs_opened_cnt)</code> equaled only{' '}
            <strong>3</strong> compared to <strong>127,089</strong> real jobs (<code className="bg-amber-100/80 px-1 rounded">ISS-022</code>)!
            That is why we paired row-count checks with{' '}
            <TermTooltip termKey="SQLSTATE 23514">constraint tests</TermTooltip>, RLS isolation tests, transition checks,
            concurrency races, and 6-dimension data-quality tests.
          </p>
        </div>
      </section>
    </div>
  );
}
