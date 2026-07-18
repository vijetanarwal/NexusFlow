import { WebClient } from '@slack/web-api';
import { ConnectorExecutor } from './types';
import { getConnectionCredentials } from './getConnectionCredentials';

// Expects the Connection's `credentials` JSON to look like:
// { "botToken": "xoxb-...", "defaultChannel": "#general" }
export const slackConnector: ConnectorExecutor = async (config) => {
  const { connectionId, channel, message } = config || {};

  if (!message) {
    return { success: false, message: 'slack_message action requires a "message"' };
  }

  const credentials = await getConnectionCredentials(connectionId, 'slack');
  const client = new WebClient(credentials.botToken);

  const targetChannel = channel || credentials.defaultChannel || '#general';
  const result = await client.chat.postMessage({ channel: targetChannel, text: message });

  return {
    success: result.ok === true,
    message: `Slack message posted to ${targetChannel} (ts: ${result.ts})`,
  };
};