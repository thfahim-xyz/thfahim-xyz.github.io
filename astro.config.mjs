// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import icon from 'astro-icon';
import { site } from './src/data/site';

/**
 * Downloads a font at build time and serves it from your own site.
 * @param {string} name
 * @param {string} cssVariable
 * @param {[string, ...string[]]} fallbacks
 */
const font = (name, cssVariable, fallbacks) => ({
  name,
  cssVariable,
  fallbacks,
  provider: fontProviders.fontsource(),
  weights: /** @type {[number, ...number[]]} */ ([400, 500, 600]),
  styles: /** @type {['normal', 'italic']} */ (['normal', 'italic']),
  subsets: /** @type {[string, ...string[]]} */ (['latin', 'latin-ext']),
});

export default defineConfig({
  site: site.settings.url,
  integrations: [icon()],
  compressHTML: true,
  fonts: [
    font(site.settings.fonts.body, '--font-body-web', ['system-ui', 'sans-serif']),
    font(site.settings.fonts.heading, '--font-heading-web', ['Georgia', 'serif']),
  ],
  vite: {
    // Browsers that support light-dark() natively, so theme colors are not rewritten.
    build: { cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5'] },
  },
});
