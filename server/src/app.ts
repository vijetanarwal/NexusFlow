import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import workflowRoutes from './routes/workflow.routes';
import executionRoutes from './routes/execution.routes';
import webhookRoutes from './routes/webhook.routes';
import monitoringRoutes from './routes/monitoring.routes';
import connectionRoutes from './routes/connection.routes';
import authRoutes from './routes/auth.routes';
import { optionalAuth } from './middlewares/auth.middleware';
import { apiLimiter, authLimiter } from './middlewares/rateLimiter';
import { httpLogStream } from './utils/logger';
import { swaggerDocument } from './config/swagger';

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('combined', { stream: httpLogStream }));
app.use(express.json());
app.use(apiLimiter);
app.use(optionalAuth); // attaches req.user if present — never blocks

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/workflows', workflowRoutes);
app.use('/api/connections', connectionRoutes);
app.use('/api', executionRoutes);
app.use('/api/monitoring', monitoringRoutes);
app.use('/webhook', webhookRoutes);

export default app;