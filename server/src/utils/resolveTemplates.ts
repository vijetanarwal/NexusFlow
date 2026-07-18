// Walks a config object and replaces "{{path.to.value}}" placeholders
// with real data collected from earlier steps in the same execution
// (context.data). Lets one action's output flow into another action's
// input — e.g. a fetched name showing up in an email subject line.
const getByPath = (obj: any, path: string) =>
  path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);

const TEMPLATE_REGEX = /\{\{\s*([\w.]+)\s*\}\}/g;

export const resolveTemplates = (input: any, data: Record<string, any>): any => {
  if (typeof input === 'string') {
    return input.replace(TEMPLATE_REGEX, (_match, path) => {
      const value = getByPath(data, path);
      return value === undefined || value === null ? '' : String(value);
    });
  }
  if (Array.isArray(input)) {
    return input.map((item) => resolveTemplates(item, data));
  }
  if (input && typeof input === 'object') {
    const result: Record<string, any> = {};
    for (const [key, value] of Object.entries(input)) {
      result[key] = resolveTemplates(value, data);
    }
    return result;
  }
  return input;
};