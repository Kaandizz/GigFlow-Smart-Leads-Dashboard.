import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { ProductPill } from '../ui/ProductPill';
import { ThemeToggle } from '../ui/ThemeToggle';
import type { User } from '../../types';

interface TopNavProps {
  user: User;
  onLogout: () => void;
  onAddLead?: () => void;
  onExport?: () => void;
}

export function TopNav({ user, onLogout, onAddLead, onExport }: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas">
      <nav className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-3 lg:px-8">
        <div className="flex items-center gap-8">
          <Link to="/leads" className="text-lg font-bold text-ink">
            GigFlow
          </Link>
          <Link to="/leads" className="text-sm font-medium text-ink-muted hover:text-ink">
            Leads
          </Link>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-3">
          <ProductPill label={user.role} accent="muted" />
          <ThemeToggle />
          {onExport && (
            <Button variant="secondary" onClick={onExport}>
              Export CSV
            </Button>
          )}
          {onAddLead && <Button onClick={onAddLead}>+ Add Lead</Button>}
          <Button variant="secondary" onClick={onLogout}>
            Sign out
          </Button>
        </div>
      </nav>
    </header>
  );
}
