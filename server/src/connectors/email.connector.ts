import nodemailer from 'nodemailer';
import { ConnectorExecutor } from './types';
import { getConnectionCredentials } from './getConnectionCredentials';

// Expects the Connection's `credentials` JSON to look like:
// { "host": "smtp.gmail.com", "port": 465, "secure": true, "user": "...", "pass": "...", "from": "NexusFlow <you@x.com>" }
export const emailConnector: ConnectorExecutor = async (config) => {
  const { connectionId, to, subject, body } = config || {};

  if (!to) {
    return { success: false, message: 'send_email action requires a "to" address' };
  }

  const credentials = await getConnectionCredentials(connectionId, 'email_smtp');

  const transporter = nodemailer.createTransport({
    host: credentials.host,
    port: credentials.port,
    secure: credentials.secure ?? true,
    auth: { user: credentials.user, pass: credentials.pass },
  });

  const info = await transporter.sendMail({
    from: credentials.from || credentials.user,
    to,
    subject: subject || '(no subject)',
    text: body || '',
  });

  return { success: true, message: `Email sent to ${to} (messageId: ${info.messageId})` };
};