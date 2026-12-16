import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const RESUME = 'pathname:///Nicole_Kitagawa_Resume.pdf';

const config: Config = {
  title: 'Nicole Kitagawa',
  tagline: 'Technical writer for software products',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://nicolekitagawa.github.io',
  baseUrl: '/',

  organizationName: 'nicolekitagawa',
  projectName: 'nicolekitagawa.github.io',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'samples',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Nicole Kitagawa',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'samplesSidebar',
          position: 'left',
          label: 'Writing samples',
        },
        {to: '/#skills', label: 'Skills', position: 'left'},
        {href: RESUME, label: 'Resume', position: 'left'},
        {href: 'mailto:nicole27nguyen@gmail.com', label: 'Contact', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Portfolio',
          items: [
            {label: 'Writing samples', to: '/samples'},
            {label: 'Resume', href: RESUME},
          ],
        },
        {
          title: 'Contact',
          items: [{label: 'nicole27nguyen@gmail.com', href: 'mailto:nicole27nguyen@gmail.com'}],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Nicole Kitagawa. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
