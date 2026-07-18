import { google } from 'googleapis';
import { ConnectorExecutor } from './types';
import { getConnectionCredentials } from './getConnectionCredentials';

// Expects the Connection's `credentials` JSON to look like a Google
// Service Account key: { "clientEmail": "...", "privateKey": "..." }
export const googleSheetsConnector: ConnectorExecutor = async (config) => {
  const { connectionId, spreadsheetId, range, values } = config || {};

  if (!spreadsheetId || !range || !values) {
    return {
      success: false,
      message: 'google_sheets action requires "spreadsheetId", "range", and "values"',
    };
  }

  const credentials = await getConnectionCredentials(connectionId, 'google_sheets');

  const auth = new google.auth.JWT({
    email: credentials.clientEmail,
    key: credentials.privateKey,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  const sheets = google.sheets({ version: 'v4', auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [values] },
  });

  return { success: true, message: `Row appended to spreadsheet ${spreadsheetId} (${range})` };
};