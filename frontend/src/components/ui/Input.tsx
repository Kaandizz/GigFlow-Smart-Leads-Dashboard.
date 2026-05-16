import clsx from 'clsx';
import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s/g, '-');
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-ink-muted">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={clsx(
          'w-full rounded-md border border-hairline bg-surface-1 px-3.5 py-2.5 text-base font-medium text-ink placeholder:text-ink-subtle',
          'focus:border-accent-blue focus:outline-none focus:ring-1 focus:ring-accent-blue',
          error && 'border-semantic-error focus:ring-semantic-error',
          className
        )}
        {...props}
      />
      {error && <p className="text-sm text-semantic-error">{error}</p>}
    </div>
  );
}
