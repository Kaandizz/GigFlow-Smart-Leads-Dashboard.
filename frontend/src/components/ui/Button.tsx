import clsx from 'clsx';
import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'tertiary';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-inverse-canvas text-inverse-ink hover:opacity-90 disabled:opacity-50',
  secondary:
    'bg-surface-2 text-ink border border-hairline hover:bg-surface-3 disabled:opacity-50',
  tertiary:
    'bg-transparent text-ink hover:bg-surface-1 disabled:opacity-50',
};

export function Button({
  variant = 'primary',
  loading,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex min-h-10 items-center justify-center rounded-md px-[18px] py-2.5 text-sm font-semibold leading-[1.29] transition-opacity',
        variants[variant],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? 'Loading...' : children}
    </button>
  );
}
