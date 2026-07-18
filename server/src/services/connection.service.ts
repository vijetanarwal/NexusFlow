import prisma from '../config/db';
import { testConnection, ConnectionTestResult } from '../connectors/testConnection';

export interface CreateConnectionInput {
  name: string;
  type: string; // slack | github | email_smtp | webhook | rest_api | google_sheets
  credentials: Record<string, any>;
}

export const createConnection = async (data: CreateConnectionInput) => {
  const verification: ConnectionTestResult = await testConnection(data.type, data.credentials);

  const connection = await prisma.connection.create({
    data: {
      name: data.name,
      type: data.type,
      credentials: data.credentials,
      status: verification.success ? 'connected' : 'error',
      lastSyncAt: verification.success ? new Date() : null,
    },
  });

  // Not persisted in the DB — returned once so the UI can show the
  // person *why* this connection just succeeded or failed.
  return { ...connection, verification };
};

export const getConnections = async () => {
  // Never return raw credentials in a list view
  return prisma.connection.findMany({
    select: { id: true, name: true, type: true, status: true, lastSyncAt: true, createdAt: true },
    orderBy: { createdAt: 'desc' },
  });
};

export const getConnectionById = async (id: string) => {
  return prisma.connection.findUnique({
    where: { id },
    select: { id: true, name: true, type: true, status: true, lastSyncAt: true, createdAt: true },
  });
};

export const deleteConnection = async (id: string) => {
  return prisma.connection.delete({ where: { id } });
};