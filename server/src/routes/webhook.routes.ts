import { Router } from 'express';
import { webhookTriggerHandler } from '../controllers/execution.controller';

const router = Router();

router.post('/:id', webhookTriggerHandler);

export default router;