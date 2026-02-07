# Rails 8 + Playwright サンプルアプリケーション

Rails 8、Ruby 3.4.6、PostgreSQL、Playwrightを使用したTodoアプリケーションのサンプルプロジェクトです。

## 📋 プロジェクト構成

- **Rails**: 8.0
- **Ruby**: 3.4.6
- **データベース**: PostgreSQL 16
- **E2Eテスト**: Playwright
- **コンテナ**: Docker & Docker Compose

## 🚀 セットアップ手順

### 1. 必要な環境

- Docker
- Docker Compose

### 2. プロジェクトのセットアップ

```bash
# 1. Dockerイメージをビルド
docker compose build

# 2. データベースの作成とマイグレーション
docker compose run --rm web rails db:create db:migrate

# 3. アプリケーションの起動
docker compose up
```

アプリケーションは `http://localhost:3000` でアクセスできます。

### 3. Playwrightのセットアップ

```bash
# Node.jsの依存関係をインストール
npm install

# Playwrightのブラウザをインストール
npx playwright install
```

## 🧪 テストの実行

このプロジェクトでは**Playwright単体（TypeScript）**を使用しています。

### 基本的なテスト実行

```bash
# すべてのテストを実行
npm test

# UIモードでテストを実行（推奨：初めての実行時）
npm run test:ui

# ヘッド付きモードでテストを実行（ブラウザを表示）
npm run test:headed

# デバッグモードでテストを実行
npm run test:debug
```

### テストの構成

- **テストファイル**: `tests/todos.spec.ts` (TypeScript)
- **設定ファイル**: `playwright.config.ts`
- **テストレポート**: `playwright-report/` (テスト実行後に生成)

### 学習ガイド

- **`PLAYWRIGHT_LEARNING_GUIDE.md`**: Playwright単体の学習ガイド

## 📁 プロジェクト構造

```
.
├── app/                    # Railsアプリケーション
│   ├── controllers/        # コントローラー
│   ├── models/            # モデル
│   ├── views/             # ビュー
│   └── assets/            # アセット（CSS、JS）
├── config/                # 設定ファイル
├── db/                    # データベース関連
│   ├── migrate/           # マイグレーションファイル
│   └── schema.rb          # スキーマ定義
├── tests/                 # Playwrightテスト（TypeScript）
│   └── todos.spec.ts      # Todo機能のE2Eテスト
├── Dockerfile             # Dockerイメージ定義
├── docker-compose.yml     # Docker Compose設定
├── Gemfile                # Ruby依存関係
├── package.json           # Node.js依存関係
└── playwright.config.ts   # Playwright設定
```

## 🎯 実装されている機能

### Todoアプリケーション

- ✅ Todoの作成
- ✅ Todoの一覧表示
- ✅ Todoの詳細表示
- ✅ Todoの編集
- ✅ Todoの削除
- ✅ 完了状態の管理

### Playwrightテスト

- ✅ トップページの表示確認
- ✅ Todo作成のテスト
- ✅ バリデーションエラーのテスト
- ✅ Todo詳細表示のテスト
- ✅ Todo編集のテスト
- ✅ Todo削除のテスト
- ✅ 完了状態のテスト

## 🛠️ 開発コマンド

### Rails関連

```bash
# Railsコンソールを起動
docker compose exec web rails console

# マイグレーションを実行
docker compose exec web rails db:migrate

# データベースをリセット
docker compose exec web rails db:reset

# ログを確認
docker compose logs -f web
```

### Docker関連

```bash
# コンテナを停止
docker compose down

# コンテナを停止してボリュームも削除
docker compose down -v

# コンテナを再ビルド
docker compose build --no-cache
```

## 📝 学習ポイント

### Playwrightの基本的な使い方

1. **ページの移動**: `await page.goto('/')`
2. **要素の検索**: `page.locator('#id')` または `page.locator('text=テキスト')`
3. **入力**: `await page.fill('#input', 'テキスト')`
4. **クリック**: `await page.click('#button')`
5. **アサーション**: `await expect(page.locator('#element')).toBeVisible()`

### テストのベストプラクティス

- 各テストは独立して実行できるようにする
- `test.beforeEach`で共通のセットアップを行う
- 明確なセレクタ（IDやdata属性）を使用する
- 非同期処理を適切に待機する（`await`を使用）
- TypeScriptの型安全性を活用する

### 学習ガイド

詳細な学習ガイドは **`PLAYWRIGHT_LEARNING_GUIDE.md`** を参照してください。

## 🐛 トラブルシューティング

### データベース接続エラー

```bash
# データベースコンテナの状態を確認
docker compose ps

# データベースを再作成
docker compose down -v
docker compose up -d db
docker compose run --rm web rails db:create db:migrate
```

### Playwrightのテストが失敗する

```bash
# アプリケーションが起動しているか確認
curl http://localhost:3000

# Playwrightのブラウザを再インストール
npx playwright install --force
```

## 📚 参考リンク

- [Rails 8 公式ドキュメント](https://guides.rubyonrails.org/)
- [Playwright 公式ドキュメント](https://playwright.dev/)
- [Docker Compose 公式ドキュメント](https://docs.docker.com/compose/)

## 📄 ライセンス

このプロジェクトは学習目的で作成されています。
