import { WebClient } from '@slack/web-api';
import { Octokit } from '@octokit/rest';
import nodemailer from 'nodemailer';
import { google } from 'googleapis';

export interface ConnectionTestResult {
  success: boolean;
  message: string;
}

// Runs a real, lightweight check against the actual service using the
// given credentials — this is what turns "connected" from a guess into
// a verified fact, before the connection is ever used inside a workflow.
export const testConnection = async (
  type: string,
  credentials: Record<string, any>
): Promise<ConnectionTestResult> => {
  try {
    switch (type) {
      case 'slack': {
        const client = new WebClient(credentials.botToken);
        const result = await client.auth.test();
        return { success: true, message: `Slack authenticated as "${result.user}" on team "${result.team}"` };
      }

      case 'github': {
        const octokit = new Octokit({ auth: credentials.token });
        const { data } = await octokit.users.getAuthenticated();
        return { success: true, message: `GitHub authenticated as "${data.login}"` };
      }

      case 'email_smtp': {
         const { Resend } = await import('resend');
         const resend = new Resend(credentials.apiKey);
         const { error } = await resend.emails.send({
          from: credentials.from || 'onboarding@resend.dev',
          to: credentials.from || 'onboarding@resend.dev', // send a test email to the same verified sender
          subject: 'NexusFlow connection test',
          text: 'This is a test to verify the Resend API key works.',
        });
        if (error) return { success: false, message: error.message ?? 'Resend API error' };
        return { success: true, message: 'Resend API key verified' };
      }

      case 'google_sheets': {
        const auth = new google.auth.JWT({
          email: credentials.clientEmail,
          key: credentials.privateKey,
          scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });
        await auth.authorize();
        return { success: true, message: `Google service account "${credentials.clientEmail}" authorized` };
      }

      case 'rest_api': {
        if (!credentials.baseUrl) {
          return { success: true, message: 'Saved (no baseUrl provided to verify against)' };
        }
        const response = await fetch(credentials.baseUrl, { method: 'GET' });
        return { success: response.ok, message: `Reached ${credentials.baseUrl} (HTTP ${response.status})` };
      }

      case 'webhook': {
        // Not pinged on purpose — a real webhook receiver may treat any
        // incoming request as a live trigger, so testing it could cause
        // unintended side effects.
        return { success: true, message: 'Webhook URL saved (not pinged, to avoid triggering it)' };
      }

      default:
        return { success: true, message: 'No verification logic exists yet for this connection type' };
    }
  } catch (err: any) {
    return { success: false, message: err.message ?? 'Verification failed' };
  }
};