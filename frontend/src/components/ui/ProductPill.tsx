import clsx from 'clsx';

const accentStyles: Record<string, string> = {
  'product-terraform': 'bg-product-terraform text-ink',
  'product-vault': 'bg-product-vault text-inverse-ink',
  'product-waypoint': 'bg-product-waypoint text-inverse-ink',
  'product-vagrant': 'bg-product-vagrant text-ink',
  'product-nomad': 'bg-product-nomad text-inverse-ink',
  'product-consul': 'bg-product-consul text-ink',
  'product-boundary': 'bg-product-boundary text-ink',
  muted: 'bg-surface-3 text-ink-muted',
};

interface ProductPillProps {
  label: string;
  accent?: keyof typeof accentStyles;
}

export function ProductPill({ label, accent = 'muted' }: ProductPillProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize',
        accentStyles[accent]
      )}
    >
      {label}
    </span>
  );
}
