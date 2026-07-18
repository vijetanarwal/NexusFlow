import { useState } from 'react';
import Button from './Button';

interface CreateConnectionModalProps {
  onClose: () => void;
  onCreate: (payload: { name: string; type: string; credentials: Record<string, any> }) => void;
  isSubmitting: boolean;
}

const connectionTypes = [
  { value: 'slack', label: 'Slack', hint: '{"botToken": "xoxb-...", "defaultChannel": "#general"}' },
  { value: 'email_smtp', label: 'Email (SMTP)', hint: '{"host": "smtp.gmail.com", "port": 465, "secure": true, "user": "...", "pass": "...", "from": "..."}' },
  { value: 'github', label: 'GitHub', hint: '{"token": "ghp_..."}' },
  { value: 'google_sheets', label: 'Google Sheets', hint: '{"clientEmail": "...", "privateKey": "..."}' },
  { value: 'rest_api', label: 'Generic REST API', hint: '{"baseUrl": "...", "apiKey": "..."}' },
  { value: 'webhook', label: 'Webhook', hint: '{"url": "..."}' },
];

export default function CreateConnectionModal({ onClose, onCreate, isSubmitting }: CreateConnectionModalProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState(connectionTypes[0].value);
  const [credentials, setCredentials] = useState(connectionTypes[0].hint);
  const [error, setError] = useState<string | null>(null);

  const selected = connectionTypes.find((t) => t.value === type)!;

  const handleTypeChange = (value: string) => {
    setType(value);
    setCredentials(connectionTypes.find((t) => t.value === value)!.hint);
  };

  const handleSubmit = () => {
    setError(null);
    if (!name.trim()) {
      setError('Connection name is required');
      return;
    }
    try {
      const parsedCredentials = JSON.parse(credentials);
      onCreate({ name, type, credentials: parsedCredentials });
    } catch {
      setError('Credentials must be valid JSON');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">New Connection</h2>
          <button onClick={onClose} className="text-[var(--color-muted)] hover:text-[var(--color-ink)]">
            ✕
          </button>
        </div>

        <div>
          <label className="text-sm font-medium">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Team Slack"
            className="mt-1 w-full border border-[var(--color-border)] rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-brand)]"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Type</label>
          <select
            value={type}
            onChange={(e) => handleTypeChange(e.target.value)}
            className="mt-1 w-full border border-[var(--color-border)] rounded-md px-3 py-2 text-sm"
          >
            {connectionTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium">Credentials (JSON)</label>
          <textarea
            value={credentials}
            onChange={(e) => setCredentials(e.target.value)}
            rows={3}
            className="mt-1 w-full border border-[var(--color-border)] rounded-md px-3 py-2 text-xs font-mono focus:outline-none focus:border-[var(--color-brand)]"
          />
          <p className="text-xs text-[var(--color-muted)] mt-1">Expected shape: {selected.hint}</p>
        </div>

        {error && <p className="text-sm text-[var(--color-failed)]">{error}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? 'Connecting...' : 'Connect'}
          </Button>
        </div>
      </div>
    </div>
  );
}