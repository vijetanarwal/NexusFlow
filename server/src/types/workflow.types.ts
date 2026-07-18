export type TriggerType =
  | 'manual'
  | 'webhook'
  | 'cron'
  | 'github_event'
  | 'google_sheets_row'
  | 'api_call';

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

export interface ActionInput {
  type: ActionType;
  sequence: number;
  config?: Record<string, any>;
}

export interface CreateWorkflowInput {
  userId?: string; // <-- ye line add karo
  name: string;
  description?: string;
  triggerType: TriggerType;
  triggerConfig?: Record<string, any>;
  actions: ActionInput[];
}

export interface ExportedWorkflow {
  name: string;
  description?: string | null;
  triggerType: TriggerType;
  triggerConfig?: Record<string, any> | null;
  actions: {
    type: ActionType;
    sequence: number;
    config?: Record<string, any> | null;
  }[];
}