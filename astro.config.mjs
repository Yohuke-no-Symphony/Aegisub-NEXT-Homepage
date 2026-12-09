import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://yohuke-no-symphony.github.io',
  base: '/Aegisub-NEXT-Homepage',
  trailingSlash: 'always',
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
  ],
})
