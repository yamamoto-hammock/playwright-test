# Playwright 入門ガイド 🎭

このガイドでは、このTodoアプリケーションを使って**Playwright単体（TypeScript）**のE2Eテストを学びます。

> **注意**: このプロジェクトではPlaywrightを**TypeScriptで直接使用**しています。これが最もモダンで推奨される方法です。

## 📚 目次

1. [Playwrightとは？](#playwrightとは)
2. [セットアップ](#セットアップ)
3. [基本的な概念](#基本的な概念)
4. [テストの書き方](#テストの書き方)
5. [セレクタの使い方](#セレクタの使い方)
6. [アサーション（検証）](#アサーション検証)
7. [実際のテスト例](#実際のテスト例)
8. [テストの実行方法](#テストの実行方法)
9. [デバッグ方法](#デバッグ方法)
10. [ベストプラクティス](#ベストプラクティス)

---

## Playwrightとは？

**Playwright**は、Microsoftが開発したモダンなE2E（End-to-End）テストフレームワークです。

### 主な特徴

- ✅ **複数のブラウザ対応**: Chromium、Firefox、WebKit（Safari）をサポート
- ✅ **高速**: 並列実行や自動待機により高速なテスト実行
- ✅ **信頼性**: 自動的に要素の表示を待つため、フレーキーなテストを減らす
- ✅ **強力なデバッグ機能**: UIモード、トレース、スクリーンショットなど
- ✅ **モダンなAPI**: 直感的で使いやすいAPI

### E2Eテストとは？

E2Eテストは、**実際のユーザーの操作をシミュレート**して、アプリケーション全体が正しく動作するかを確認するテストです。

例：
- ユーザーがログインする
- 商品をカートに追加する
- チェックアウトする

この一連の流れを自動化してテストします。

---

## セットアップ

### 1. 必要な環境

- Node.js（v16以上推奨）
- Docker & Docker Compose（このプロジェクトの場合）
- このプロジェクトのRailsアプリが起動していること

### 2. Railsアプリケーションの起動

まず、Railsアプリケーションを起動する必要があります。

```bash
# Dockerコンテナでアプリを起動
docker compose up -d

# アプリが起動しているか確認
curl http://localhost:3000
```

### 3. Playwrightのインストール

```bash
# Node.jsの依存関係をインストール
npm install

# Playwrightのブラウザをインストール
npx playwright install
```

これで、Chromium、Firefox、WebKitのブラウザがインストールされます。

> **注意**: Dockerコンテナ内で実行する場合は、コンテナ内で`npm install`と`npx playwright install`を実行する必要があります。

### 3. 設定ファイルの確認

`playwright.config.ts`がプロジェクトのルートにあります。このファイルでテストの設定を行います。

```typescript
// playwright.config.ts の主要な設定

export default defineConfig({
  testDir: './tests',              // テストファイルの場所
  baseURL: 'http://localhost:3000', // テスト対象のURL
  // ...
})
```

---

## 基本的な概念

### テストファイルの構造

Playwrightのテストは、`tests/`ディレクトリに`.spec.ts`という拡張子で保存します。

```typescript
import { test, expect } from '@playwright/test';

test('テストの説明', async ({ page }) => {
  // テストコード
});
```

### 主要な用語

- **`test`**: テストケースを定義する関数
- **`page`**: ブラウザのページ（タブ）を表すオブジェクト
- **`expect`**: アサーション（検証）を行う関数
- **`locator`**: ページ上の要素を特定するオブジェクト

---

## テストの書き方

### 基本的な流れ

1. **ページに移動**: `page.goto('/')`
2. **要素を操作**: `page.click('#button')`、`page.fill('#input', 'text')`
3. **結果を検証**: `expect(page.locator('#element')).toBeVisible()`

### 例：シンプルなテスト

```typescript
import { test, expect } from '@playwright/test';

test('トップページが表示される', async ({ page }) => {
  // 1. ページに移動
  await page.goto('/');
  
  // 2. タイトルを確認
  await expect(page).toHaveTitle(/Todo App/);
  
  // 3. ヘッダーが表示されていることを確認
  await expect(page.locator('header h1')).toBeVisible();
});
```

### 非同期処理について

Playwrightの操作は**非同期**なので、`await`を必ず付けます。

```typescript
// ✅ 正しい
await page.goto('/');
await page.click('#button');

// ❌ 間違い（awaitがない）
page.goto('/');
page.click('#button');
```

---

## セレクタの使い方

セレクタは、ページ上の要素を特定する方法です。

### 1. IDで指定

```typescript
// HTML: <input id="todo_title" />
await page.locator('#todo_title').fill('新しいTodo');
```

### 2. テキストで指定

```typescript
// HTML: <button>作成</button>
await page.locator('text=作成').click();
```

### 3. クラスで指定

```typescript
// HTML: <div class="todo-item">...</div>
await page.locator('.todo-item').click();
```

### 4. 属性で指定

```typescript
// HTML: <button data-testid="submit">送信</button>
await page.locator('[data-testid="submit"]').click();
```

### 5. 複合セレクタ

```typescript
// 親要素の中の子要素
await page.locator('.todo-item .edit-link').click();

// 複数の条件
await page.locator('button.delete-link').click();
```

### ベストプラクティス

**テスト用のID属性を使う**のが最も確実です：

```html
<!-- HTML -->
<button id="create_todo_button">作成</button>
```

```typescript
// テストコード
await page.locator('#create_todo_button').click();
```

---

## アサーション（検証）

アサーションは、期待する結果と実際の結果を比較します。

### 基本的なアサーション

```typescript
// 要素が表示されているか
await expect(page.locator('#element')).toBeVisible();

// 要素が非表示か
await expect(page.locator('#element')).toBeHidden();

// テキストが含まれているか
await expect(page.locator('#element')).toContainText('期待するテキスト');

// テキストが完全に一致するか
await expect(page.locator('#element')).toHaveText('完全なテキスト');

// 属性の値を確認
await expect(page.locator('#input')).toHaveValue('入力値');

// URLを確認
await expect(page).toHaveURL('http://localhost:3000/todos');

// タイトルを確認
await expect(page).toHaveTitle(/Todo App/);
```

### よく使うアサーション

```typescript
// 要素が存在するか（表示/非表示に関係なく）
await expect(page.locator('#element')).toHaveCount(1);

// 複数の要素があるか
await expect(page.locator('.todo-item')).toHaveCount(3);

// チェックボックスがチェックされているか
await expect(page.locator('#checkbox')).toBeChecked();

// 入力フィールドが空か
await expect(page.locator('#input')).toBeEmpty();
```

---

## 実際のテスト例

このプロジェクトの`tests/todos.spec.ts`を見ながら、実際のテストを学びましょう。

### 例1：ページの表示確認

```typescript
test('トップページが正しく表示される', async ({ page }) => {
  // ページに移動
  await page.goto('/');
  
  // タイトルを確認
  await expect(page).toHaveTitle(/Todo App/);
  
  // ヘッダーが表示されていることを確認
  await expect(page.locator('header h1')).toContainText('Todo App');
  
  // フォームが表示されていることを確認
  await expect(page.locator('#todo_title')).toBeVisible();
  await expect(page.locator('#create_todo_button')).toBeVisible();
});
```

### 例2：フォーム入力と送信

```typescript
test('新しいTodoを作成できる', async ({ page }) => {
  await page.goto('/');
  
  // フォームに入力
  await page.fill('#todo_title', 'Playwrightのテストを書く');
  await page.fill('#todo_description', 'E2Eテストを実装する');
  
  // 送信ボタンをクリック
  await page.click('#create_todo_button');
  
  // 成功メッセージが表示されることを確認
  await expect(page.locator('.notice')).toContainText('Todoが作成されました');
  
  // Todo一覧に新しいTodoが表示されることを確認
  await expect(page.locator('#todo_list')).toContainText('Playwrightのテストを書く');
});
```

### 例3：リンクのクリックとページ遷移

```typescript
test('Todoの詳細ページを表示できる', async ({ page }) => {
  await page.goto('/');
  
  // まずTodoを作成
  await page.fill('#todo_title', '詳細を確認するTodo');
  await page.click('#create_todo_button');
  
  // Todoのタイトルリンクをクリック
  await page.click('text=詳細を確認するTodo');
  
  // 詳細ページが表示されることを確認
  await expect(page.locator('#todo_title')).toContainText('詳細を確認するTodo');
  await expect(page).toHaveURL(/\/todos\/\d+/); // URLが /todos/数字 の形式か
});
```

### 例4：バリデーションエラーの確認

```typescript
test('タイトルが空の場合はTodoを作成できない', async ({ page }) => {
  await page.goto('/');
  
  // タイトルを空のまま送信
  await page.fill('#todo_description', '説明だけ入力');
  await page.click('#create_todo_button');
  
  // エラーメッセージが表示されることを確認
  await expect(page.locator('.error-messages')).toBeVisible();
  await expect(page.locator('.error-messages')).toContainText('Title');
});
```

### 例5：削除操作

```typescript
test('Todoを削除できる', async ({ page }) => {
  await page.goto('/');
  
  // Todoを作成
  await page.fill('#todo_title', '削除するTodo');
  await page.click('#create_todo_button');
  
  // 削除ボタンをクリック
  await page.click('text=削除').first();
  
  // 確認ダイアログでOKをクリック
  page.on('dialog', dialog => dialog.accept());
  await page.click('text=削除').first();
  
  // 削除成功メッセージが表示されることを確認
  await expect(page.locator('.notice')).toContainText('Todoが削除されました');
  
  // Todo一覧から削除されたことを確認
  await expect(page.locator('text=削除するTodo')).not.toBeVisible();
});
```

---

## テストの実行方法

### 1. すべてのテストを実行

```bash
npm test
```

または

```bash
npx playwright test
```

### 2. UIモードで実行（推奨：初心者向け）

```bash
npm run test:ui
```

**UIモードのメリット**：
- テストの実行状況が視覚的に確認できる
- テストを選択して実行できる
- デバッグしやすい

### 3. ヘッド付きモード（ブラウザを表示）

```bash
npm run test:headed
```

ブラウザが実際に開いて、操作の様子を見ながらテストを実行できます。

### 4. デバッグモード

```bash
npm run test:debug
```

デバッガーが起動し、ステップ実行でテストを確認できます。

### 5. 特定のテストファイルだけ実行

```bash
npx playwright test tests/todos.spec.ts
```

### 6. 特定のテストケースだけ実行

```bash
# テスト名で指定
npx playwright test -g "新しいTodoを作成できる"
```

---

## テスト結果の確認方法 📊

### 1. コンソール出力（ターミナル）

テスト実行中は、**ターミナル（コンソール）に直接結果が表示**されます。

```bash
npm test

# 出力例：
# Running 8 tests using 3 workers
# 
# ✓ tests/todos.spec.ts:9:5 › Todo App › トップページが正しく表示される (2s)
# ✓ tests/todos.spec.ts:22:5 › Todo App › 新しいTodoを作成できる (3s)
# ...
# 
# 8 passed (30s)
```

### 2. HTMLレポート（推奨）✨

テスト実行後、**HTMLレポート**が自動生成されます。

```bash
# テスト実行後、HTMLレポートを開く
npx playwright show-report
```

**レポートの場所**: `playwright-report/index.html`

**レポートの内容**:
- ✅ 各テストの実行結果（成功/失敗）
- 📊 実行時間の統計
- 📸 失敗時のスクリーンショット
- 🎬 失敗時のトレース（動画再生可能）

### 3. スクリーンショット 📸

テストが失敗した場合、**スクリーンショット**が自動保存されます。

**保存場所**: `test-results/` ディレクトリ

```bash
# スクリーンショットを確認
ls test-results/
```

### 4. トレース（詳細なデバッグ情報）🎬

リトライ時に**トレースファイル**が生成されます（設定により）。

**保存場所**: `test-results/` ディレクトリ

```bash
# トレースを表示
npx playwright show-trace test-results/trace.zip
```

トレースビューアでは、テストの実行過程を**動画のように再生**できます。

### 5. ログファイルに保存

Playwrightは標準出力にログを出力します。ファイルに保存したい場合：

```bash
# ログをファイルに保存
npm test > test-output.log 2>&1

# または（出力も表示しつつ保存）
npm test 2>&1 | tee test-output.log
```

### 出力先のまとめ 📋

| 種類 | 場所 | 確認方法 |
|------|------|----------|
| **コンソール出力** | ターミナル | テスト実行時に自動表示 |
| **HTMLレポート** | `playwright-report/index.html` | `npx playwright show-report` |
| **スクリーンショット** | `test-results/*/screenshot.png` | ファイルブラウザで確認 |
| **トレース** | `test-results/*/trace.zip` | `npx playwright show-trace` |
| **動画** | `test-results/*/video.webm` | 動画プレイヤーで再生 |

### レポートの確認方法

```bash
# HTMLレポートを開く（推奨）
npx playwright show-report

# または、ブラウザで直接開く
open playwright-report/index.html  # Mac
xdg-open playwright-report/index.html  # Linux
start playwright-report/index.html  # Windows
```

---

## デバッグ方法

### 1. スクリーンショットを確認

テストが失敗すると、自動的にスクリーンショットが保存されます。

```bash
# スクリーンショットの場所
test-results/
```

### 2. トレースを確認

`playwright.config.ts`で`trace: 'on-first-retry'`が設定されている場合、失敗したテストのトレースが保存されます。

```bash
# トレースを表示
npx playwright show-trace test-results/trace.zip
```

### 3. コンソールログを確認

```typescript
test('デバッグ例', async ({ page }) => {
  // コンソールログを監視
  page.on('console', msg => console.log('ブラウザのログ:', msg.text()));
  
  await page.goto('/');
  // ...
});
```

### 4. 一時停止して確認

```typescript
test('デバッグ例', async ({ page }) => {
  await page.goto('/');
  
  // テストを一時停止（デバッグモードでのみ有効）
  await page.pause();
  
  // この時点でブラウザを操作して確認できる
});
```

### 5. スローモーションで実行

```typescript
test.use({
  slowMo: 1000, // 各操作を1秒遅らせる
});
```

---

## ベストプラクティス

### 1. テストは独立させる

各テストは、他のテストに依存しないようにします。

```typescript
// ✅ 良い例：各テストで必要なデータを作成
test('Todoを作成', async ({ page }) => {
  await page.goto('/');
  await page.fill('#todo_title', '新しいTodo');
  await page.click('#create_todo_button');
});

// ❌ 悪い例：前のテストに依存
test('Todoを編集', async ({ page }) => {
  // 前のテストで作成したTodoを編集しようとする（依存関係がある）
});
```

### 2. beforeEachで共通処理を行う

```typescript
test.describe('Todo App', () => {
  test.beforeEach(async ({ page }) => {
    // 各テストの前に実行される
    await page.goto('/');
  });
  
  test('テスト1', async ({ page }) => {
    // 既にトップページにいる
  });
  
  test('テスト2', async ({ page }) => {
    // 既にトップページにいる
  });
});
```

### 3. 明確なセレクタを使う

```typescript
// ✅ 良い例：ID属性を使う
await page.locator('#create_todo_button').click();

// ⚠️ 避ける：複雑なCSSセレクタ
await page.locator('div.container > main > div.todo-form > div.actions > input[type="submit"]').click();
```

### 4. 適切な待機を行う

Playwrightは自動的に待機しますが、明示的に待つ場合：

```typescript
// 要素が表示されるまで待つ
await page.waitForSelector('#element');

// ネットワークリクエストが完了するまで待つ
await page.waitForLoadState('networkidle');

// 特定の条件が満たされるまで待つ
await page.waitForFunction(() => document.querySelectorAll('.todo-item').length > 0);
```

### 5. テストデータをクリーンアップ

```typescript
test.afterEach(async ({ page }) => {
  // テスト後にデータを削除する処理
  // （必要に応じて）
});
```

### 6. テストをグループ化する

```typescript
test.describe('Todo作成機能', () => {
  test('正常系：Todoを作成できる', async ({ page }) => {
    // ...
  });
  
  test('異常系：タイトルが空の場合はエラー', async ({ page }) => {
    // ...
  });
});
```

---

## よくあるエラーと対処法

### 1. `TimeoutError: page.goto: Navigation timeout`

**原因**: ページの読み込みが遅い

**対処法**:
```typescript
// タイムアウトを延長
await page.goto('/', { timeout: 60000 });
```

### 2. `Element not found`

**原因**: 要素がまだ表示されていない

**対処法**:
```typescript
// 要素が表示されるまで待つ
await page.waitForSelector('#element');
await page.locator('#element').click();
```

### 3. `Target closed`

**原因**: ページが閉じられた

**対処法**: テストの順序を確認し、ページが閉じられないようにする

---

## 次のステップ

1. **実際にテストを書いてみる**
   - `tests/todos.spec.ts`を参考に、新しいテストケースを追加してみましょう

2. **より高度な機能を学ぶ**
   - 複数のブラウザでのテスト
   - モバイルデバイスのシミュレーション
   - APIモック
   - カスタムマッチャー

3. **CI/CDに統合する**
   - GitHub Actions
   - GitLab CI
   - CircleCI

---

## 参考リソース

- [Playwright公式ドキュメント](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)

---

## まとめ

このガイドでは、**Playwright単体（TypeScript）**の基本的な使い方を学びました：

1. ✅ Playwrightとは何か
2. ✅ セットアップ方法（TypeScript環境）
3. ✅ テストの書き方（TypeScript/async/await）
4. ✅ セレクタの使い方
5. ✅ アサーションの使い方
6. ✅ 実際のテスト例
7. ✅ テストの実行方法
8. ✅ デバッグ方法
9. ✅ ベストプラクティス

## 次のステップ

1. **実際にテストを実行してみる**
   ```bash
   npm run test:ui  # UIモードで実行（おすすめ！）
   ```

2. **テストを書いてみる**
   - `tests/todos.spec.ts`を参考に、新しいテストケースを追加してみましょう

3. **より高度な機能を学ぶ**
   - 複数のブラウザでのテスト
   - モバイルデバイスのシミュレーション
   - APIモック
   - カスタムマッチャー

4. **CI/CDに統合する**
   - GitHub Actions
   - GitLab CI
   - CircleCI

それでは、実際に`tests/todos.spec.ts`を見ながら、自分でテストを書いてみましょう！🚀

---

## このプロジェクトでの使い方

このプロジェクトでは、**Playwright単体（TypeScript）**を使用しています。

- **テストファイル**: `tests/todos.spec.ts` (TypeScript)
- **設定ファイル**: `playwright.config.ts`

`tests/todos.spec.ts`を見ながら、Playwright単体で学習を進めましょう！
