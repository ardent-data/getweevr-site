import path from 'node:path';
import type {Plugin} from '@docusaurus/types';

export default function theme(): Plugin {
  return {
    name: '@getweevr/theme',
    getClientModules: () => [path.resolve(__dirname, '../css/theme.css')],
  };
}
