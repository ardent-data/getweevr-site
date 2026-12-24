import type * as Preset from '@docusaurus/preset-classic';
import type {Options as DocsOptions} from '@docusaurus/plugin-content-docs';
import type {Config, PluginConfig} from '@docusaurus/types';

// A component's name is its docs ID, its folder under content/ and its route.
function component(name: string): PluginConfig {
  return [
    '@docusaurus/plugin-content-docs',
    {id: name, path: `../../content/${name}`, routeBasePath: name} satisfies DocsOptions,
  ];
}

const config: Config = {
  title: 'weevr',
  tagline: 'Documentation for weevr and its components',
  url: 'https://docs.getweevr.dev',
  baseUrl: '/',
  trailingSlash: false,

  future: {v4: true, faster: true},

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onDuplicateRoutes: 'throw',
  markdown: {
    hooks: {onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw'},
  },

  presets: [['classic', {docs: false} satisfies Preset.Options]],
  plugins: [component('engine')],
  themes: ['@getweevr/theme'],

  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'weevr',
      items: [
        {to: '/engine', label: 'Engine', position: 'left'},
        {to: '/blog', label: 'Blog', position: 'left'},
        {href: 'https://github.com/ardent-data/weevr', label: 'GitHub', position: 'right'},
      ],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
