import { useState } from 'react';
import { useConnections, useConnectionMutations } from '@/hooks/useConnections';
import CreateConnectionModal from '@/components/CreateConnectionModal';
import StatusBadge from '@/components/StatusBadge';
import Button from '@/components/Button';

export default function Connections() {
  const { data: connections, isLoading } = useConnections();
  const { create, remove } = useConnectionMutations();
  const [showModal, setShowModal] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Connections</h1>
          <p className="text-sm text-[var(--color-muted)] mt-1">
            Connect the apps your workflows will talk to.
          </p>
        </div>
        <Button onClick={() => setShowModal(true)}>+ New Connection</Button>
      </div>

      {banner && (
        <div
          className={`flex items-start justify-between gap-3 rounded-lg border p-3 text-sm ${
            banner.type === 'error'
              ? 'border-[var(--color-failed)]/30 bg-[var(--color-failed)]/5 text-[var(--color-failed)]'
              : 'border-[var(--color-success)]/30 bg-[var(--color-success)]/5 text-[var(--color-success)]'
          }`}
        >
          <span>{banner.message}</span>
          <button onClick={() => setBanner(null)} className="shrink-0 opacity-70 hover:opacity-100">
            ✕
          </button>
        </div>
      )}

      {isLoading ? (
        <p className="text-sm text-[var(--color-muted)]">Loading...</p>
      ) : !connections || connections.length === 0 ? (
        <div className="border border-dashed border-[var(--color-border)] rounded-lg p-10 text-center">
          <p className="text-sm text-[var(--color-muted)]">
            No connections yet. Add one to start using real integrations in your workflows.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {connections.map((conn) => (
            <div
              key={conn.id}
              className="border border-[var(--color-border)] rounded-lg p-4 bg-white flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-medium">{conn.name}</p>
                  <StatusBadge status={conn.status} />
                </div>
                <p className="text-xs text-[var(--color-muted)] font-mono mt-1">{conn.type}</p>
              </div>
              <Button
                variant="danger"
                onClick={() => {
                  if (confirm(`Remove connection "${conn.name}"?`)) {
                    remove.mutate(conn.id);
                  }
                }}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <CreateConnectionModal
          isSubmitting={create.isPending}
          onClose={() => setShowModal(false)}
          onCreate={(payload) => {
            create.mutate(payload, {
              onSuccess: (result) => {
                if (result.verification) {
                  setBanner({
                    type: result.verification.success ? 'success' : 'error',
                    message: result.verification.success
                      ? `Verified: ${result.verification.message}`
                      : `Saved, but verification failed: ${result.verification.message}`,
                  });
                }
                setShowModal(false);
              },
            });
          }}
        />
      )}
    </div>
  );
}