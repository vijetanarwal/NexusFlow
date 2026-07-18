interface StatCardProps {
  label: string;
  value: number | string;
  accent?: boolean;
}

export default function StatCard({ label, value, accent }: StatCardProps) {
  return (
    <div className="border border-[var(--color-border)] rounded-lg p-4 bg-white">
      <p className="text-sm text-[var(--color-muted)]">{label}</p>
      <p
        className={`mt-2 text-3xl font-semibold font-mono ${
          accent ? 'text-[var(--color-brand)]' : 'text-[var(--color-ink)]'
        }`}
      >
        {value}
      </p>
    </div>
  );
}