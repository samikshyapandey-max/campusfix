'use client';

import { FilterBar } from '@/components/FilterBar';
import { IssueFormModal } from '@/components/IssueFormModal';
import { IssueTable } from '@/components/IssueTable';
import { StatsGrid } from '@/components/StatsGrid';
import { supabase } from '@/lib/supabase';
import {
  CreateIssueInput,
  Issue,
  IssueCategory,
  IssuePriority,
  IssueStatus,
} from '@/types/issue';
import { AlertTriangle, Plus, RefreshCw, Wrench } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';

export default function DashboardPage() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<IssueStatus | 'All'>('All');
  const [categoryFilter, setCategoryFilter] = useState<IssueCategory | 'All'>('All');
  const [priorityFilter, setPriorityFilter] = useState<IssuePriority | 'All'>('All');

  const fetchIssues = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await supabase
      .from('issues')
      .select('*')
      .order('created_at', { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setIssues((data as Issue[]) || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchIssues();
  }, [fetchIssues]);

  const handleCreateIssue = async (input: CreateIssueInput) => {
    const { data, error: insertError } = await supabase
      .from('issues')
      .insert([input])
      .select()
      .single();

    if (insertError) {
      throw new Error(insertError.message);
    }

    if (data) {
      setIssues((prev) => [data as Issue, ...prev]);
    }
  };

  const handleStatusUpdate = async (id: string, newStatus: IssueStatus) => {
    const previousIssues = [...issues];
    setIssues((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );

    const { error: updateError } = await supabase
      .from('issues')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (updateError) {
      setIssues(previousIssues);
      setError(`Could not update status: ${updateError.message}`);
    }
  };

  const filteredIssues = useMemo(() => {
    return issues.filter((issue) => {
      const matchesSearch = issue.title
        .toLowerCase()
        .includes(search.toLowerCase().trim());
      const matchesStatus =
        statusFilter === 'All' || issue.status === statusFilter;
      const matchesCategory =
        categoryFilter === 'All' || issue.category === categoryFilter;
      const matchesPriority =
        priorityFilter === 'All' || issue.priority === priorityFilter;

      return (
        matchesSearch && matchesStatus && matchesCategory && matchesPriority
      );
    });
  }, [issues, search, statusFilter, categoryFilter, priorityFilter]);

  const resetFilters = () => {
    setSearch('');
    setStatusFilter('All');
    setCategoryFilter('All');
    setPriorityFilter('All');
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-900 text-white">
              <Wrench className="h-4 w-4" />
            </div>
            <div>
              <span className="text-sm font-semibold tracking-tight text-slate-900">
                CampusFix
              </span>
              <span className="ml-2 hidden rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-600 sm:inline-block">
                Operations Portal
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchIssues}
              title="Refresh issues"
              className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3.5 py-2 text-xs font-medium text-white shadow-2xs hover:bg-slate-800"
            >
              <Plus className="h-4 w-4" />
              Report Issue
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Campus Issue Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor, triage, and resolve facility and IT tickets across campus buildings.
          </p>
        </div>

        {error && (
          <div className="flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
            <button
              onClick={fetchIssues}
              className="text-xs font-semibold underline hover:text-rose-950"
            >
              Retry
            </button>
          </div>
        )}

        <StatsGrid issues={issues} loading={loading} />

        <div className="space-y-3">
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            priorityFilter={priorityFilter}
            onPriorityChange={setPriorityFilter}
            onReset={resetFilters}
          />

          <IssueTable
            issues={filteredIssues}
            loading={loading}
            onStatusUpdate={handleStatusUpdate}
          />
        </div>
      </main>

      <IssueFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateIssue}
      />
    </div>
  );
}