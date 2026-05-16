import type { Response } from 'express';
import type { PaginationMeta } from '../types/index.js';

export const sendSuccess = <T>(
  res: Response,
  data: T,
  statusCode = 200,
  meta?: PaginationMeta
): void => {
  res.status(statusCode).json({
    success: true,
    data,
    ...(meta ? { meta } : {}),
  });
};

export const sendMessage = (res: Response, message: string, statusCode = 200): void => {
  res.status(statusCode).json({ success: true, message });
};
