import { Worker, Job } from 'bullmq';
import connection from '../config/redis';
import { WORKFLOW_QUEUE_NAME, WorkflowJobData } from '../queues/workflow.queue';
import { sendToDeadLetterQueue } from '../queues/deadLetter.queue';
import { executeWorkflowRun, markExecutionFailed } from '../services/engine.service';
import prisma from '../config/db';
import logger from '../utils/logger';

const MAX_ATTEMPTS = 3;

export const workflowWorker = new Worker<WorkflowJobData>(
  WORKFLOW_QUEUE_NAME,
  async (job: Job<WorkflowJobData>) => {
    const { workflowId, executionId } = job.data;
    const attemptNumber = job.attemptsMade + 1;
    const isFinalAttempt = attemptNumber >= MAX_ATTEMPTS;

    return executeWorkflowRun(workflowId, executionId, attemptNumber, isFinalAttempt);
  },
  { connection, concurrency: 5 }
);

workflowWorker.on('completed', (job) => {
  console.log(`[worker] Execution ${job.data.executionId} completed successfully`);
});

workflowWorker.on('completed', (job) => {
  logger.info(`Execution ${job.data.executionId} completed successfully`);
});

workflowWorker.on('failed', async (job, err) => {
  if (!job) return;

  const { workflowId, executionId } = job.data;
  const attemptsMade = job.attemptsMade;
  const maxAttempts = job.opts.attempts ?? MAX_ATTEMPTS;

  logger.error(`Execution ${executionId} failed (${attemptsMade}/${maxAttempts}): ${err.message}`);
  if (attemptsMade >= maxAttempts) {
    await markExecutionFailed(executionId);

    await prisma.log.create({
      data: {
        executionId,
        message: `Moved to Dead Letter Queue after ${attemptsMade} failed attempts: ${err.message}`,
        status: 'failed',
        retryCount: attemptsMade,
      },
    });

    await sendToDeadLetterQueue({ workflowId, executionId, failedReason: err.message, attemptsMade });
  }
});