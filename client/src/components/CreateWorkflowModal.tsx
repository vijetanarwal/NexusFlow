import { useState } from 'react';
import Button from './Button';
import type { ActionType, TriggerType } from '@/types';

interface ActionDraft {
  type: ActionType;
  config: string;
}

interface CreateWorkflowModalProps {
  onClose: () => void;
  onCreate: (payload: any) => void;
  isSubmitting: boolean;
}

const triggerTypes: TriggerType[] = ['manual', 'webhook', 'cron', 'github_event', 'google_sheets_row', 'api_call'];
const actionTypes: ActionType[] = [
  'log',
  'delay',
  'http_request',
  'send_email',
  'slack_message',
  'github_issue',
  'google_sheets',
  'insert_db',
  'update_db',
  'transform_data',
  'generate_pdf',
];

export default function CreateWorkflowModal({ onClose, onCreate, isSubmitting }: CreateWorkflowModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [triggerType, setTriggerType] = useState<TriggerType>('manual');
  const [actions, setActions] = useState<ActionDraft[]>([
    { type: 'log', config: '{"message": "Hello from NexusFlow"}' },
  ]);
  const [error, setError] = useState<string | null>(null);

  const addAction = () => setActions([...actions, { type: 'log', config: '{}' }]);
  const removeAction = (index: number) => setActions(actions.filter((_, i) => i !== index));
  const updateAction = (index: number, patch: Partial<ActionDraft>) => {
    setActions(actions.map((a, i) => (i === index ? { ...a, ...patch } : a)));
  };

  const handleSubmit = () => {
    setError(null);
    if (!name.trim()) {
      setError('Workflow name is required');
      return;
    }

    try {
      const parsedActions = actions.map((a, index) => ({
        type: a.type,
        sequence: index + 1,
        config: a.config.trim() ? JSON.parse(a.config) : {},
      }));

      onCreate({ name, description: description || undefined, triggerType, actions: parsedActions });
    } catch {
      setError('One of the action configs has invalid JSON — check the syntax');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-lg max-h-[85vh] overflow-y-auto p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">New Workflow</h2>
          <button onClick={onClose} className="text-[var(--color-muted)] hover:text-[var(--color-ink)]">
            ✕
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. New signup notifier"
              className="mt-1 w-full border border-[var(--color-border)] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-brand)]"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Description</label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional"
              className="mt-1 w-full border border-[var(--color-border)] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-brand)]"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Trigger</label>
            <select
              value={triggerType}
              onChange={(e) => setTriggerType(e.target.value as TriggerType)}
              className="mt-1 w-full border border-[var(--color-border)] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-brand)]"
            >
              {triggerTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium">Actions (run in order)</label>
            <Button variant="ghost" onClick={addAction} className="text-xs px-2 py-1">
              + Add action
            </Button>
          </div>

          <div className="space-y-3">
            {actions.map((action, index) => (
              <div key={index} className="border border-[var(--color-border)] rounded-md p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[var(--color-muted)]">Step {index + 1}</span>
                  {actions.length > 1 && (
                    <button onClick={() => removeAction(index)} className="text-xs text-[var(--color-failed)]">
                      Remove
                    </button>
                  )}
                </div>
                <select
                  value={action.type}
                  onChange={(e) => updateAction(index, { type: e.target.value as ActionType })}
                  className="w-full border border-[var(--color-border)] rounded-md px-2 py-1.5 text-sm"
                >
                  {actionTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <textarea
                  value={action.config}
                  onChange={(e) => updateAction(index, { config: e.target.value })}
                  placeholder='{"key": "value"}'
                  rows={2}
                  className="w-full border border-[var(--color-border)] rounded-md px-2 py-1.5 text-xs font-mono focus:outline-none focus:border-[var(--color-brand)]"
                />
              </div>
            ))}
          </div>
        </div>

        {error && <p className="text-sm text-[var(--color-failed)]">{error}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Create Workflow'}
          </Button>
        </div>
      </div>
    </div>
  );
}