export type TriggerType = 'manual' | 'webhook' | 'cron' | 'github_event' | 'google_sheets_row' | 'api_call';

export type ActionType =
  | 'log'
  | 'delay'
  | 'http_request'
  | 'send_email'
  | 'slack_message'
  | 'github_issue'
  | 'google_sheets'
  | 'insert_db'
  | 'update_db'
  | 'transform_data'
  | 'generate_pdf';

export interface Action {
  id: string;
  type: ActionType;
  sequence: number;
  config: Record<string, any> | null;
}

export interface Workflow {
  id: string;
  userId: string | null;
  name: string;
  description: string | null;
  status: 'active' | 'inactive' | 'paused';
  triggerType: TriggerType;
  triggerConfig: Record<string, any> | null;
  createdAt: string;
  updatedAt: string;
  actions: Action[];
}

export interface Execution {
  id: string;
  workflowId: string;
  status: 'pending' | 'running' | 'success' | 'failed';
  startedAt: string;
  endedAt: string | null;
  duration: number | null;
  workflow?: { name: string };
  logs?: Log[];
}

export interface Log {
  id: string;
  executionId: string;
  actionType: string | null;
  message: string;
  status: 'success' | 'failed' | 'retrying';
  retryCount: number;
  createdAt: string;
}

export interface Connection {
  id: string;
  name: string;
  type: string;
  status: 'connected' | 'disconnected' | 'error';
  lastSyncAt: string | null;
  createdAt: string;
}

export interface ConnectionCreateResult extends Connection {
  verification?: { success: boolean; message: string };
}