# actions-update-dockle

[Dockleの最新リリース](https://github.com/goodwithtech/dockle/releases)のタグから`v`を取り除き、リポジトリ直下の`.dockle-version`に書き込みます。
たとえば`v0.4.15`ならファイルの内容は`0.4.15`です。Dockleのインストールやスキャンは別途実行してください。

## 使い方

`FIX_PR_TOKEN`には、対象リポジトリのContentsとPull requestsに書き込めるトークンを設定します。
更新するブランチをチェックアウトしてからアクションを呼び出します。

```yaml
on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read

jobs:
  update-dockle:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - uses: dev-hato/actions-update-dockle@b3987ccbd9c4e8f6171a82fc8262055da5204234 # v0.0.153
        with:
          github-token: ${{ secrets.FIX_PR_TOKEN }}
```

差分があると[修正PRの管理アクション](https://github.com/dev-hato/actions-diff-pr-management)がPRを作成または更新し、ジョブは失敗します。
差分がなくなると、対応する修正PRを閉じます。
フォークからのPRやマージキューでの検証も含む設定は、[このリポジトリのワークフロー](.github/workflows/update-dockle.yml)を参照してください。

## 開発

[タグの取得処理](src/get_latest_dockle_version.ts)を変更したら、[配布ファイルの生成手順](.github/workflows/update-dist.yml)に従い、`npm ci`と`npx --no-install tsc`を実行してください。

[pre-commit](https://pre-commit.com/)の導入後、リポジトリのルートで`pre-commit install`を実行します。
コミット時に[Gitleaks](.pre-commit-config.yaml)が認証情報の混入を検査します。
