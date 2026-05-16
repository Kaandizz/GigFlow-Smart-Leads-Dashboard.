import axios from 'axios';
import type {
  ApiResponse,
  AuthResponse,
  Lead,
  LeadFilters,
  PaginationMeta,
  User,
} from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/v1',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (!window.location.pathname.startsWith('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post<ApiResponse<AuthResponse>>('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post<ApiResponse<AuthResponse>>('/auth/login', data),
  me: () => api.get<ApiResponse<User>>('/auth/me'),
};

export const leadsApi = {
  list: (filters: LeadFilters) =>
    api.get<ApiResponse<Lead[]>>('/leads', {
      params: { ...filters, limit: 10 },
    }),
  get: (id: string) => api.get<ApiResponse<Lead>>(`/leads/${id}`),
  create: (data: Omit<Lead, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>) =>
    api.post<ApiResponse<Lead>>('/leads', data),
  update: (id: string, data: Partial<Lead>) => api.patch<ApiResponse<Lead>>(`/leads/${id}`, data),
  delete: (id: string) => api.delete<ApiResponse<{ message: string }>>(`/leads/${id}`),
  export: (filters: Omit<LeadFilters, 'page'>) =>
    api.get('/leads/export', { params: { ...filters, limit: 10 }, responseType: 'blob' }),
};

export type { PaginationMeta };

export default api;
