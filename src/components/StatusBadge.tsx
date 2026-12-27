import type { GapStatus, Priority, DeploymentScope } from '../data/remediationData';

export function StatusBadge({ status }: { status: GapStatus }) {
  const styles: Record<GapStatus, string> = {
    Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Partial: 'bg-amber-50 text-amber-700 border-amber-200',
    Pending: 'bg-slate-100 text-slate-600 border-slate-200',
    Blocked: 'bg-rose-50 text-rose-700 border-rose-200',
    Unverified: 'bg-violet-50 text-violet-700 border-violet-200',
  };
  const dot: Record<GapStatus, string> = {
    Completed: 'bg-emerald-500',
    Partial: 'bg-amber-500',
    Pending: 'bg-slate-400',
    Blocked: 'bg-rose-500',
    Unverified: 'bg-violet-500',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${styles[status]}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dot[status]}`} />
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const styles: Record<Priority, string> = {
    P0: 'bg-rose-50 text-rose-700 border-rose-200',
    P1: 'bg-amber-50 text-amber-700 border-amber-200',
    P2: 'bg-slate-100 text-slate-700 border-slate-200',
  };
  return (
    <span
      className={`inline-flex items-center font-mono text-[11px] font-semibold px-2 py-0.5 rounded border whitespace-nowrap ${styles[priority]}`}
    >
      {priority}
    </span>
  );
}

export function ScopeBadge({ scope }: { scope: DeploymentScope | string }) {
  const isLive = scope.includes('Live') && !scope.includes('Staged');
  const isStaged = scope.includes('Staged');
  const cls = isLive
    ? 'bg-emerald-50/70 text-emerald-800 border-emerald-200/80'
    : isStaged
      ? 'bg-amber-50/70 text-amber-800 border-amber-200/80'
      : 'bg-slate-100 text-slate-600 border-slate-200';
  return (
    <span className={`inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded border whitespace-nowrap ${cls}`}>
      {scope}
    </span>
  );
}

export function EnvBadge({
  label,
  tone,
}: {
  label: string;
  tone: 'emerald' | 'amber' | 'rose' | 'slate' | 'sky';
}) {
  const styles: Record<typeof tone, string> = {
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    rose: 'bg-rose-50 text-rose-800 border-rose-200',
    slate: 'bg-slate-100 text-slate-600 border-slate-200',
    sky: 'bg-sky-50 text-sky-800 border-sky-200',
  };
  return (
    <span
      className={`inline-flex items-center text-[10px] font-mono font-semibold px-2 py-0.5 rounded border whitespace-nowrap ${styles[tone]}`}
    >
      {label}
    </span>
  );
}
