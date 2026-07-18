import { ConnectorExecutor } from './types';

// STUB: real external DB writes wire up once a PostgreSQL Connection
// exists. Running raw dynamic SQL against an arbitrary external DB
// without that layer would be unsafe, so this simulates the write.
export const insertDbConnector: ConnectorExecutor = async (config) => {
  const { table, values } = config || {};
  if (!table) {
    return { success: false, message: 'insert_db action requires a "table"' };
  }
  console.log(`[insert_db connector - stub] Would insert into ${table}:`, values);
  return { success: true, message: `Row queued for insert into ${table} (stub)` };
};

export const updateDbConnector: ConnectorExecutor = async (config) => {
  const { table, where, values } = config || {};
  if (!table) {
    return { success: false, message: 'update_db action requires a "table"' };
  }
  console.log(`[update_db connector - stub] Would update ${table} where`, where, 'set', values);
  return { success: true, message: `Update queued for ${table} (stub)` };
};