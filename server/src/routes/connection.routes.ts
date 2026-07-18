import { Router } from 'express';
import {
  createConnectionHandler,
  getConnectionsHandler,
  getConnectionByIdHandler,
  deleteConnectionHandler,
} from '../controllers/connection.controller';

const router = Router();

router.post('/', createConnectionHandler);
router.get('/', getConnectionsHandler);
router.get('/:id', getConnectionByIdHandler);
router.delete('/:id', deleteConnectionHandler);

export default router;