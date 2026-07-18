import { ConnectorExecutor } from './types';

// STUB: real PDF generation is a later enhancement, not core MVP.
export const generatePdfConnector: ConnectorExecutor = async (config) => {
  const { filename } = config || {};
  console.log(`[generate_pdf connector - stub] Would generate PDF: ${filename ?? 'output.pdf'}`);
  return { success: true, message: `PDF generation queued: ${filename ?? 'output.pdf'} (stub)` };
};