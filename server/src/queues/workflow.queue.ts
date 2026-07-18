import { Queue } from 'bullmq';
import connection from '../config/redis';

export interface WorkflowJobData {
  workflowId: string;
  executionId: string;
}

export const WORKFLOW_QUEUE_NAME = 'workflow-execution';

export const workflowQueue = new Queue<WorkflowJobData>(WORKFLOW_QUEUE_NAME, {
  connection,
  defaultJobOptions: {
    attempts: 3, // Retry 1 → Retry 2 → Retry 3 (PRD retry strategy)
    backoff: { type: 'exponential', delay: 2000 }, // 2s, 4s, 8s
    removeOnComplete: { count: 500 },
    removeOnFail: false, // keep until the dead-letter handler processes it
  },
});

export const enqueueWorkflowExecution = async (data: WorkflowJobData) => {
  return workflowQueue.add('run-workflow', data);
};