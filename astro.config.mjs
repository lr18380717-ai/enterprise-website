import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 正式域名未确认：不设 site、不输出 sitemap，避免写出假域名 URL（https://域名待确认/...）。
// 域名确认后运行 SITE_URL=https://实际域名 npm run build，sitemap 集成自动启用。
const SITE_URL = process.env.SITE_URL || '';

export default defineConfig({
  site: SITE_URL || undefined,
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
  integrations: SITE_URL ? [sitemap()] : [],
});
