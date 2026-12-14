import { resolve } from 'node:path';
import dtcg from '@chialab/vitepress-plugin-dtcg';
import { defineConfig } from 'vitepress';

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: 'Cells',
    description: 'A strongly opinionated modular utility-first CSS library.',
    base: '/cells/',
    outDir: '../public',
    appearance: 'force-auto',

    head: [['link', { rel: 'icon', href: '/cells/favicon.png' }]],

    vite: {
        plugins: [
            dtcg({
                tokens: resolve(import.meta.dirname, '../../tokens/cells.tokens.json'),
            }),
        ],
    },

    themeConfig: {
        logo: '/chialab.svg',

        search: {
            provider: 'local',
        },

        editLink: {
            pattern: 'https://github.com/chialab/cells/edit/main/docs/:path',
            text: 'Suggest changes to this page',
        },

        // https://vitepress.dev/reference/default-theme-config
        nav: [
            {
                text: 'Home',
                link: '/',
            },
            {
                text: 'Guide',
                link: '/guide/',
            },
            {
                text: 'Ecosystem',
                items: [
                    { text: 'DNA', link: 'https://chialab.github.io/dna/' },
                    { text: 'RNA', link: 'https://chialab.github.io/rna/' },
                    { text: 'Loock', link: 'https://chialab.github.io/loock/' },
                    { text: 'Synapse', link: 'https://chialab.github.io/synapse/' },
                    { text: 'Catalog', link: 'https://catalog.chialab.io/' },
                ],
            },
            {
                text: 'Chialab',
                link: 'https://www.chialab.it',
            },
        ],

        sidebar: [
            {
                text: 'Get started',
                link: '/guide/',
            },
            {
                text: 'Cascade layers',
                link: '/guide/cascade-layers',
            },
            {
                text: 'Foundations',
                items: [
                    { text: 'Design tokens', link: '/guide/design-tokens' },
                    { text: 'Colors', link: '/guide/colors' },
                    { text: 'Typography', link: '/guide/typography' },
                    { text: 'Spacing', link: '/guide/spacing' },
                    { text: 'Borders', link: '/guide/borders' },
                    { text: 'Shadows', link: '/guide/shadows' },
                    { text: 'Motion', link: '/guide/motion' },
                ],
            },
            {
                text: 'Layout',
                items: [
                    { text: 'Grid and flexbox', link: '/guide/layout' },
                    { text: 'Viewport and breakpoints', link: '/guide/viewport' },
                ],
            },
            {
                text: 'Utilities',
                items: [
                    { text: 'Paddings', link: '/guide/paddings' },
                    { text: 'Margins', link: '/guide/margins' },
                    { text: 'Outline', link: '/guide/outline' },
                    { text: 'Scrollbar', link: '/guide/scrollbar' },
                    { text: 'Clamping and objects', link: '/guide/clamping-and-objects' },
                ],
            },
        ],

        socialLinks: [
            {
                icon: 'github',
                link: 'https://github.com/chialab/cells',
            },
        ],

        footer: {
            message: 'A strongly opinionated modular utility-first CSS library.',
            copyright: `© ${new Date().getFullYear()} Chia Lab Srl. MIT license.`,
        },
    },
    lastUpdated: true,
});
