import { Response } from 'express';
import * as engineService from '../services/engine.service';
import { enqueueWorkflowExecution } from '../queues/workflow.queue';
import { AuthRequest } from '../types/auth.types';

const queueExecution = async (workflowId: string, requestUserId?: string) => {
  const execution = await engineService.createPendingExecution(workflowId, requestUserId);
  await enqueueWorkflowExecution({ workflowId, executionId: execution.id });
  return execution;
};

export const executeWorkflowHandler = async (req: AuthRequest, res: Response) => {
  try {
    const execution = await queueExecution(req.params.workflowId, req.user?.id);
    res.status(202).json({ message: 'Execution queued', executionId: execution.id, status: execution.status });
  } catch (err: any) {
    res.status(err.message === 'You do not have access to this workflow' ? 403 : 400).json({ error: err.message });
  }
};

export const webhookTriggerHandler = async (req: AuthRequest, res: Response) => {
  try {
    const execution = await queueExecution(req.params.id, req.user?.id);
    res.status(202).json({ message: 'Execution queued', executionId: execution.id, status: execution.status });
  } catch (err: any) {
    res.status(err.message === 'You do not have access to this workflow' ? 403 : 400).json({ error: err.message });
  }
};

export const getExecutionsHandler = async (_req: AuthRequest, res: Response) => {
  res.json(await engineService.getExecutions());
};

export const getExecutionByIdHandler = async (req: AuthRequest, res: Response) => {
  const execution = await engineService.getExecutionById(req.params.id);
  if (!execution) {
    res.status(404).json({ error: 'Execution not found' });
    return;
  }
  res.json(execution);
};