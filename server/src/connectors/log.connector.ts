import { ConnectorExecutor } from './types';

// Simplest action — writes a message to the execution log. Useful for
// testing workflows without needing any external service.
export const logConnector: ConnectorExecutor = async (config) => {
  const message = config?.message ?? 'Log action executed';
  console.log(`[log connector] ${message}`);
  return { success: true, message };
};