import { useQuery } from '@tanstack/react-query';
import { fetchExecutionById } from '@/api/monitoring';
import StatusBadge from './StatusBadge';

export default function ExecutionDetailModal({ id, onClose }: { id: string; onClose: () => void }) {
  const { data: execution, isLoading } = useQuery({
    queryKey: ['execution', id],
    queryFn: () => fetchExecutionById(id),
  });

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-lg max-h-[80vh] overflow-y-auto p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Execution Logs</h2>
          <button onClick={onClose} className="text-[var(--color-muted)] hover:text-[var(--color-ink)]">
            ✕
          </button>
        </div>

        {isLoading || !execution ? (
          <p className="text-sm text-[var(--color-muted)]">Loading...</p>
        ) : (
          <>
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium">{execution.workflow?.name}</p>
              <StatusBadge status={execution.status} />
            </div>

            <div className="space-y-2">
              {execution.logs.length === 0 ? (
                <p className="text-sm text-[var(--color-muted)]">No log entries.</p>
              ) : (
                execution.logs.map((log: any) => (
                  <div key={log.id} className="border border-[var(--color-border)] rounded-md p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[var(--color-muted)]">
                        {log.actionType ?? 'system'}
                      </span>
                      <StatusBadge status={log.status} />
                    </div>
                    <p className="text-sm mt-1">{log.message}</p>
                    {log.retryCount > 0 && (
                      <p className="text-xs text-[var(--color-pending)] font-mono mt-1">
                        retry attempt {log.retryCount}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}