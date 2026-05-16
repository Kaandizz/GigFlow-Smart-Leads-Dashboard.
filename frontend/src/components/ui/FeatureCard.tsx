import clsx from 'clsx';
import type { ReactNode } from 'react';

interface FeatureCardProps {
  children: ReactNode;
  className?: string;
}

export function FeatureCard({ children, className }: FeatureCardProps) {
  return (
    <div
      className={clsx(
        'rounded-lg border border-hairline bg-surface-1 p-6',
        className
      )}
    >
      {children}
    </div>
  );
}
