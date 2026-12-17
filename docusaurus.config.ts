import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Nicole Kitagawa',
  tagline: 'Technical writer for software products',
  favicon: 'img/favicon.png',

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
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Portfolio',
          items: [
            {label: 'Writing samples', to: '/#samples'},
            {label: 'Resume', to: '/#resume'},
          ],
        },
        {
          title: 'Contact',
          items: [
            {label: 'nicole27nguyen@gmail.com', href: 'mailto:nicole27nguyen@gmail.com'},
            {label: 'LinkedIn', href: 'https://www.linkedin.com/in/nicole27nguyen/'},
          ],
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
