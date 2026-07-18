export interface ExecutionContext {
  workflowId: string;
  executionId: string;
  // Shared, mutable state passed along the action chain — an action
  // can read data produced by a previous action.
  data: Record<string, any>;
}

export interface ConnectorResult {
  success: boolean;
  message: string;
  data?: Record<string, any>;
}

export type ConnectorExecutor = (
  config: Record<string, any> | null | undefined,
  context: ExecutionContext
) => Promise<ConnectorResult>;