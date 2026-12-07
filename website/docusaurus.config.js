// @ts-check
const repository = process.env.GITHUB_REPOSITORY
const [owner, project] = repository?.split('/') ?? []
const repositoryUrl = repository && 'https://github.com/' + repository
const docsDomain = process.env.DOCS_DOMAIN
const pagesDomain = owner && owner.toLowerCase() + '.github.io'

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'GreenTrace Docs',
  tagline: 'Decentralized Recycling Platform on Stellar',
  favicon: 'img/favicon.ico',

  url: 'https://' + (docsDomain || pagesDomain || 'docs.greentrace.example'),
  baseUrl: !docsDomain && project && project.toLowerCase() !== pagesDomain ? '/' + project + '/' : '/',

  ...(repository && {
    organizationName: owner,
    projectName: project
  }),

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en']
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          ...(repositoryUrl && { editUrl: repositoryUrl + '/edit/main/website/' }),
          showLastUpdateTime: true,
          showLastUpdateAuthor: true
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css'
        },
        gtag: {
          trackingID: 'G-PLACEHOLDER',
          anonymizeIP: true
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5
        }
      })
    ]
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: true
      },
      navbar: {
        title: 'GreenTrace',
        logo: {
          alt: 'GreenTrace Logo',
          src: 'img/logo.svg'
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Docs'
          },
          ...(repositoryUrl ? [{ href: repositoryUrl, label: 'GitHub', position: /** @type {const} */ ('right') }] : [])
        ]
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              { label: 'Getting Started', to: '/docs/intro' },
              { label: 'Contributing', to: '/docs/contributing/style-guide' },
              { label: 'Deployment', to: '/docs/deployment/ci-cd' }
            ]
          },
          ...(repositoryUrl ? [{
            title: 'Community',
            items: [
              { label: 'GitHub', href: repositoryUrl },
              { label: 'Discussions', href: repositoryUrl + '/discussions' }
            ]
          }] : []),
          {
            title: 'More',
            items: [{ label: 'Contributing', to: '/docs/contributing/style-guide' }]
          }
        ],
        copyright: `Copyright © ${new Date().getFullYear()} GreenTrace. Built with Docusaurus.`
      },
      algolia: {
        appId: 'PLACEHOLDER_APP_ID',
        apiKey: 'PLACEHOLDER_SEARCH_KEY',
        indexName: 'greentrace',
        contextualSearch: true
      },
      prism: {
        theme: require('prism-react-renderer').themes.github,
        darkTheme: require('prism-react-renderer').themes.dracula,
        additionalLanguages: ['rust', 'toml', 'bash']
      }
    })
}

module.exports = config
