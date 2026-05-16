import type { FilterQuery } from 'mongoose';
import { Lead, type ILead } from '../models/Lead.js';
import { ApiError } from '../utils/ApiError.js';
import { buildPaginationMeta } from '../utils/pagination.js';
import type { JwtPayload, LeadQueryParams, PaginationMeta } from '../types/index.js';

export const buildLeadFilter = (
  user: JwtPayload,
  query: LeadQueryParams
): FilterQuery<ILead> => {
  const filter: FilterQuery<ILead> = {};

  if (user.role === 'sales') {
    filter.createdBy = user.userId;
  }

  if (query.status) filter.status = query.status;
  if (query.source) filter.source = query.source;

  if (query.search) {
    filter.$or = [
      { name: { $regex: query.search, $options: 'i' } },
      { email: { $regex: query.search, $options: 'i' } },
    ];
  }

  return filter;
};

const toPublicLead = (lead: ILead) => ({
  id: lead._id.toString(),
  name: lead.name,
  email: lead.email,
  status: lead.status,
  source: lead.source,
  createdBy: lead.createdBy.toString(),
  createdAt: lead.createdAt,
  updatedAt: lead.updatedAt,
});

export const listLeads = async (user: JwtPayload, query: LeadQueryParams) => {
  const page = query.page ?? 1;
  const limit = query.limit ?? 10;
  const filter = buildLeadFilter(user, query);
  const sort = query.sort === 'oldest' ? { createdAt: 1 as const } : { createdAt: -1 as const };
  const skip = (page - 1) * limit;

  const [leads, total] = await Promise.all([
    Lead.find(filter).sort(sort).skip(skip).limit(limit).lean(),
    Lead.countDocuments(filter),
  ]);

  const meta: PaginationMeta = buildPaginationMeta(page, limit, total);
  return {
    data: leads.map((l) => ({
      id: l._id.toString(),
      name: l.name,
      email: l.email,
      status: l.status,
      source: l.source,
      createdBy: l.createdBy.toString(),
      createdAt: l.createdAt,
      updatedAt: l.updatedAt,
    })),
    meta,
  };
};

export const getLeadById = async (user: JwtPayload, id: string) => {
  const lead = await Lead.findById(id);
  if (!lead) throw new ApiError(404, 'Lead not found');

  if (user.role === 'sales' && lead.createdBy.toString() !== user.userId) {
    throw new ApiError(403, 'Access denied');
  }

  return toPublicLead(lead);
};

export const createLead = async (
  user: JwtPayload,
  data: { name: string; email: string; status?: string; source: string }
) => {
  const lead = await Lead.create({
    ...data,
    createdBy: user.userId,
  });
  return toPublicLead(lead);
};

export const updateLead = async (
  user: JwtPayload,
  id: string,
  data: Partial<{ name: string; email: string; status: string; source: string }>
) => {
  const lead = await Lead.findById(id);
  if (!lead) throw new ApiError(404, 'Lead not found');

  if (user.role === 'sales' && lead.createdBy.toString() !== user.userId) {
    throw new ApiError(403, 'Access denied');
  }

  Object.assign(lead, data);
  await lead.save();
  return toPublicLead(lead);
};

export const deleteLead = async (user: JwtPayload, id: string) => {
  const lead = await Lead.findById(id);
  if (!lead) throw new ApiError(404, 'Lead not found');

  if (user.role === 'sales' && lead.createdBy.toString() !== user.userId) {
    throw new ApiError(403, 'Access denied');
  }

  await lead.deleteOne();
};

export const exportLeadsCsv = async (user: JwtPayload, query: LeadQueryParams): Promise<string> => {
  const filter = buildLeadFilter(user, query);
  const sort = query.sort === 'oldest' ? { createdAt: 1 as const } : { createdAt: -1 as const };
  const leads = await Lead.find(filter).sort(sort).lean();

  const header = 'Name,Email,Status,Source,Created At';
  const rows = leads.map((l) => {
    const date = new Date(l.createdAt).toISOString();
    const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
    return [escape(l.name), escape(l.email), l.status, l.source, date].join(',');
  });

  return [header, ...rows].join('\n');
};
