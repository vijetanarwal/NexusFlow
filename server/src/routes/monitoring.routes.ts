import { Router } from 'express';
import { getDeadLetterJobsHandler, getQueueStatsHandler } from '../controllers/monitoring.controller';

const router = Router();

router.get('/dead-letter', getDeadLetterJobsHandler);
router.get('/stats', getQueueStatsHandler);

export default router;