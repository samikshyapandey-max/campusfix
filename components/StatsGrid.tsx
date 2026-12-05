import { Issue } from '@/types/issue';
import { AlertCircle, CheckCircle2, Clock, Layers } from 'lucide-react';

interface StatsGridProps {
  issues: Issue[];
  loading: boolean;
}

export function StatsGrid({ issues, loading }: StatsGridProps) {
  const total = issues.length;
  const open = issues.filter((i) => i.status === 'Open').length;
  const inProgress = issues.filter((i) => i.status === 'In Progress').length;
  const resolved = issues.filter((i) => i.status === 'Resolved').length;

  const stats = [
    {
      label: 'Total Issues',
      value: total,
      icon: Layers,
      accent: 'text-slate-600',
    },
    {
      label: 'Open',
      value: open,
      icon: AlertCircle,
      accent: 'text-blue-600',
    },
    {
      label: 'In Progress',
      value: inProgress,
      icon: Clock,
      accent: 'text-amber-600',
    },
    {
      label: 'Resolved',
      value: resolved,
      icon: CheckCircle2,
      accent: 'text-emerald-600',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {stat.label}
              </span>
              <Icon className={`h-4 w-4 ${stat.accent}`} />
            </div>
            <div className="mt-3">
              {loading ? (
                <div className="h-8 w-14 animate-pulse rounded bg-slate-100" />
              ) : (
                <p className="text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
                  {stat.value}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
