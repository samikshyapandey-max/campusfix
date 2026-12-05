'use client';

import { Issue, IssueStatus, STATUSES } from '@/types/issue';
import { PriorityBadge, StatusDot } from './Badges';
import { Inbox, MapPin } from 'lucide-react';
import { useState } from 'react';

interface IssueTableProps {
  issues: Issue[];
  loading: boolean;
  onStatusUpdate: (id: string, newStatus: IssueStatus) => Promise<void>;
}

export function IssueTable({
  issues,
  loading,
  onStatusUpdate,
}: IssueTableProps) {
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const handleStatusChange = async (id: string, status: IssueStatus) => {
    setUpdatingId(id);
    try {
      await onStatusUpdate(id, status);
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (isoString: string) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoString));
  };

  if (loading) {
    return (
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="divide-y divide-slate-100">
          {[...Array(5)].map((_, idx) => (
            <div key={idx} className="flex items-center justify-between p-4">
              <div className="space-y-2">
                <div className="h-4 w-56 animate-pulse rounded bg-slate-100" />
                <div className="h-3 w-80 animate-pulse rounded bg-slate-100" />
              </div>
              <div className="h-7 w-28 animate-pulse rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (issues.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white py-14 text-center">
        <div className="rounded-full bg-slate-100 p-3 text-slate-500">
          <Inbox className="h-6 w-6" />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-slate-900">
          No issues found
        </h3>
        <p className="mt-1 max-w-sm text-xs text-slate-500">
          No campus reports match your current filters, or none have been submitted yet.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xs">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-medium uppercase tracking-wider text-slate-500">
              <th className="px-4 py-3">Issue Details</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-4 py-3">Reported</th>
              <th className="px-4 py-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {issues.map((issue) => (
              <tr
                key={issue.id}
                className="transition-colors hover:bg-slate-50/70"
              >
                <td className="max-w-md px-4 py-3.5 align-top">
                  <div className="font-medium text-slate-900">{issue.title}</div>
                  <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                    {issue.description}
                  </p>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 align-top">
                  <span className="inline-flex items-center rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                    {issue.category}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 align-top text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    {issue.location}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 align-top">
                  <PriorityBadge priority={issue.priority} />
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 align-top text-xs text-slate-500 tabular-nums">
                  {formatDate(issue.created_at)}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-right align-top">
                  <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-2 py-1 shadow-2xs">
                    <StatusDot status={issue.status} />
                    <select
                      aria-label={`Change status for ${issue.title}`}
                      disabled={updatingId === issue.id}
                      value={issue.status}
                      onChange={(e) =>
                        handleStatusChange(
                          issue.id,
                          e.target.value as IssueStatus
                        )
                      }
                      className="cursor-pointer bg-transparent text-xs font-medium text-slate-700 focus:outline-none disabled:opacity-50"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
