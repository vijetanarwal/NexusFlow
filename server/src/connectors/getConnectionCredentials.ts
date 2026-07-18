import prisma from '../config/db';

// Shared helper — every real connector calls this first to fetch and
// validate its saved credentials from the Connections table.
export const getConnectionCredentials = async (
  connectionId: string | undefined,
  expectedType: string
): Promise<Record<string, any>> => {
  if (!connectionId) {
    throw new Error(`This action requires a "connectionId" pointing to a saved "${expectedType}" connection`);
  }

  const connection = await prisma.connection.findUnique({ where: { id: connectionId } });

  if (!connection) {
    throw new Error(`Connection "${connectionId}" not found`);
  }

  if (connection.type !== expectedType) {
    throw new Error(`Connection "${connectionId}" is type "${connection.type}", expected "${expectedType}"`);
  }

  if (connection.status !== 'connected') {
    throw new Error(`Connection "${connectionId}" is not connected (status: "${connection.status}")`);
  }

  return (connection.credentials as Record<string, any>) ?? {};
};