import { Router } from 'express';
import {
  createWorkflowHandler,
  getWorkflowsHandler,
  getWorkflowByIdHandler,
  updateWorkflowHandler,
  deleteWorkflowHandler,
  pauseWorkflowHandler,
  resumeWorkflowHandler,
  duplicateWorkflowHandler,
  exportWorkflowHandler,
  importWorkflowHandler,
} from '../controllers/workflow.controller';

const router = Router();

// Static path first, so "/import" isn't swallowed by "/:id"
router.post('/import', importWorkflowHandler);

router.post('/', createWorkflowHandler);
router.get('/', getWorkflowsHandler);

router.get('/:id', getWorkflowByIdHandler);
router.put('/:id', updateWorkflowHandler);
router.delete('/:id', deleteWorkflowHandler);

router.patch('/:id/pause', pauseWorkflowHandler);
router.patch('/:id/resume', resumeWorkflowHandler);
router.post('/:id/duplicate', duplicateWorkflowHandler);
router.get('/:id/export', exportWorkflowHandler);

export default router;