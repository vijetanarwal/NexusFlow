import { ConnectorExecutor } from './types';

// Reshapes data flowing through the chain using a dot-path mapping,
// e.g. { "email": "trigger.user.email" }
const getByPath = (obj: any, path: string) =>
  path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);

export const transformConnector: ConnectorExecutor = async (config, context) => {
  const mapping: Record<string, string> = config?.mapping || {};
  const transformed: Record<string, any> = {};

  for (const [outputKey, inputPath] of Object.entries(mapping)) {
    transformed[outputKey] = getByPath(context.data, inputPath);
  }

  return { success: true, message: 'Data transformed', data: transformed };
};