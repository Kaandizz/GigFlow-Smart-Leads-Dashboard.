import type { Response } from 'express';
import * as authService from '../services/authService.js';
import { sendSuccess } from '../utils/sendResponse.js';
import type { AuthRequest } from '../types/index.js';

export const register = async (req: AuthRequest, res: Response): Promise<void> => {
  const { name, email, password } = req.body as {
    name: string;
    email: string;
    password: string;
  };
  const result = await authService.register(name, email, password);
  sendSuccess(res, result, 201);
};

export const login = async (req: AuthRequest, res: Response): Promise<void> => {
  const { email, password } = req.body as { email: string; password: string };
  const result = await authService.login(email, password);
  sendSuccess(res, result);
};

export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
  const user = await authService.getMe(req.user!.userId);
  sendSuccess(res, user);
};
