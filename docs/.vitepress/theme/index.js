import { enhanceApp } from '@chialab/vitepress-plugin-dtcg/theme';
import DefaultTheme from 'vitepress/theme';
import { h } from 'vue';
import Footer from './components/Footer.vue';
import './tokens.css';
import './theme.css';

export default {
    extends: DefaultTheme,
    enhanceApp,
    Layout() {
        return h(DefaultTheme.Layout, null, {
            'layout-bottom': () => h(Footer),
        });
    },
};
