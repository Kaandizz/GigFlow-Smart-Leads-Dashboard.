import { z } from 'zod';

const leadStatus = z.enum(['new', 'contacted', 'qualified', 'lost']);
const leadSource = z.enum(['website', 'instagram', 'referral']);
const sortOrder = z.enum(['latest', 'oldest']);

export const createLeadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').trim(),
  email: z.string().email('Invalid email address'),
  status: leadStatus.optional().default('new'),
  source: leadSource,
});

export const updateLeadSchema = z
  .object({
    name: z.string().min(2).trim().optional(),
    email: z.string().email().optional(),
    status: leadStatus.optional(),
    source: leadSource.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

export const leadQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(10).default(10),
  status: leadStatus.optional(),
  source: leadSource.optional(),
  search: z.string().trim().optional(),
  sort: sortOrder.default('latest'),
});

export const leadIdSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid lead ID'),
});
