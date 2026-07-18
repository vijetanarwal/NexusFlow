import type { Workflow } from '@/types';
import StatusBadge from './StatusBadge';
import Button from './Button';

interface WorkflowCardProps {
  workflow: Workflow;
  onRun: () => void;
  onPause: () => void;
  onResume: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  isRunning?: boolean;
}

export default function WorkflowCard({
  workflow,
  onRun,
  onPause,
  onResume,
  onDuplicate,
  onDelete,
  isRunning,
}: WorkflowCardProps) {
  return (
    <div className="border border-[var(--color-border)] rounded-lg p-4 bg-white flex items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-medium truncate">{workflow.name}</p>
          <StatusBadge status={workflow.status} />
          <StatusBadge status={workflow.userId ? 'private' : 'shared'} />
        </div>
        <p className="text-sm text-[var(--color-muted)] mt-1 truncate">
          {workflow.description || 'No description'}
        </p>
        <p className="text-xs text-[var(--color-muted)] font-mono mt-2">
          trigger: {workflow.triggerType} · {workflow.actions.length} action
          {workflow.actions.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Button variant="secondary" onClick={onRun} disabled={workflow.status !== 'active' || isRunning}>
          {isRunning ? 'Running...' : 'Run'}
        </Button>
        {workflow.status === 'paused' ? (
          <Button variant="secondary" onClick={onResume}>
            Resume
          </Button>
        ) : (
          <Button variant="secondary" onClick={onPause}>
            Pause
          </Button>
        )}
        <Button variant="ghost" onClick={onDuplicate}>
          Duplicate
        </Button>
        <Button variant="danger" onClick={onDelete}>
          Delete
        </Button>
      </div>
    </div>
  );
}