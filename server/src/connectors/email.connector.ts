import { Resend } from 'resend';
import { ConnectorExecutor } from './types';
import { getConnectionCredentials } from './getConnectionCredentials';

// Uses Resend's HTTPS API instead of raw SMTP — SMTP ports (25/465/587)
// are blocked on many free hosting tiers (incl. Render's free plan),
// but HTTPS (443) never is. Expects credentials shaped like:
// { "apiKey": "re_...", "from": "onboarding@resend.dev" }
export const emailConnector: ConnectorExecutor = async (config) => {
  const { connectionId, to, subject, body } = config || {};

  if (!to) {
    return { success: false, message: 'send_email action requires a "to" address' };
  }

  const credentials = await getConnectionCredentials(connectionId, 'email_smtp');
  const resend = new Resend(credentials.apiKey);

  const { data, error } = await resend.emails.send({
    from: credentials.from || 'onboarding@resend.dev',
    to,
    subject: subject || '(no subject)',
    text: body || '',
  });

  if (error) {
    return { success: false, message: error.message ?? 'Resend API error' };
  }

  return { success: true, message: `Email sent to ${to} (id: ${data?.id})` };
};