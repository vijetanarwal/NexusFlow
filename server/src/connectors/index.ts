import { ActionType } from '../types/workflow.types';
import { ConnectorExecutor } from './types';
import { logConnector } from './log.connector';
import { delayConnector } from './delay.connector';
import { httpConnector } from './http.connector';
import { transformConnector } from './transform.connector';
import { emailConnector } from './email.connector';
import { slackConnector } from './slack.connector';
import { githubConnector } from './github.connector';
import { googleSheetsConnector } from './googleSheets.connector';
import { insertDbConnector, updateDbConnector } from './database.connector';
import { generatePdfConnector } from './pdf.connector';

export const connectorRegistry: Record<ActionType, ConnectorExecutor> = {
  log: logConnector,
  delay: delayConnector,
  http_request: httpConnector,
  transform_data: transformConnector,
  send_email: emailConnector,
  slack_message: slackConnector,
  github_issue: githubConnector,
  google_sheets: googleSheetsConnector,
  insert_db: insertDbConnector,
  update_db: updateDbConnector,
  generate_pdf: generatePdfConnector,
};