import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import logger from './utils/logger';
import './workers/workflow.worker';

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`NexusFlow server running on http://localhost:${PORT}`);
  logger.info(`API docs available at http://localhost:${PORT}/api-docs`);
});