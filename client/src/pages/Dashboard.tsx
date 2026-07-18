import { useQuery } from '@tanstack/react-query';
import { fetchQueueStats, fetchExecutions } from '@/api/monitoring';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import type { Execution } from '@/types';

function timeAgo(dateStr: string) {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['monitoring-stats'],
    queryFn: fetchQueueStats,
    refetchInterval: 5000,
  });

  const { data: executions, isLoading: execLoading } = useQuery({
    queryKey: ['recent-executions'],
    queryFn: fetchExecutions,
    refetchInterval: 5000,
  });

  const recent: Execution[] = (executions ?? []).slice(0, 6);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-[var(--color-muted)] mt-1">
          Live overview of your workflows and executions.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Workflows" value={statsLoading ? '—' : stats!.dashboard.totalWorkflows} accent />
        <StatCard label="Running" value={statsLoading ? '—' : stats!.dashboard.runningExecutions} />
        <StatCard label="Success" value={statsLoading ? '—' : stats!.dashboard.successExecutions} />
        <StatCard label="Failed" value={statsLoading ? '—' : stats!.dashboard.failedExecutions} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border border-[var(--color-border)] rounded-lg p-4 bg-white">
          <p className="text-sm font-medium mb-3">Queue Health</p>
          {statsLoading ? (
            <p className="text-sm text-[var(--color-muted)]">Loading...</p>
          ) : (
            <div className="space-y-2 text-sm font-mono">
              <div className="flex justify-between">
                <span className="text-[var(--color-muted)]">Waiting</span>
                <span>{stats!.queue.waiting}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-muted)]">Active</span>
                <span>{stats!.queue.active}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-muted)]">Delayed (retrying)</span>
                <span>{stats!.queue.delayed}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-muted)]">Dead Letter</span>
                <span className="text-[var(--color-failed)]">{stats!.deadLetterWaiting}</span>
              </div>
            </div>
          )}
        </div>

        <div className="border border-[var(--color-border)] rounded-lg p-4 bg-white">
          <p className="text-sm font-medium mb-3">Recent Activity</p>
          {execLoading ? (
            <p className="text-sm text-[var(--color-muted)]">Loading...</p>
          ) : recent.length === 0 ? (
            <p className="text-sm text-[var(--color-muted)]">
              No executions yet — run a workflow to see activity here.
            </p>
          ) : (
            <ul className="space-y-3">
              {recent.map((exec) => (
                <li key={exec.id} className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium">{exec.workflow?.name ?? 'Unknown workflow'}</p>
                    <p className="text-xs text-[var(--color-muted)] font-mono">{timeAgo(exec.startedAt)}</p>
                  </div>
                  <StatusBadge status={exec.status} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}