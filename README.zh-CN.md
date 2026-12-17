<p align="center">
  <a href="https://github.com/Yohuke-no-Symphony/Aegisub-NEXT">
    <img src="src/assets/docs/aeginext-logo.png" width="112" height="112" alt="AegiNext 的 GitHub 项目" />
  </a>
</p>

<h1 align="center">AegiNext 官网</h1>

<p align="center">AegiNext 桌面版与移动版的功能演示、下载和使用指南。</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://aeginext.yosymph.com/zh-cn">官网</a> ·
  <a href="https://aeginext.yosymph.com/zh-cn/docs/desktop/">桌面版快速入门</a> ·
  <a href="https://aeginext.yosymph.com/zh-cn/docs/mobile/">移动版快速入门</a>
</p>

## 本地预览

使用 Node.js 24，在仓库根目录运行以下命令，然后打开终端中显示的站点根地址。官网根页按浏览器的语言偏好显示中文、日文或英文，没有匹配时显示英文。也可以直接访问 `/zh-cn`、`/ja` 或 `/en`。

```sh
npm ci
npm run dev
```

有网络时用 `npm run releases:sync` 拉取桌面版与移动版的 GitHub Release。安装依赖后也可以离线预览和构建，下载区会显示本地快照中的版本，或提示暂无公开版本。

`npm run check` 检查 Astro 和 TypeScript，`npm test` 检查发布数据逻辑，`npm run build` 生成静态站点。

## 刷新桌面更新清单

推送 `rel/x.y.z` 官网标签会发布该版本。桌面仓库通过 `workflow_dispatch` 触发官网 `main` 上的 [site.yml](.github/workflows/site.yml)，使用版本号最高的官网正式标签重新构建下载页、发布历史和 `/updates/desktop.json`。首次启用时先发布包含清单功能的官网标签。跨仓库密钥配置见[桌面发布指南](https://github.com/Yohuke-no-Symphony/Aegisub-NEXT/blob/main/docs/zh-cn/publishing.md)。

本地依次运行 `npm run releases:sync`、`npm run build` 和 `node --test tests/desktop-manifest.build.ts`，核对清单与同步快照。部署失败时，在 Actions 中从 `main` 重新运行 **Check and publish site**。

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

用相对路径引用图片，附上能说明操作的替代文本。译文沿用原稿的文件名和产品目录。其他语言的读者可以从语言菜单进入原文。简体中文教程缺少译文时，文档页还会显示提示并链接到原文。

成员可在 GitHub 网页或本地提交 Markdown 和图片，开 PR 审阅。新增教程会进入对应产品的侧栏。
