import path from 'path';
import YAML from 'yamljs';

export const swaggerDocument = YAML.load(path.join(__dirname, '../../docs/openapi.yaml'));