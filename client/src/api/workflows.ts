import { apiClient } from './client';
import type { Workflow } from '@/types';

export const fetchWorkflows = async (): Promise<Workflow[]> => {
  const { data } = await apiClient.get('/workflows');
  return data;
};

export const fetchWorkflowById = async (id: string): Promise<Workflow> => {
  const { data } = await apiClient.get(`/workflows/${id}`);
  return data;
};

export const createWorkflow = async (payload: Partial<Workflow>) => {
  const { data } = await apiClient.post('/workflows', payload);
  return data;
};

export const pauseWorkflow = async (id: string) => {
  const { data } = await apiClient.patch(`/workflows/${id}/pause`);
  return data;
};

export const resumeWorkflow = async (id: string) => {
  const { data } = await apiClient.patch(`/workflows/${id}/resume`);
  return data;
};

export const duplicateWorkflow = async (id: string) => {
  const { data } = await apiClient.post(`/workflows/${id}/duplicate`);
  return data;
};

export const deleteWorkflow = async (id: string) => {
  await apiClient.delete(`/workflows/${id}`);
};

export const executeWorkflow = async (id: string) => {
  const { data } = await apiClient.post(`/execute/${id}`);
  return data;
};