import path from 'node:path';
import type {Plugin} from '@docusaurus/types';

export default function theme(): Plugin {
  const themePath = path.resolve(__dirname, 'theme');
  return {
    name: '@getweevr/theme',
    getThemePath: () => themePath,
    getTypeScriptThemePath: () => themePath,
    getPathsToWatch: () => [`${themePath}/**/*.{ts,tsx}`],
    getClientModules: () => [path.resolve(__dirname, '../css/theme.css')],
  };
}
