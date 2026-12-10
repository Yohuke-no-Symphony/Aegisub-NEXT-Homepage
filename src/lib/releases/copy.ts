import type { Locale } from "../site.ts";
import type { AssetPlatform, ReleaseChannel } from "./model.ts";

interface ReleaseCopy {
  channels: Record<ReleaseChannel, string>;
  releaseChannel: string;
  jumpToVersion: string;
  platforms: Record<AssetPlatform, string>;
  apple: string;
  noRelease: string;
  noInstaller: string;
  noApple: string;
  github: string;
  original: string;
  noNotes: string;
  download: (platform: string) => string;
}

export const releaseCopy: Record<Locale, ReleaseCopy> = {
  "zh-cn": {
    channels: { stable: "正式版", beta: "测试版" },
    releaseChannel: "发布渠道",
    jumpToVersion: "定位版本",
    platforms: {
      "windows-x64": "Windows x64",
      "mac-arm64": "macOS（Apple 芯片）",
      "mac-x64": "macOS（Intel 芯片）",
      "android-arm64": "Android ARM64",
    },
    apple: "iPhone 和 iPad",
    noRelease: "暂无公开版本。",
    noInstaller: "该版本未提供安装包",
    noApple: "暂无公开安装渠道。",
    github: "在 GitHub 查看",
    original: "发布说明原文",
    noNotes: "这个版本没有附带更新说明。",
    download: (platform) => `下载 ${platform}`,
  },
  ja: {
    channels: { stable: "安定版", beta: "ベータ版" },
    releaseChannel: "リリースチャンネル",
    jumpToVersion: "バージョンを選択",
    platforms: {
      "windows-x64": "Windows x64",
      "mac-arm64": "macOS（Apple シリコン）",
      "mac-x64": "macOS（Intel）",
      "android-arm64": "Android ARM64",
    },
    apple: "iPhone / iPad",
    noRelease: "公開されているバージョンはまだありません。",
    noInstaller: "このバージョンのインストーラーはありません",
    noApple: "一般向けの配布はまだありません。",
    github: "GitHub で見る",
    original: "リリースノートの原文",
    noNotes: "このバージョンの変更内容は公開されていません。",
    download: (platform) => `${platform} をダウンロード`,
  },
  en: {
    channels: { stable: "Stable", beta: "Beta" },
    releaseChannel: "Release channel",
    jumpToVersion: "Jump to version",
    platforms: {
      "windows-x64": "Windows x64",
      "mac-arm64": "macOS (Apple silicon)",
      "mac-x64": "macOS (Intel)",
      "android-arm64": "Android ARM64",
    },
    apple: "iPhone and iPad",
    noRelease: "No public release yet.",
    noInstaller: "No installer for this release",
    noApple: "Public installation is not available yet.",
    github: "View on GitHub",
    original: "Original release notes",
    noNotes: "This release has no notes.",
    download: (platform) => `Download for ${platform}`,
  },
};

export function releaseDate(locale: Locale, date: string) {
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(date));
}

export function downloadSize(locale: Locale, bytes: number) {
  return new Intl.NumberFormat(locale, {
    style: "unit",
    unit: bytes >= 1_000_000 ? "megabyte" : "kilobyte",
    maximumFractionDigits: 1,
  }).format(bytes / (bytes >= 1_000_000 ? 1_000_000 : 1_000));
}
