const statusStyles: Record<string, string> = {
  success: 'bg-[var(--color-success)]/10 text-[var(--color-success)]',
  active: 'bg-[var(--color-success)]/10 text-[var(--color-success)]',
  failed: 'bg-[var(--color-failed)]/10 text-[var(--color-failed)]',
  error: 'bg-[var(--color-failed)]/10 text-[var(--color-failed)]',
  running: 'bg-[var(--color-brand-light)] text-[var(--color-brand)]',
  pending: 'bg-[var(--color-pending)]/10 text-[var(--color-pending)]',
  retrying: 'bg-[var(--color-pending)]/10 text-[var(--color-pending)]',
  paused: 'bg-[var(--color-surface)] text-[var(--color-muted)]',
  inactive: 'bg-[var(--color-surface)] text-[var(--color-muted)]',
  private: 'bg-[var(--color-brand-light)] text-[var(--color-brand)]',   // <-- naya
  shared: 'bg-[var(--color-surface)] text-[var(--color-muted)]',        // <-- naya
};

export default function StatusBadge({ status }: { status: string }) {
  const style = statusStyles[status] ?? 'bg-[var(--color-surface)] text-[var(--color-muted)]';
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium capitalize ${style}`}>
      {status}
    </span>
  );
}