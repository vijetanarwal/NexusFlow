import { apiClient } from './client';

export interface QueueStats {
  queue: { waiting: number; active: number; completed: number; failed: number; delayed: number };
  deadLetterWaiting: number;
  dashboard: {
    totalWorkflows: number;
    runningExecutions: number;
    failedExecutions: number;
    successExecutions: number;
  };
}

export const fetchQueueStats = async (): Promise<QueueStats> => {
  const { data } = await apiClient.get('/monitoring/stats');
  return data;
};

export const fetchExecutions = async () => {
  const { data } = await apiClient.get('/executions');
  return data;
};

export const fetchExecutionById = async (id: string) => {
  const { data } = await apiClient.get(`/execution/${id}`);
  return data;
};