import { apiClient } from './client';

interface AuthResponse {
  user: { id: string; email: string; name?: string | null };
  accessToken: string;
  refreshToken: string;
}

export const registerRequest = (name: string, email: string, password: string) =>
  apiClient.post<AuthResponse>('/auth/register', { name, email, password }).then((r) => r.data);

export const loginRequest = (email: string, password: string) =>
  apiClient.post<AuthResponse>('/auth/login', { email, password }).then((r) => r.data);

export const logoutRequest = () => apiClient.post('/auth/logout');