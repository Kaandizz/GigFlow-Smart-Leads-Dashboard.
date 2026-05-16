import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { TopNav } from '../components/layout/TopNav';
import { Footer } from '../components/layout/Footer';
import { Eyebrow } from '../components/ui/Eyebrow';
import { FeatureCard } from '../components/ui/FeatureCard';
import { ProductPill } from '../components/ui/ProductPill';
import { Spinner } from '../components/ui/Spinner';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { leadsApi } from '../services/api';
import {
  formatDate,
  sourceAccent,
  sourceLabel,
  statusAccent,
  statusLabel,
} from '../utils/accentMap';

export function LeadDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['lead', id],
    queryFn: async () => {
      const res = await leadsApi.get(id!);
      return res.data.data;
    },
    enabled: !!id,
  });

  if (!user) return null;

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <TopNav user={user} onLogout={logout} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8 lg:px-8">
        <Link to="/leads" className="mb-6 inline-block text-sm text-accent-blue hover:underline">
          ← Back to leads
        </Link>
        <Eyebrow>LEAD DETAIL</Eyebrow>
        {isLoading && <Spinner />}
        {isError && (
          <p className="text-semantic-error">Lead not found or access denied.</p>
        )}
        {data && (
          <FeatureCard>
            <h1 className="mb-2 text-[28px] font-semibold leading-[1.21] text-ink">{data.name}</h1>
            <p className="mb-6 text-ink-muted">{data.email}</p>
            <div className="mb-6 flex flex-wrap gap-2">
              <ProductPill label={statusLabel[data.status]} accent={statusAccent[data.status]} />
              <ProductPill label={sourceLabel[data.source]} accent={sourceAccent[data.source]} />
            </div>
            <dl className="grid gap-4 text-sm">
              <div>
                <dt className="text-ink-subtle">Created</dt>
                <dd className="text-ink">{formatDate(data.createdAt)}</dd>
              </div>
              <div>
                <dt className="text-ink-subtle">Last updated</dt>
                <dd className="text-ink">{formatDate(data.updatedAt)}</dd>
              </div>
            </dl>
            <Button className="mt-8" onClick={() => navigate('/leads')}>
              Back to dashboard
            </Button>
          </FeatureCard>
        )}
      </main>
      <Footer />
    </div>
  );
}
