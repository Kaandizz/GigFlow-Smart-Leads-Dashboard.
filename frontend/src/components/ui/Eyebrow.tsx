export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.6px] text-ink-muted">
      {children}
    </p>
  );
}
