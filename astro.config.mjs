import { copyFile } from 'node:fs/promises'
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import { locales } from './src/lib/site.ts'

export default defineConfig({
  site: process.env.SITE_ORIGIN ? new URL(process.env.SITE_ORIGIN).origin : undefined,
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  integrations: [
    starlight({
      title: 'AegiNext',
      favicon: '/favicon.png',
      defaultLocale: 'zh-cn',
      disable404Route: true,
      locales: {
        'zh-cn': { label: '简体中文', lang: 'zh-CN' },
        ja: { label: '日本語', lang: 'ja' },
        en: { label: 'English', lang: 'en' },
      },
      editLink: {
        baseUrl: 'https://github.com/Yohuke-no-Symphony/Aegisub-NEXT-Homepage/edit/main/',
      },
      components: {
        SiteTitle: './src/components/site/DocsHomeLink.astro',
        LanguageSelect: './src/components/site/DocsLanguageSelect.astro',
        FallbackContentNotice: './src/components/site/DocsOriginal.astro',
      },
      customCss: ['./src/styles/site.css', './src/styles/docs.css'],
      sidebar: [
        {
          label: 'Desktop',
          translations: { 'zh-CN': '桌面版', ja: 'デスクトップ版' },
          items: [{ autogenerate: { directory: 'docs/desktop' } }],
        },
        {
          label: 'Mobile',
          translations: { 'zh-CN': '移动版', ja: 'モバイル版' },
          items: [{ autogenerate: { directory: 'docs/mobile' } }],
        },
      ],
    }),
    {
      name: 'language-home-urls',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          // GitHub Pages serves /ja from ja.html and /ja/ from ja/index.html.
          await Promise.all(locales.map((locale) =>
            copyFile(new URL(`${locale}/index.html`, dir), new URL(`${locale}.html`, dir))
          ))
        },
      },
    },
  ],
})
