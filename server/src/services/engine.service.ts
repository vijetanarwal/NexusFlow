import prisma from '../config/db';
import { connectorRegistry } from '../connectors';
import { ExecutionContext } from '../connectors/types';
import { ActionType } from '../types/workflow.types';

// Creates the Execution row up front (status "pending"), before the
// queue/worker picks it up.
export const createPendingExecution = async (workflowId: string, requestUserId?: string) => {
  const workflow = await prisma.workflow.findUnique({ where: { id: workflowId } });

  if (!workflow) throw new Error('Workflow not found');
  if (workflow.userId !== null && workflow.userId !== requestUserId) {
    throw new Error('You do not have access to this workflow');
  }
  if (workflow.status !== 'active') {
    throw new Error(`Workflow is "${workflow.status}", not active — cannot execute`);
  }

  return prisma.execution.create({ data: { workflowId, status: 'pending' } });
};

// Runs one attempt of a workflow's action chain. Called by the BullMQ
// worker. Throws on failure so BullMQ's retry/backoff takes over.
export const executeWorkflowRun = async (
  workflowId: string,
  executionId: string,
  attemptNumber: number,
  isFinalAttempt: boolean
) => {
  const workflow = await prisma.workflow.findUnique({
    where: { id: workflowId },
    include: { actions: { orderBy: { sequence: 'asc' } } },
  });

  if (!workflow) throw new Error('Workflow not found');

  await prisma.execution.update({ where: { id: executionId }, data: { status: 'running' } });

  const context: ExecutionContext = {
    workflowId,
    executionId,
    data: { trigger: workflow.triggerConfig ?? {} },
  };

  for (const action of workflow.actions) {
    const executor = connectorRegistry[action.type as ActionType];

    let result: { success: boolean; message: string; data?: Record<string, any> };

    if (!executor) {
      result = { success: false, message: `No connector registered for "${action.type}"` };
    } else {
      try {
        result = await executor(action.config as Record<string, any>, context);
      } catch (err: any) {
        result = { success: false, message: err.message ?? 'Unknown connector error' };
      }
    }

    await prisma.log.create({
      data: {
        executionId,
        actionType: action.type,
        message: result.message,
        status: result.success ? 'success' : isFinalAttempt ? 'failed' : 'retrying',
        retryCount: attemptNumber - 1,
      },
    });

    if (result.data) context.data[action.type] = result.data;

    if (!result.success) {
      throw new Error(result.message);
    }
  }

  const execution = await prisma.execution.findUniqueOrThrow({ where: { id: executionId } });
  const endedAt = new Date();
  const duration = endedAt.getTime() - execution.startedAt.getTime();

  return prisma.execution.update({
    where: { id: executionId },
    data: { status: 'success', endedAt, duration },
    include: { logs: true },
  });
};

// Called once BullMQ has exhausted all retry attempts.
export const markExecutionFailed = async (executionId: string) => {
  const execution = await prisma.execution.findUniqueOrThrow({ where: { id: executionId } });
  const endedAt = new Date();
  const duration = endedAt.getTime() - execution.startedAt.getTime();

  return prisma.execution.update({
    where: { id: executionId },
    data: { status: 'failed', endedAt, duration },
  });
};

export const getExecutions = async () => {
  return prisma.execution.findMany({
    include: { workflow: { select: { name: true } } },
    orderBy: { startedAt: 'desc' },
  });
};

export const getExecutionById = async (id: string) => {
  return prisma.execution.findUnique({
    where: { id },
    include: { logs: { orderBy: { createdAt: 'asc' } }, workflow: { select: { name: true } } },
  });
};