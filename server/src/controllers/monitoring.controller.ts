import { Request, Response } from 'express';
import { deadLetterQueue } from '../queues/deadLetter.queue';
import { workflowQueue } from '../queues/workflow.queue';
import prisma from '../config/db';

export const getDeadLetterJobsHandler = async (_req: Request, res: Response) => {
  const jobs = await deadLetterQueue.getJobs(['waiting', 'active', 'delayed']);
  res.json(jobs.map((job) => ({ id: job.id, ...job.data, queuedAt: job.timestamp })));
};

export const getQueueStatsHandler = async (_req: Request, res: Response) => {
  const counts = await workflowQueue.getJobCounts('waiting', 'active', 'completed', 'failed', 'delayed');
  const deadLetterCount = await deadLetterQueue.getJobCounts('waiting');

  const [totalWorkflows, runningExecutions, failedExecutions, successExecutions] = await Promise.all([
    prisma.workflow.count(),
    prisma.execution.count({ where: { status: 'running' } }),
    prisma.execution.count({ where: { status: 'failed' } }),
    prisma.execution.count({ where: { status: 'success' } }),
  ]);

  res.json({
    queue: counts,
    deadLetterWaiting: deadLetterCount.waiting ?? 0,
    dashboard: { totalWorkflows, runningExecutions, failedExecutions, successExecutions },
  });
};