import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-[var(--color-brand)] text-white hover:bg-[var(--color-brand-dark)]',
  secondary: 'border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-brand)]',
  ghost: 'text-[var(--color-muted)] hover:text-[var(--color-ink)]',
  danger: 'text-[var(--color-failed)] hover:bg-[var(--color-failed)]/10',
};

export default function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${className}`}
      {...props}
    />
  );
}