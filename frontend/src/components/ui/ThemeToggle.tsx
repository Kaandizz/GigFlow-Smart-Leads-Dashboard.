import clsx from 'clsx';
import { useTheme } from '../../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className={clsx(
        'inline-flex h-11 items-center rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-accent-blue focus:ring-offset-2 focus:ring-offset-canvas',
        isDark
          ? 'border-ink bg-ink pl-4 pr-1 text-inverse-ink'
          : 'border-hairline bg-surface-2 pl-1 pr-4 text-ink',
        className
      )}
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}
    >
      <span
        className={clsx(
          'order-2 flex h-9 w-9 items-center justify-center rounded-full border text-lg leading-none',
          isDark ? 'border-hairline bg-canvas text-ink' : 'border-hairline bg-canvas text-ink'
        )}
        aria-hidden="true"
      >
        {isDark ? '☾' : '☀'}
      </span>
      <span
        className={clsx(
          'px-4 text-sm font-semibold uppercase tracking-[0.2em]',
          isDark ? 'order-1' : 'order-2'
        )}
      >
        {isDark ? 'Black' : 'White'}
      </span>
    </button>
  );
}
