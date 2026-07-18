import { Response } from 'express';
import * as workflowService from '../services/workflow.service';
import { AuthRequest } from '../types/auth.types';

const isAccessError = (err: any) => err.message === 'You do not have access to this workflow';

export const createWorkflowHandler = async (req: AuthRequest, res: Response) => {
  try {
    const workflow = await workflowService.createWorkflow({ ...req.body, userId: req.user?.id });
    res.status(201).json(workflow);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const getWorkflowsHandler = async (req: AuthRequest, res: Response) => {
  res.json(await workflowService.getWorkflows(req.user?.id));
};

export const getWorkflowByIdHandler = async (req: AuthRequest, res: Response) => {
  const workflow = await workflowService.getWorkflowById(req.params.id, req.user?.id);
  if (!workflow) {
    res.status(404).json({ error: 'Workflow not found' });
    return;
  }
  res.json(workflow);
};

export const updateWorkflowHandler = async (req: AuthRequest, res: Response) => {
  try {
    const workflow = await workflowService.updateWorkflow(req.params.id, req.body, req.user?.id);
    res.json(workflow);
  } catch (err: any) {
    res.status(isAccessError(err) ? 403 : 400).json({ error: err.message });
  }
};

export const deleteWorkflowHandler = async (req: AuthRequest, res: Response) => {
  try {
    await workflowService.deleteWorkflow(req.params.id, req.user?.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(isAccessError(err) ? 403 : 400).json({ error: err.message });
  }
};

export const pauseWorkflowHandler = async (req: AuthRequest, res: Response) => {
  try {
    res.json(await workflowService.pauseWorkflow(req.params.id, req.user?.id));
  } catch (err: any) {
    res.status(isAccessError(err) ? 403 : 400).json({ error: err.message });
  }
};

export const resumeWorkflowHandler = async (req: AuthRequest, res: Response) => {
  try {
    res.json(await workflowService.resumeWorkflow(req.params.id, req.user?.id));
  } catch (err: any) {
    res.status(isAccessError(err) ? 403 : 400).json({ error: err.message });
  }
};

export const duplicateWorkflowHandler = async (req: AuthRequest, res: Response) => {
  try {
    res.status(201).json(await workflowService.duplicateWorkflow(req.params.id, req.user?.id));
  } catch (err: any) {
    res.status(isAccessError(err) ? 403 : 400).json({ error: err.message });
  }
};

export const exportWorkflowHandler = async (req: AuthRequest, res: Response) => {
  try {
    res.json(await workflowService.exportWorkflow(req.params.id, req.user?.id));
  } catch (err: any) {
    res.status(isAccessError(err) ? 403 : 404).json({ error: err.message });
  }
};

export const importWorkflowHandler = async (req: AuthRequest, res: Response) => {
  try {
    const workflow = await workflowService.importWorkflow(req.body, req.user?.id);
    res.status(201).json(workflow);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};