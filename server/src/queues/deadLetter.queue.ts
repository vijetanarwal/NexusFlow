import { Queue } from 'bullmq';
import connection from '../config/redis';

export interface DeadLetterJobData {
  workflowId: string;
  executionId: string;
  failedReason: string;
  attemptsMade: number;
}

export const DEAD_LETTER_QUEUE_NAME = 'workflow-dead-letter';

export const deadLetterQueue = new Queue<DeadLetterJobData>(DEAD_LETTER_QUEUE_NAME, { connection });

export const sendToDeadLetterQueue = async (data: DeadLetterJobData) => {
  return deadLetterQueue.add('dead-letter', data);
};