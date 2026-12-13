// @ts-check

const {themes} = require('prism-react-renderer');

const config = {
  title: 'Cello Parts Log',
  tagline: 'チェロのパーツ交換と調整の記録',
  favicon: 'img/logo.svg',

  url: 'https://arscombinatoria.github.io',
  baseUrl: '/cello-parts-log/',
  organizationName: 'arscombinatoria',
  projectName: 'cello-parts-log',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  themes: ['@docusaurus/theme-mermaid'],

  future: {
    faster: {
      rspackBundler: true,
    },
  },

  i18n: {
    defaultLocale: 'ja',
    locales: ['ja'],
  },

  plugins: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        docsRouteBasePath: '/',
        language: ['ja'],
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
        },
        blog: false,
        pages: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Cello Parts Log',
      logo: {
        alt: 'Cello Parts Log ロゴ',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'doc',
          docId: 'index',
          position: 'left',
          label: 'ホーム',
        },
        {
          type: 'dropdown',
          label: '本体パーツ',
          position: 'left',
          items: [
            {type: 'doc', docId: 'bridges/bridges', label: '駒'},
            {type: 'doc', docId: 'pegs/pegs', label: 'ペグ'},
            {type: 'doc', docId: 'fingerboards/fingerboards', label: '指板'},
            {type: 'doc', docId: 'endpins/endpins', label: 'エンドピン'},
            {type: 'doc', docId: 'tailpieces/tailpieces', label: 'テールピース'},
            {type: 'doc', docId: 'nuts/nuts', label: 'ナット'},
            {type: 'doc', docId: 'saddles/saddles', label: 'サドル'},
            {type: 'doc', docId: 'soundposts/soundposts', label: '魂柱'},
            {type: 'doc', docId: 'tailguts/tailguts', label: 'テールコード'},
          ],
        },
        {
          type: 'dropdown',
          label: '弦・弓・松脂',
          position: 'left',
          items: [
            {type: 'doc', docId: 'strings/strings', label: '弦'},
            {type: 'doc', docId: 'bows/bows', label: '弓'},
            {type: 'doc', docId: 'rosin/rosin', label: '松脂'},
          ],
        },
        {type: 'doc', docId: 'cases/cases', position: 'left', label: 'ケース'},
        {
          href: 'https://github.com/arscombinatoria/cello-parts-log',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'リソース',
          items: [
            {label: 'システム情報', to: '/system-info'},
            {
              label: 'GitHub',
              href: 'https://github.com/arscombinatoria/cello-parts-log',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Cello Parts Log`,
    },
    prism: {
      theme: themes.github,
      darkTheme: themes.dracula,
    },
  },
};

module.exports = config;
