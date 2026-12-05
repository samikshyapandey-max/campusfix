import { IssuePriority, IssueStatus } from '@/types/issue';

export function PriorityBadge({ priority }: { priority: IssuePriority }) {
  const styles: Record<IssuePriority, string> = {
    Low: 'bg-slate-100 text-slate-700 ring-slate-200',
    Medium: 'bg-amber-50 text-amber-800 ring-amber-200/80',
    High: 'bg-rose-50 text-rose-700 ring-rose-200/80',
  };

  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[priority]}`}
    >
      {priority}
    </span>
  );
}

export function StatusDot({ status }: { status: IssueStatus }) {
  const dotColors: Record<IssueStatus, string> = {
    Open: 'bg-blue-600',
    'In Progress': 'bg-amber-500',
    Resolved: 'bg-emerald-600',
  };

  return (
    <span className={`h-2 w-2 rounded-full ${dotColors[status]}`} aria-hidden="true" />
  );
}