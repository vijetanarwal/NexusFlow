import prisma from '../config/db';
import {
  CreateWorkflowInput,
  ExportedWorkflow,
  TriggerType,
  ActionType,
} from '../types/workflow.types';

// A workflow with no owner (userId === null) is "guest/shared" — visible
// and usable by everyone. A workflow with an owner is private to that
// user only.
const canAccessWorkflow = (workflow: { userId: string | null }, requestUserId?: string) => {
  return workflow.userId === null || workflow.userId === requestUserId;
};

const assertWorkflowAccess = async (id: string, requestUserId?: string) => {
  const workflow = await prisma.workflow.findUnique({ where: { id }, select: { userId: true } });
  if (!workflow) throw new Error('Workflow not found');
  if (!canAccessWorkflow(workflow, requestUserId)) {
    throw new Error('You do not have access to this workflow');
  }
};

export const createWorkflow = async (data: CreateWorkflowInput) => {
  return prisma.workflow.create({
    data: {
      userId: data.userId,
      name: data.name,
      description: data.description,
      triggerType: data.triggerType,
      triggerConfig: data.triggerConfig,
      status: 'active',
      actions: {
        create: data.actions.map((action) => ({
          type: action.type,
          sequence: action.sequence,
          config: action.config,
        })),
      },
    },
    include: { actions: true },
  });
};

// Logged-in users see their own workflows + shared/guest ones.
// Guests only see shared/guest workflows.
export const getWorkflows = async (requestUserId?: string) => {
  return prisma.workflow.findMany({
    where: requestUserId ? { OR: [{ userId: null }, { userId: requestUserId }] } : { userId: null },
    include: { actions: true },
    orderBy: { createdAt: 'desc' },
  });
};

export const getWorkflowById = async (id: string, requestUserId?: string) => {
  const workflow = await prisma.workflow.findUnique({
    where: { id },
    include: { actions: { orderBy: { sequence: 'asc' } }, executions: true },
  });

  if (!workflow) return null;
  if (!canAccessWorkflow(workflow, requestUserId)) return null; // hide existence from non-owners

  return workflow;
};

export const updateWorkflow = async (
  id: string,
  data: Partial<CreateWorkflowInput>,
  requestUserId?: string
) => {
  await assertWorkflowAccess(id, requestUserId);
  return prisma.workflow.update({
    where: { id },
    data: {
      name: data.name,
      description: data.description,
      triggerType: data.triggerType,
      triggerConfig: data.triggerConfig,
    },
  });
};

export const deleteWorkflow = async (id: string, requestUserId?: string) => {
  await assertWorkflowAccess(id, requestUserId);
  return prisma.workflow.delete({ where: { id } });
};

export const pauseWorkflow = async (id: string, requestUserId?: string) => {
  await assertWorkflowAccess(id, requestUserId);
  return prisma.workflow.update({ where: { id }, data: { status: 'paused' } });
};

export const resumeWorkflow = async (id: string, requestUserId?: string) => {
  await assertWorkflowAccess(id, requestUserId);
  return prisma.workflow.update({ where: { id }, data: { status: 'active' } });
};

export const duplicateWorkflow = async (id: string, requestUserId?: string) => {
  await assertWorkflowAccess(id, requestUserId);

  const original = await prisma.workflow.findUnique({ where: { id }, include: { actions: true } });
  if (!original) throw new Error('Workflow not found');

  return prisma.workflow.create({
    data: {
      userId: requestUserId ?? null, // the copy belongs to whoever duplicated it
      name: `${original.name} (copy)`,
      description: original.description,
      triggerType: original.triggerType,
      triggerConfig: original.triggerConfig as any,
      status: 'inactive',
      actions: {
        create: original.actions.map((a) => ({ type: a.type, sequence: a.sequence, config: a.config as any })),
      },
    },
    include: { actions: true },
  });
};

export const exportWorkflow = async (id: string, requestUserId?: string): Promise<ExportedWorkflow> => {
  await assertWorkflowAccess(id, requestUserId);

  const workflow = await prisma.workflow.findUnique({
    where: { id },
    include: { actions: { orderBy: { sequence: 'asc' } } },
  });
  if (!workflow) throw new Error('Workflow not found');

  return {
    name: workflow.name,
    description: workflow.description,
    triggerType: workflow.triggerType as TriggerType,
    triggerConfig: workflow.triggerConfig as Record<string, any> | null,
    actions: workflow.actions.map((a) => ({
      type: a.type as ActionType,
      sequence: a.sequence,
      config: a.config as Record<string, any> | null,
    })),
  };
};

export const importWorkflow = async (data: ExportedWorkflow, requestUserId?: string) => {
  return createWorkflow({
    userId: requestUserId,
    name: data.name,
    description: data.description ?? undefined,
    triggerType: data.triggerType,
    triggerConfig: data.triggerConfig ?? undefined,
    actions: data.actions.map((a) => ({ type: a.type, sequence: a.sequence, config: a.config ?? undefined })),
  });
};