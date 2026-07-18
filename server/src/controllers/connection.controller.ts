import { Request, Response } from 'express';
import * as connectionService from '../services/connection.service';

export const createConnectionHandler = async (req: Request, res: Response) => {
  try {
    const connection = await connectionService.createConnection(req.body);
    res.status(201).json(connection);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const getConnectionsHandler = async (_req: Request, res: Response) => {
  res.json(await connectionService.getConnections());
};

export const getConnectionByIdHandler = async (req: Request, res: Response) => {
  const connection = await connectionService.getConnectionById(req.params.id);
  if (!connection) {
    res.status(404).json({ error: 'Connection not found' });
    return;
  }
  res.json(connection);
};

export const deleteConnectionHandler = async (req: Request, res: Response) => {
  try {
    await connectionService.deleteConnection(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};