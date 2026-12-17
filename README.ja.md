<p align="center">
  <a href="https://github.com/Yohuke-no-Symphony/Aegisub-NEXT">
    <img src="src/assets/docs/aeginext-logo.png" width="112" height="112" alt="GitHub の AegiNext プロジェクト" />
  </a>
</p>

<h1 align="center">AegiNext 公式サイト</h1>

<p align="center">デスクトップ版・モバイル版の機能デモ、ダウンロード、使い方ガイドを掲載しています。</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://aeginext.yosymph.com/ja">公式サイト</a> ·
  <a href="https://aeginext.yosymph.com/ja/docs/desktop/">デスクトップ版の使い方</a> ·
  <a href="https://aeginext.yosymph.com/ja/docs/mobile/">モバイル版の使い方</a>
</p>

## ローカルでプレビューする

Node.js 24 を使い、リポジトリのルートで次のコマンドを実行します。ターミナルに表示された URL を開くと、ブラウザーの言語設定に応じて日本語、簡体字中国語、英語のいずれかでトップページが表示されます。対応する言語が見つからない場合は英語で表示されます。`/ja`、`/zh-cn`、`/en` を直接開くこともできます。

```sh
npm ci
npm run dev
```

オンラインで `npm run releases:sync` を実行すると、デスクトップ版とモバイル版のリリース情報を GitHub から取得できます。依存パッケージをインストールした後は、オフラインでもプレビューとビルドができます。ダウンロードページには保存済みのリリースが並びます。データがなければ、公開版がまだない旨のメッセージが表示されます。

`npm run check` で Astro と TypeScript をチェックし、`npm test` でリリース情報の処理をテストします。`npm run build` で静的サイトを生成します。

## デスクトップ版の更新マニフェストを再生成する

公式サイトの `rel/x.y.z` タグをプッシュすると、そのバージョンが公開されます。デスクトップ版のリポジトリから `main` の [site.yml](.github/workflows/site.yml) を呼び出すと、バージョン番号が最も大きい公式サイトの正式タグを使ってダウンロードページ、リリース履歴、`/updates/desktop.json` を再生成します。初回はマニフェストに対応した公式サイトのタグを先に公開してください。シークレットの設定は[デスクトップ版の公開ガイド](https://github.com/Yohuke-no-Symphony/Aegisub-NEXT/blob/main/docs/en/publishing.md)を参照してください。

ローカルでは `npm run releases:sync`、`npm run build`、`node --test tests/desktop-manifest.build.ts` の順に実行し、マニフェストと同期済みのデータを照合します。デプロイに失敗した場合は、Actions で `main` の **Check and publish site** を再実行してください。

## ガイドを書く

`src/content/docs/<言語>/docs/<製品>/` に Markdown ファイルを追加します。言語は `ja`、`zh-cn`、`en`、製品は `desktop` または `mobile` を指定します。先頭にタイトルと説明を記入し、本文には実際の操作を順番に書きます。

```md
---
title: 字幕の開始・終了時間を調整する
description: タイムライン上で字幕クリップの端をドラッグし、プレビューで調整結果を確認します。
---

字幕クリップを選択し、左端をドラッグして開始時間を調整します。

![タイムライン上で選択した字幕クリップとその左端](./images/timeline.png)
```

画像は相対パスで参照し、操作に使う箇所がわかる代替テキストを付けます。翻訳には原文と同じファイル名と製品ディレクトリを使います。読者は言語メニューから原文を開けます。簡体字中国語のガイドに訳がない場合は、原文へのリンクを含む案内も表示されます。

GitHub 上またはローカルで Markdown と画像を追加し、プルリクエストでレビューを依頼します。追加したガイドは該当する製品のサイドバーに表示されます。
