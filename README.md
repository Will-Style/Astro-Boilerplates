# Astro-Boilerplates

パッケージマネージャは **pnpm** を使います。npm / yarn では `pnpm-lock.yaml` が使われず、
依存のバージョンが揃わないので使わないでください。

## Requirements

| ツール | バージョン |
| --- | --- |
| Node.js | 20 以上 |
| pnpm | 10 以上 |

pnpm が入っていない場合は Corepack で用意できます（Node.js に同梱）。

```
corepack enable
```

`package.json` の `packageManager` に版を固定しているため、Corepack 経由なら
この版の pnpm が自動で使われます。

## Usage

### Project setup

`package.json` を開き、以下を案件に合わせて書き換えます。

```
"name": "Site name here.",
"description": "Site discription here.",
```

Installation

```
pnpm install
```

### Run the following commands

開発サーバー（Lint 実行後に起動。`--host` 付きで LAN からも見られます）

```
pnpm dev
```

本番ビルド（`dist/` と `themes/` を書き出します）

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
