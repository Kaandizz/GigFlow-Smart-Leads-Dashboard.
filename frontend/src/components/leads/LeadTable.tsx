import { Link } from 'react-router-dom';
import { ProductPill } from '../ui/ProductPill';
import { Button } from '../ui/Button';
import {
  formatDate,
  sourceAccent,
  sourceLabel,
  statusAccent,
  statusLabel,
} from '../../utils/accentMap';
import type { Lead } from '../../types';

interface LeadTableProps {
  leads: Lead[];
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
}

export function LeadTable({ leads, onEdit, onDelete }: LeadTableProps) {
  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-hairline-soft text-ink-muted">
              <th className="pb-3 font-medium">Name</th>
              <th className="pb-3 font-medium">Email</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Source</th>
              <th className="pb-3 font-medium">Created</th>
              <th className="pb-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-b border-hairline-soft">
                <td className="py-4 font-medium text-ink">
                  <Link to={`/leads/${lead.id}`} className="hover:text-accent-blue">
                    {lead.name}
                  </Link>
                </td>
                <td className="py-4 text-ink-muted">{lead.email}</td>
                <td className="py-4">
                  <ProductPill label={statusLabel[lead.status]} accent={statusAccent[lead.status]} />
                </td>
                <td className="py-4">
                  <ProductPill label={sourceLabel[lead.source]} accent={sourceAccent[lead.source]} />
                </td>
                <td className="py-4 text-ink-subtle">{formatDate(lead.createdAt)}</td>
                <td className="py-4">
                  <div className="flex gap-2">
                    <Button variant="tertiary" onClick={() => onEdit(lead)}>
                      Edit
                    </Button>
                    <Button variant="tertiary" onClick={() => onDelete(lead)}>
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-4 md:hidden">
        {leads.map((lead) => (
          <div
            key={lead.id}
            className="rounded-lg border border-hairline bg-surface-2 p-4"
          >
            <Link to={`/leads/${lead.id}`} className="text-base font-semibold text-ink">
              {lead.name}
            </Link>
            <p className="mt-1 text-sm text-ink-muted">{lead.email}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <ProductPill label={statusLabel[lead.status]} accent={statusAccent[lead.status]} />
              <ProductPill label={sourceLabel[lead.source]} accent={sourceAccent[lead.source]} />
            </div>
            <p className="mt-2 text-xs text-ink-subtle">{formatDate(lead.createdAt)}</p>
            <div className="mt-3 flex gap-2">
              <Button variant="tertiary" onClick={() => onEdit(lead)}>
                Edit
              </Button>
              <Button variant="tertiary" onClick={() => onDelete(lead)}>
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
