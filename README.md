<p align="center">
  <a href="https://github.com/Yohuke-no-Symphony/Aegisub-NEXT">
    <img src="src/assets/docs/aeginext-logo.png" width="112" height="112" alt="AegiNext on GitHub" />
  </a>
</p>

<h1 align="center">AegiNext Website</h1>

<p align="center">Feature demos, downloads, and guides for the desktop and mobile editions of AegiNext.</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://aeginext.yosymph.com/en">Website</a> ·
  <a href="https://aeginext.yosymph.com/en/docs/desktop/">Desktop quick start</a> ·
  <a href="https://aeginext.yosymph.com/en/docs/mobile/">Mobile quick start</a>
</p>

## Local preview

With Node.js 24, run these commands from the repository root and open the URL printed by the dev server. The homepage follows your browser’s language preferences and falls back to English. You can also open `/en`, `/zh-cn`, or `/ja` directly.

```sh
npm ci
npm run dev
```

Run `npm run releases:sync` while online to fetch GitHub releases for both editions. Once dependencies are installed, you can preview and build offline. The download pages use the local release snapshot or show that no public releases are available.

Run `npm run check` to check Astro and TypeScript, `npm test` to test release data handling, and `npm run build` to generate the static site.

## Refresh the desktop update manifest

Pushing a `rel/x.y.z` website tag publishes that version. The desktop repository dispatches [site.yml](.github/workflows/site.yml) on `main` to rebuild downloads, release history and `/updates/desktop.json` from the highest website release tag. Publish a website tag with manifest support first. The [desktop publishing guide](https://github.com/Yohuke-no-Symphony/Aegisub-NEXT/blob/main/docs/en/publishing.md) covers the cross-repository secret.

Run `npm run releases:sync`, `npm run build` and `node --test tests/desktop-manifest.build.ts` in order to check the manifest against the release snapshot. If deployment fails, run **Check and publish site** on `main` in Actions.

## Write a guide

Add a Markdown file under `src/content/docs/<locale>/docs/<product>/`. Use `en`, `zh-cn`, or `ja` for the locale and `desktop` or `mobile` for the product. Start with a title and description, then walk the reader through the steps.

```md
---
title: Adjust subtitle timing
description: Drag the edge of a subtitle clip on the timeline and check the result in the preview.
---

Select a subtitle clip and drag its left edge to adjust the start time.

![Selected subtitle clip and its left edge on the timeline](./images/timeline.png)
```

Use relative paths for images and write alt text that identifies the part of the screenshot used in the step. Keep the same filename and product directory across translations. Readers can open the original from the language menu. When a Simplified Chinese guide is missing a translation, the docs also display a notice linking to the original.

Add the Markdown and images on GitHub or in a local checkout, then open a pull request for review. New guides appear in the sidebar for their product.
