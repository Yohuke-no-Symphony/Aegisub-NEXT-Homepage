# AegiNext 官网

AegiNext 桌面版和 AegiNext Mobile 共用一个产品首页，下载和版本历史页可切换平台。站点支持简体中文、日本語和 English。

## 本地预览

使用 Node.js 24，运行以下命令。打开终端中显示的站点地址，站点使用 `/Aegisub-NEXT-Homepage/` 子路径。

```sh
npm ci
npm run releases:sync
npm run dev
```

有网络时用 `npm run releases:sync` 拉取两个公开仓库的 Release。离线时也可以运行开发服务器和构建，下载区会显示当前快照或无公开版本状态。`npm run check` 检查 Astro 和 TypeScript，`npm test` 检查发布数据逻辑，`npm run build` 生成静态站点。

## 写教程

在 `src/content/docs/<语言>/docs/<产品>/` 新增 `.md`。语言目录为 `zh-cn`、`ja`、`en`，产品目录为 `desktop`、`mobile`。使用以下两个字段开头，正文按实际操作步骤编写。

```md
---
title: 调整字幕的起止时间
description: 在时间线上拖动字幕片段的边缘，核对调整后的画面。
---

选中字幕片段，拖动左边缘来调整开始时间。

![时间线上选中的字幕片段与左侧边缘](./images/timeline.png)
```

用相对路径引用图片，附上能说明操作的替代文本。译文沿用原稿的文件名和产品目录。其他语言的读者可以从语言菜单进入原文，默认语言的文章还会在缺译时显示原文提示。成员可在 GitHub 网页或本地提交 Markdown 和图片，开 PR 审阅。新增教程会进入对应产品的侧栏。

## 下载与更新记录

- 桌面版的正式版和 Beta 由发布标签决定。网页按版本和平台使用 GitHub Releases 上已上传的安装包链接。
- Android APK 来自移动版 GitHub Releases。取得公开的 App Store 或 TestFlight 地址后，可在 `src/lib/releases/apple.ts` 设置 `appleDownload`。
- 更新记录默认显示 GitHub Release 原文。译文可随 PR 放入 `src/content/release-notes/<产品>/<完整标签>/<语言>.md`，例如 `src/content/release-notes/desktop/rel/beta/1.0.0.4/ja.md`。文件正文直接使用 Markdown。
- 首屏的桌面截图来自 Debug 工作台中的《被搭讪了》工程。更新图片时，用同一播放位置和工作台布局分别拍摄深浅主题，并在 `src/lib/hero-media.ts` 配置路径和相同的尺寸。功能区的 HTML 演示位于 `src/components/marketing/`，配套的三语文案位于 `src/lib/marketing-copy.ts`。
- iPhone 竖屏和 iPad 横屏的工作台截图存放在 `public/media/`。在 `src/lib/mobile-media.ts` 为每台设备配置尺寸相同的浅色和深色 WebP，首页会随网页主题切换。移动版演示也在这里配置。教程的图像使用对应手势和操作的实机画面。

## GitHub Pages

首次上线时在 GitHub 仓库 **Settings → Pages** 把 **Source** 设为 **GitHub Actions**。工作流会在 `main` 更新、每小时定时触发和手动运行时获取 Releases、构建及发布。PR 会做类型检查、测试和预构建。抓取失败时停止此次部署，已有页面继续提供服务。[GitHub Pages 配置指南](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
