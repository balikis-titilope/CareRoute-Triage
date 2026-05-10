import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthResponse, IntakeSubmission, IntakeResponse, IntakeListResponse } from '../types';

// ─── API Client ───────────────────────────────────────────────────────────────

export const api = axios.create({
  baseURL: 'http://localhost:4000',
  timeout: 60000, // 60s — Gemini can be slow
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token from storage on every request
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('careroute_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Auth ─────────────────────────────────────────────────────────────────────

export const authApi = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>('/api/auth/login', { email, password });
    return data;
  },

  register: async (email: string, password: string, role = 'patient'): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>('/api/auth/register', { email, password, role });
    return data;
  },

  me: async (): Promise<AuthResponse['user']> => {
    const { data } = await api.get<{ user: AuthResponse['user'] }>('/api/auth/me');
    return data.user;
  },
};

// ─── Intake ───────────────────────────────────────────────────────────────────

export const intakeApi = {
  submit: async (body: IntakeSubmission): Promise<IntakeResponse> => {
    const { data } = await api.post<IntakeResponse>('/api/intake', body);
    return data;
  },

  list: async (page = 1, limit = 20): Promise<IntakeListResponse> => {
    const { data } = await api.get<IntakeListResponse>('/api/intakes', {
      params: { page, limit },
    });
    return data;
  },

  getById: async (id: string) => {
    const { data } = await api.get(`/api/intakes/${id}`);
    return data;
  },
};
