import type { Locale, Product } from './site'

type NavigationCopy = {
  platformNav: string
  mainNav: string
  skip: string
  products: Record<Product, string>
  download: string
  updates: string
  docs: string
  language: string
  theme: string
  systemTheme: string
  lightTheme: string
  darkTheme: string
  source: string
  homeDescription: string
  descriptions: Record<Product, string>
}

export const navigationCopy = {
  'zh-cn': {
    platformNav: '选择平台', mainNav: '网站导航', skip: '跳到正文',
    products: { desktop: '桌面版', mobile: '移动版' },
    download: '下载', updates: '版本历史', docs: '教程', language: '语言', theme: '主题',
    systemTheme: '跟随系统', lightTheme: '浅色', darkTheme: '深色', source: '源代码',
    homeDescription: 'AegiNext 是面向桌面和移动设备的现代开源字幕工作台，支持多轨编辑、波形打轴、字幕样式和特效。',
    descriptions: {
      desktop: '适用于 Windows 和 macOS 的开源字幕编辑器。用多轨时间线和波形打轴，编辑样式，导入导出 ASS 与 SRT。',
      mobile: '在 iPhone、iPad 或 Android 上用触控时间线编辑字幕，也能打开兼容的 AegiNext 桌面工程。',
    },
  },
  ja: {
    platformNav: 'プラットフォームを選択', mainNav: 'サイトナビゲーション', skip: '本文へ移動',
    products: { desktop: 'デスクトップ', mobile: 'モバイル' },
    download: 'ダウンロード', updates: '更新履歴', docs: 'ガイド', language: '言語', theme: 'テーマ',
    systemTheme: 'システム設定', lightTheme: 'ライト', darkTheme: 'ダーク', source: 'ソースコード',
    homeDescription: 'AegiNext はデスクトップとモバイルで使えるオープンソースの字幕制作ツールです。マルチトラック編集、波形を使ったタイミング調整、スタイルやエフェクトに対応します。',
    descriptions: {
      desktop: 'Windows と macOS で使えるオープンソースの字幕エディター。波形を見ながらタイミングを合わせ、字幕のスタイルを編集できます。',
      mobile: 'iPhone、iPad、Android で字幕をタッチ操作。対応するデスクトップ版のプロジェクトも開けます。',
    },
  },
  en: {
    platformNav: 'Choose a platform', mainNav: 'Site navigation', skip: 'Skip to content',
    products: { desktop: 'Desktop', mobile: 'Mobile' },
    download: 'Download', updates: 'Version history', docs: 'Guides', language: 'Language', theme: 'Theme',
    systemTheme: 'System', lightTheme: 'Light', darkTheme: 'Dark', source: 'Source code',
    homeDescription: 'AegiNext is a modern, open-source subtitle workbench for desktop and mobile. Edit multiple tracks, time subtitles against a waveform, and add styles and effects.',
    descriptions: {
      desktop: 'An open-source subtitle editor for Windows and macOS. Time and edit subtitles with a multitrack timeline and import or export ASS and SRT.',
      mobile: 'Edit subtitles on iPhone, iPad, and Android with a touch timeline. Open a compatible AegiNext project and keep editing.',
    },
  },
} satisfies Record<Locale, NavigationCopy>
