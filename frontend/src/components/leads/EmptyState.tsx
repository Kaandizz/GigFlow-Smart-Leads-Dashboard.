import { Button } from '../ui/Button';

interface EmptyStateProps {
  onAdd?: () => void;
}

export function EmptyState({ onAdd }: EmptyStateProps) {
  return (
    <div className="rounded-[24px] border border-hairline bg-surface-1 p-12 text-center">
      <h3 className="mb-2 text-xl font-semibold text-ink">No leads yet</h3>
      <p className="mb-6 text-ink-muted">
        Create your first lead or adjust filters to see results.
      </p>
      {onAdd && <Button onClick={onAdd}>+ Add Lead</Button>}
    </div>
  );
}
