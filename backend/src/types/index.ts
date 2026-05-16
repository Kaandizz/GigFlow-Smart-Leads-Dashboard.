import type { Request } from 'express';

export type UserRole = 'admin' | 'sales';

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'lost';

export type LeadSource = 'website' | 'instagram' | 'referral';

export type SortOrder = 'latest' | 'oldest';

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface LeadQueryParams {
  page?: number;
  limit?: number;
  status?: LeadStatus;
  source?: LeadSource;
  search?: string;
  sort?: SortOrder;
}
