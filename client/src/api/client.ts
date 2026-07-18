import axios from 'axios';

// In dev, Vite's proxy handles "/api" → localhost:5000.
// In the production build (served as static files via `serve`), there's
// no proxy, so we need the full backend URL — baked in at build time.
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('nexusflow_access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});