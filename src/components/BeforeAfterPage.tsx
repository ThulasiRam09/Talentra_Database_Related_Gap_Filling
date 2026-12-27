import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { BEFORE_AFTER_CARDS } from '../data/remediationData';
import { EnvBadge, ScopeBadge, StatusBadge } from './StatusBadge';

export function BeforeAfterPage() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#162447]">Before &amp; After</h1>
        <p className="text-sm text-slate-600">
          Simple visual comparisons showing what improved in each area — backed by actual verification evidence.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {BEFORE_AFTER_CARDS.map((card) => {
          const expanded = openId === card.id;
          return (
            <article
              key={card.id}
              className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4"
            >
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="text-base font-bold text-[#162447]">{card.area}</h2>
                  <span className="font-mono text-[11px] font-bold text-[#162447] bg-[#162447]/6 px-2.5 py-0.5 rounded-full">
                    {card.gapId}
                  </span>
                  <span className="text-xs text-slate-400">{card.phase}</span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <ScopeBadge scope={card.deploymentLabel} />
                  <StatusBadge status={card.status} />
                </div>
              </div>

              {/* Clean 3-Step Visual Strip */}
              <div className="grid grid-cols-1 lg:grid-cols-11 gap-3 items-stretch text-sm leading-relaxed">
                <div className="lg:col-span-3 rounded-2xl bg-rose-50/55 border border-rose-100 p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700 mb-1.5">Before</div>
                  <p className="text-slate-700 text-xs sm:text-[13px]">{card.simpleBefore}</p>
                </div>

                <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-slate-300">
                  <ArrowRight className="w-5 h-5" />
                </div>

                <div className="lg:col-span-3 rounded-2xl bg-violet-50/55 border border-violet-100 p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#7C3AED] mb-1.5">Fix</div>
                  <p className="text-slate-800 text-xs sm:text-[13px]">{card.simpleFix}</p>
                </div>

                <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-slate-300">
                  <ArrowRight className="w-5 h-5" />
                </div>

                <div className="lg:col-span-3 rounded-2xl bg-teal-50/60 border border-teal-100 p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#0D9488] mb-1.5">After</div>
                  <p className="text-[#162447] font-medium text-xs sm:text-[13px]">{card.simpleAfter}</p>
                </div>
              </div>

              {/* Expandable Technical Evidence */}
              <div className="pt-1 flex items-center justify-between gap-2 flex-wrap">
                <EnvBadge label="Verified on isolated test DB" tone="teal" />
                <button
                  type="button"
                  onClick={() => setOpenId(expanded ? null : card.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C3AED] hover:underline"
                >
                  {expanded ? 'Hide technical proof' : 'View technical proof'}
                  {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
              </div>

              {expanded && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed bg-slate-50 border border-slate-200/70 rounded-xl p-4">
                  <div>
                    <div className="font-bold text-rose-700 mb-0.5">Detailed Before</div>
                    <p className="text-slate-600">{card.before}</p>
                  </div>
                  <div>
                    <div className="font-bold text-[#7C3AED] mb-0.5">Detailed Fix</div>
                    <p className="text-slate-600">{card.fix}</p>
                  </div>
                  <div>
                    <div className="font-bold text-[#0D9488] mb-0.5">Detailed Result</div>
                    <p className="text-slate-600">{card.after}</p>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
