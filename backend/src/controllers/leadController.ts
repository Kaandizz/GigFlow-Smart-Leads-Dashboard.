import type { Response } from 'express';
import * as leadService from '../services/leadService.js';
import { sendSuccess, sendMessage } from '../utils/sendResponse.js';
import type { AuthRequest, LeadQueryParams } from '../types/index.js';

export const listLeads = async (req: AuthRequest, res: Response): Promise<void> => {
  const result = await leadService.listLeads(req.user!, req.query as LeadQueryParams);
  sendSuccess(res, result.data, 200, result.meta);
};

export const getLead = async (req: AuthRequest, res: Response): Promise<void> => {
  const lead = await leadService.getLeadById(req.user!, req.params.id as string);
  sendSuccess(res, lead);
};

export const createLead = async (req: AuthRequest, res: Response): Promise<void> => {
  const lead = await leadService.createLead(req.user!, req.body);
  sendSuccess(res, lead, 201);
};

export const updateLead = async (req: AuthRequest, res: Response): Promise<void> => {
  const lead = await leadService.updateLead(req.user!, req.params.id as string, req.body);
  sendSuccess(res, lead);
};

export const deleteLead = async (req: AuthRequest, res: Response): Promise<void> => {
  await leadService.deleteLead(req.user!, req.params.id as string);
  sendMessage(res, 'Lead deleted successfully');
};

export const exportLeads = async (req: AuthRequest, res: Response): Promise<void> => {
  const csv = await leadService.exportLeadsCsv(req.user!, req.query as LeadQueryParams);
  const filename = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(csv);
};
