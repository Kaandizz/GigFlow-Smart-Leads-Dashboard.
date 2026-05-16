import type { LeadSource, LeadStatus } from '../types';

export const statusAccent: Record<LeadStatus, string> = {
  new: 'product-waypoint',
  contacted: 'product-vagrant',
  qualified: 'product-nomad',
  lost: 'product-consul',
};

export const sourceAccent: Record<LeadSource, string> = {
  website: 'product-terraform',
  instagram: 'product-boundary',
  referral: 'product-vault',
};

export const statusLabel: Record<LeadStatus, string> = {
  new: 'New',
  contacted: 'Contacted',
  qualified: 'Qualified',
  lost: 'Lost',
};

export const sourceLabel: Record<LeadSource, string> = {
  website: 'Website',
  instagram: 'Instagram',
  referral: 'Referral',
};

export const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
