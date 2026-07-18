import { useState } from 'react';
import { useWorkflows, useWorkflowMutations } from '@/hooks/useWorkflows';
import WorkflowCard from '@/components/WorkflowCard';
import CreateWorkflowModal from '@/components/CreateWorkflowModal';
import Button from '@/components/Button';

export default function Workflows() {
  const { data: workflows, isLoading } = useWorkflows();
  const { create, pause, resume, duplicate, remove, execute } = useWorkflowMutations();
  const [showModal, setShowModal] = useState(false);
  const [runningId, setRunningId] = useState<string | null>(null);

  const handleRun = (id: string) => {
    setRunningId(id);
    execute.mutate(id, { onSettled: () => setRunningId(null) });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Workflows</h1>
          <p className="text-sm text-[var(--color-muted)] mt-1">Create and manage your automations.</p>
        </div>
        <Button onClick={() => setShowModal(true)}>+ New Workflow</Button>
      </div>

      {isLoading ? (
        <p className="text-sm text-[var(--color-muted)]">Loading...</p>
      ) : !workflows || workflows.length === 0 ? (
        <div className="border border-dashed border-[var(--color-border)] rounded-lg p-10 text-center">
          <p className="text-sm text-[var(--color-muted)]">
            No workflows yet. Create your first one to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {workflows.map((wf) => (
            <WorkflowCard
              key={wf.id}
              workflow={wf}
              isRunning={runningId === wf.id}
              onRun={() => handleRun(wf.id)}
              onPause={() => pause.mutate(wf.id)}
              onResume={() => resume.mutate(wf.id)}
              onDuplicate={() => duplicate.mutate(wf.id)}
              onDelete={() => {
                if (confirm(`Delete "${wf.name}"? This can't be undone.`)) {
                  remove.mutate(wf.id);
                }
              }}
            />
          ))}
        </div>
      )}

      {showModal && (
        <CreateWorkflowModal
          isSubmitting={create.isPending}
          onClose={() => setShowModal(false)}
          onCreate={(payload) => {
            create.mutate(payload, { onSuccess: () => setShowModal(false) });
          }}
        />
      )}
    </div>
  );
}