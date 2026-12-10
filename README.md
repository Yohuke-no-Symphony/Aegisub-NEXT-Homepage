# AegiNext 官网

## 本地预览

使用 Node.js 24，运行以下命令，然后打开终端中显示的站点根地址。官网根页按浏览器的语言偏好显示中文、日文或英文，没有匹配时显示英文。也可以直接访问 `/zh-cn`、`/ja` 或 `/en`。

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