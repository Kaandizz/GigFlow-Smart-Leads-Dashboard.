import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { TopNav } from '../components/layout/TopNav';
import { Footer } from '../components/layout/Footer';
import { Eyebrow } from '../components/ui/Eyebrow';
import { FeatureCard } from '../components/ui/FeatureCard';
import { Modal } from '../components/ui/Modal';
import { Spinner } from '../components/ui/Spinner';
import { Button } from '../components/ui/Button';
import { LeadFilters } from '../components/leads/LeadFilters';
import { LeadTable } from '../components/leads/LeadTable';
import { LeadForm } from '../components/leads/LeadForm';
import { Pagination } from '../components/leads/Pagination';
import { EmptyState } from '../components/leads/EmptyState';
import { useAuth } from '../context/AuthContext';
import { useDebounce } from '../hooks/useDebounce';
import { leadsApi } from '../services/api';
import type { Lead, LeadFilters as Filters } from '../types';

export function LeadsPage() {
  const { user, logout } = useAuth();
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<Filters>({ page: 1, sort: 'latest' });
  const debouncedSearch = useDebounce(filters.search, 300);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Lead | null>(null);

  const queryFilters = { ...filters, search: debouncedSearch };

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['leads', queryFilters],
    queryFn: async () => {
      const res = await leadsApi.list(queryFilters);
      return { leads: res.data.data, meta: res.data.meta! };
    },
  });

  const createMutation = useMutation({
    mutationFn: (body: Parameters<typeof leadsApi.create>[0]) => leadsApi.create(body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['leads'] });
      setModalOpen(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, body }: { id: string; body: Partial<Lead> }) => leadsApi.update(id, body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['leads'] });
      setModalOpen(false);
      setEditingLead(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => leadsApi.delete(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['leads'] });
      setDeleteTarget(null);
    },
  });

  const handleExport = async () => {
    const { status, source, sort, search } = queryFilters;
    const res = await leadsApi.export({ status, source, sort, search });
    const url = window.URL.createObjectURL(new Blob([res.data as BlobPart]));
    const a = document.createElement('a');
    a.href = url;
    a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (!user) return null;

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <TopNav
        user={user}
        onLogout={logout}
        onAddLead={() => {
          setEditingLead(null);
          setModalOpen(true);
        }}
        onExport={() => void handleExport()}
      />
      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8 lg:px-8">
        <Eyebrow>LEADS</Eyebrow>
        <h1 className="mb-8 text-[40px] font-semibold leading-[1.19] tracking-[-1px] text-ink">
          Lead Management
        </h1>

        <FeatureCard className="mb-6">
          <LeadFilters filters={filters} onChange={setFilters} />
        </FeatureCard>

        <FeatureCard>
          <Eyebrow>ALL LEADS</Eyebrow>
          {isLoading && <Spinner />}
          {isError && (
            <div className="py-8 text-center">
              <p className="mb-4 text-semantic-error">Failed to load leads.</p>
              <Button variant="secondary" onClick={() => void refetch()}>
                Retry
              </Button>
            </div>
          )}
          {!isLoading && !isError && data && (
            <>
              {data.leads.length === 0 ? (
                <EmptyState
                  onAdd={() => {
                    setEditingLead(null);
                    setModalOpen(true);
                  }}
                />
              ) : (
                <>
                  <LeadTable
                    leads={data.leads}
                    onEdit={(lead) => {
                      setEditingLead(lead);
                      setModalOpen(true);
                    }}
                    onDelete={setDeleteTarget}
                  />
                  <Pagination
                    meta={data.meta}
                    onPageChange={(page) => setFilters((f) => ({ ...f, page }))}
                  />
                </>
              )}
            </>
          )}
        </FeatureCard>
      </main>
      <Footer />

      <Modal
        open={modalOpen}
        title={editingLead ? 'Edit Lead' : 'Add Lead'}
        onClose={() => {
          setModalOpen(false);
          setEditingLead(null);
        }}
      >
        <LeadForm
          defaultValues={editingLead ?? undefined}
          submitLabel={editingLead ? 'Update Lead' : 'Create Lead'}
          onCancel={() => {
            setModalOpen(false);
            setEditingLead(null);
          }}
          onSubmit={async (formData) => {
            if (editingLead) {
              await updateMutation.mutateAsync({ id: editingLead.id, body: formData });
            } else {
              await createMutation.mutateAsync(formData);
            }
          }}
        />
      </Modal>

      <Modal open={!!deleteTarget} title="Delete Lead" onClose={() => setDeleteTarget(null)}>
        <p className="mb-6 text-ink-muted">
          Delete <strong className="text-ink">{deleteTarget?.name}</strong>? This cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="tertiary" onClick={() => setDeleteTarget(null)}>
            Cancel
          </Button>
          <Button
            variant="secondary"
            onClick={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
            loading={deleteMutation.isPending}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
