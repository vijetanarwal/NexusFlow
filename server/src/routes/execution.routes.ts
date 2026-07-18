import { Router } from 'express';
import {
  executeWorkflowHandler,
  getExecutionsHandler,
  getExecutionByIdHandler,
} from '../controllers/execution.controller';

const router = Router();

router.post('/execute/:workflowId', executeWorkflowHandler);
router.get('/executions', getExecutionsHandler);
router.get('/execution/:id', getExecutionByIdHandler);

export default router;