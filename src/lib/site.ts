export const locales = ['zh-cn', 'ja', 'en'] as const
export type Locale = (typeof locales)[number]

export const products = ['desktop', 'mobile'] as const
export type Product = (typeof products)[number]
export type EditionView = 'download' | 'releases'
export type SiteView = 'home' | EditionView

export const defaultLocale: Locale = 'zh-cn'

export const languages = {
  'zh-cn': { label: '简体中文', shortLabel: '简中', tag: 'zh-CN' },
  ja: { label: '日本語', shortLabel: '日本語', tag: 'ja' },
  en: { label: 'English', shortLabel: 'EN', tag: 'en' },
} satisfies Record<Locale, { label: string; shortLabel: string; tag: string }>

export const productNames = {
  desktop: 'AegiNext',
  mobile: 'AegiNext Mobile',
} satisfies Record<Product, string>

export const sourceRepositories = {
  desktop: 'https://github.com/Yohuke-no-Symphony/Aegisub-NEXT',
  mobile: 'https://github.com/Yohuke-no-Symphony/Aegisub-NEXT-Mobile',
} satisfies Record<Product, string>

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  return `${base}/${path.replace(/^\//, '')}`
}

export function homePath(locale: Locale): string {
  return withBase(`/${locale}/`)
}

export function downloadPath(locale: Locale, product: Product): string {
  return withBase(`/${locale}/${product}/download/`)
}

export function docsPath(locale: Locale, product: Product): string {
  return withBase(`/${locale}/docs/${product}/`)
}

export function releasePath(locale: Locale, product: Product): string {
  return withBase(`/${locale}/${product}/releases/`)
}

export function sitePath(locale: Locale, view: SiteView, product: Product): string {
  switch (view) {
    case 'home': return homePath(locale)
    case 'download': return downloadPath(locale, product)
    case 'releases': return releasePath(locale, product)
  }
}
