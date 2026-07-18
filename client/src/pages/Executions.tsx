import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchExecutions } from '@/api/monitoring';
import StatusBadge from '@/components/StatusBadge';
import ExecutionDetailModal from '@/components/ExecutionDetailModal';
import type { Execution } from '@/types';

export default function Executions() {
  const { data: executions, isLoading } = useQuery({
    queryKey: ['executions'],
    queryFn: fetchExecutions,
    refetchInterval: 5000,
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Executions</h1>
        <p className="text-sm text-[var(--color-muted)] mt-1">
          History of every workflow run, with full logs.
        </p>
      </div>

      {isLoading ? (
        <p className="text-sm text-[var(--color-muted)]">Loading...</p>
      ) : !executions || executions.length === 0 ? (
        <div className="border border-dashed border-[var(--color-border)] rounded-lg p-10 text-center">
          <p className="text-sm text-[var(--color-muted)]">No executions yet.</p>
        </div>
      ) : (
        <div className="border border-[var(--color-border)] rounded-lg divide-y divide-[var(--color-border)] bg-white overflow-hidden">
          {executions.map((exec: Execution) => (
            <button
              key={exec.id}
              onClick={() => setSelectedId(exec.id)}
              className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[var(--color-surface)] transition-colors"
            >
              <div>
                <p className="text-sm font-medium">{exec.workflow?.name ?? 'Unknown workflow'}</p>
                <p className="text-xs text-[var(--color-muted)] font-mono mt-0.5">
                  {new Date(exec.startedAt).toLocaleString()}
                  {exec.duration != null && ` · ${exec.duration}ms`}
                </p>
              </div>
              <StatusBadge status={exec.status} />
            </button>
          ))}
        </div>
      )}

      {selectedId && <ExecutionDetailModal id={selectedId} onClose={() => setSelectedId(null)} />}
    </div>
  );
}