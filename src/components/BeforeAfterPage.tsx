import { ArrowRight } from 'lucide-react';
import { BEFORE_AFTER_CARDS } from '../data/remediationData';
import { ScopeBadge, StatusBadge } from './StatusBadge';

export function BeforeAfterPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A]">Before vs After Comparisons</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Side-by-side summary of real findings across all six database focus areas — showing exact <strong>Before → Fix → After</strong> linked to GAP IDs and phases.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {BEFORE_AFTER_CARDS.map((card) => (
          <article key={card.id} className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-base font-bold text-[#0F172A]">{card.area}</h2>
                <span className="font-mono text-xs font-bold text-[#1E3A5F] bg-[#F1F5F9] px-2 py-0.5 rounded">
                  {card.gapId}
                </span>
                <span className="text-xs text-[#64748B]">{card.phase}</span>
              </div>
              <div className="flex items-center gap-2">
                <ScopeBadge scope={card.deploymentLabel} />
                <StatusBadge status={card.status} />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-11 gap-3 items-stretch text-xs leading-relaxed">
              <div className="lg:col-span-3 rounded-xl bg-rose-50/50 border border-rose-200/80 p-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700 mb-1.5">Before</div>
                <p className="text-[#334155]">{card.before}</p>
              </div>

              <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-[#94A3B8]">
                <ArrowRight className="w-5 h-5" />
              </div>

              <div className="lg:col-span-3 rounded-xl bg-[#F8FAFC] border border-[#1E3A5F]/20 p-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A5F] mb-1.5">Fix Applied</div>
                <p className="text-[#0F172A]">{card.fix}</p>
              </div>

              <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-[#94A3B8]">
                <ArrowRight className="w-5 h-5" />
              </div>

              <div className="lg:col-span-3 rounded-xl bg-emerald-50/50 border border-emerald-200/80 p-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-1.5">After</div>
                <p className="text-[#0F172A]">{card.after}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
