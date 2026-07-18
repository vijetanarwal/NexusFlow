import { ConnectorExecutor } from './types';

// Generic outbound HTTP call — real from day one, no stored
// credentials needed, just a URL.
export const httpConnector: ConnectorExecutor = async (config) => {
  const { url, method = 'GET', headers = {}, body } = config || {};

  if (!url) {
    return { success: false, message: 'http_request action requires a "url" in config' };
  }

  const response = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const responseData = await response.json().catch(() => null);

  return {
    success: response.ok,
    message: `HTTP ${response.status} from ${url}`,
    data: { status: response.status, responseData },
  };
};