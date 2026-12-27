import type { GapStatus, Priority, DeploymentScope } from '../data/remediationData';

export function StatusBadge({ status }: { status: GapStatus }) {
  const styles: Record<GapStatus, string> = {
    Completed: 'bg-teal-50 text-teal-800 border-teal-200',
    Partial: 'bg-violet-50 text-violet-800 border-violet-200',
    Pending: 'bg-slate-100 text-slate-600 border-slate-200',
    Blocked: 'bg-rose-50 text-rose-700 border-rose-200',
    Unverified: 'bg-amber-50 text-amber-800 border-amber-200',
  };
  const dot: Record<GapStatus, string> = {
    Completed: 'bg-teal-500',
    Partial: 'bg-violet-500',
    Pending: 'bg-slate-400',
    Blocked: 'bg-rose-500',
    Unverified: 'bg-amber-500',
  };
  const label = status === 'Completed' ? 'Complete' : status;
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${styles[status]}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dot[status]}`} />
      {label}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const styles: Record<Priority, string> = {
    P0: 'bg-rose-50 text-rose-700 border-rose-200',
    P1: 'bg-violet-50 text-violet-700 border-violet-200',
    P2: 'bg-slate-100 text-slate-600 border-slate-200',
  };
  return (
    <span
      className={`inline-flex items-center font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap ${styles[priority]}`}
    >
      {priority}
    </span>
  );
}

export function ScopeBadge({ scope }: { scope: DeploymentScope | string }) {
  const isLiveOnly = scope.includes('Live') && !scope.includes('Staged');
  const isStaged = scope.includes('Staged');
  const cls = isLiveOnly
    ? 'bg-teal-50 text-teal-800 border-teal-200'
    : isStaged
      ? 'bg-amber-50 text-amber-800 border-amber-200'
      : 'bg-slate-100 text-slate-600 border-slate-200';
  return (
    <span className={`inline-flex items-center text-[10px] font-medium px-2.5 py-0.5 rounded-full border whitespace-nowrap ${cls}`}>
      {scope}
    </span>
  );
}

export function EnvBadge({
  label,
  tone,
}: {
  label: string;
  tone: 'emerald' | 'teal' | 'purple' | 'amber' | 'rose' | 'slate' | 'navy';
}) {
  const styles: Record<typeof tone, string> = {
    emerald: 'bg-teal-50 text-teal-800 border-teal-200',
    teal: 'bg-teal-50 text-teal-800 border-teal-200',
    purple: 'bg-violet-50 text-violet-800 border-violet-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    rose: 'bg-rose-50 text-rose-700 border-rose-200',
    slate: 'bg-slate-100 text-slate-600 border-slate-200',
    navy: 'bg-[#162447]/5 text-[#162447] border-[#162447]/20',
  };
  return (
    <span
      className={`inline-flex items-center text-[10px] font-semibold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${styles[tone]}`}
    >
      {label}
    </span>
  );
}
