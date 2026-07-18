import { apiClient } from './client';
import type { Connection, ConnectionCreateResult } from '@/types';

export const fetchConnections = async (): Promise<Connection[]> => {
  const { data } = await apiClient.get('/connections');
  return data;
};

export const createConnection = async (payload: {
  name: string;
  type: string;
  credentials: Record<string, any>;
}): Promise<ConnectionCreateResult> => {
  const { data } = await apiClient.post('/connections', payload);
  return data;
};

export const deleteConnection = async (id: string) => {
  await apiClient.delete(`/connections/${id}`);
};