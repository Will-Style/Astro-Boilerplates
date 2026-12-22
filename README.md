# Astro-Boilerplate Document

[Astro-Boilerplates](https://github.com/Will-Style/Astro-Boilerplates) のドキュメントサイトです。

`src/assets/` 配下（SCSS / JS）と各種設定ファイルは本体リポジトリと同じものを置いています。
本体側を更新したら、こちらにも同じ内容を反映してからドキュメントを書き換えてください。

## Requirements

本体と同じく、パッケージマネージャは **pnpm** を使います。
npm / yarn では `pnpm-lock.yaml` が使われず、依存のバージョンが揃わないので使わないでください。

| ツール | バージョン |
| --- | --- |
| Node.js | 20 以上 |
| pnpm | 10 以上 |

pnpm が入っていない場合は Corepack で用意できます（Node.js に同梱）。

```
corepack enable
```

## Usage

Installation

```
pnpm install
```

開発サーバー（Lint 実行後に起動。`--host` 付きで LAN からも見られます）

```
pnpm dev
```

本番ビルド

```
pnpm build
```

ビルドせず画像の変換だけを実行

```
pnpm img          # 未変換のものだけ
pnpm img:force    # 変換済みのものも作り直す
```

Lint（`--fix` 付きで stylelint → eslint の順に実行）

```
pnpm lint
```

ビルド結果の確認

```
pnpm preview
```

## Deploy（GitHub Pages）

[Astro-Boilerplates](https://github.com/Will-Style/Astro-Boilerplates) の `docs` ブランチへ push すると、
`.github/workflows/deploy.yml` がビルドして https://will-style.github.io/Astro-Boilerplates/ に公開します。

```
git remote add github git@github.com:Will-Style/Astro-Boilerplates.git   # 初回のみ
git push github main:docs
```

本体の `main` ブランチには push しないでください。

サブパス（`/リポジトリ名/`）は `BASE_PATH` で渡しています。ページ内のリンクは今までどおり
`/theme/` のように書けば、ビルド時に補われます。手元で確認する場合は次のとおりです。

```
BASE_PATH=/repo-name pnpm build
```

## Structure

| パス | 内容 |
| --- | --- |
| `src/pages/*.astro` | ドキュメントの各ページ |
| `src/layouts/Doc.astro` | サイドバーありのレイアウト |
| `src/layouts/Doc-NotSide.astro` | サイドバーなしのレイアウト（`/blog/` `/check/` `/playground/`） |
| `src/assets/scss/project/_test.scss` | ドキュメントサイト固有のスタイル |
| `src/assets/` の上記以外 | 本体リポジトリと同期する領域 |

## 本体との差分

同期する際は、以下がドキュメント側だけの変更であることに注意してください。

- `astro.config.mjs` — `BASE_PATH` と `PrefixBasePath()` はドキュメント側だけの追加。WordPress テーマの書き出し（`ExportTheme()`）は無効。
  エントリ名はレイアウトごとに分けている（本体はレイアウトが1つなので `main.js` 固定）
- `src/layouts/` — 本体の `Layout.astro` ではなくドキュメント用の 2 レイアウトを使う
- `src/components/` — ドキュメント用（`DocLogo.astro` / `DocNav.astro`）。
  サイドバーとドロワーのリンクは `DocNav.astro` の `navGroups` に一本化している
- `src/assets/scss/project/_test.scss` — ドキュメントサイト固有
- `src/assets/js/utilities/Drawer.js` — **同期対象なのに本体と差異あり**。
  GSAP の開閉アニメーションを外し、`close()` で直接 `dialog.close()` を呼ぶようにしている。
  本体から同期し直すとこの変更が消えるので注意
