import { Eyebrow } from '../ui/Eyebrow';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import type { LeadFilters as Filters, LeadSource, LeadStatus, SortOrder } from '../../types';

interface LeadFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

const statusOptions = [
  { value: '', label: 'All statuses' },
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'lost', label: 'Lost' },
];

const sourceOptions = [
  { value: '', label: 'All sources' },
  { value: 'website', label: 'Website' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'referral', label: 'Referral' },
];

const sortOptions = [
  { value: 'latest', label: 'Latest first' },
  { value: 'oldest', label: 'Oldest first' },
];

export function LeadFilters({ filters, onChange }: LeadFiltersProps) {
  return (
    <div>
      <Eyebrow>FILTERS</Eyebrow>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Select
          label="Status"
          value={filters.status ?? ''}
          options={statusOptions}
          onChange={(e) =>
            onChange({
              ...filters,
              page: 1,
              status: (e.target.value || undefined) as LeadStatus | undefined,
            })
          }
        />
        <Select
          label="Source"
          value={filters.source ?? ''}
          options={sourceOptions}
          onChange={(e) =>
            onChange({
              ...filters,
              page: 1,
              source: (e.target.value || undefined) as LeadSource | undefined,
            })
          }
        />
        <Input
          label="Search"
          placeholder="Name or email..."
          value={filters.search ?? ''}
          onChange={(e) => onChange({ ...filters, page: 1, search: e.target.value || undefined })}
        />
        <Select
          label="Sort"
          value={filters.sort}
          options={sortOptions}
          onChange={(e) =>
            onChange({ ...filters, page: 1, sort: e.target.value as SortOrder })
          }
        />
      </div>
    </div>
  );
}
