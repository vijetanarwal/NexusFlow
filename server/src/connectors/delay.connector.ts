import { ConnectorExecutor } from './types';

export const delayConnector: ConnectorExecutor = async (config) => {
  const ms = Number(config?.ms) || 1000;
  await new Promise((resolve) => setTimeout(resolve, ms));
  return { success: true, message: `Delayed for ${ms}ms` };
};