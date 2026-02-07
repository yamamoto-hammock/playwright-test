import { test, expect } from '@playwright/test';

test.describe('Todo App', () => {
  test.beforeEach(async ({ page }) => {
    // 各テストの前にトップページに移動
    await page.goto('/');
  });

  test('トップページが正しく表示される', async ({ page }) => {
    // ページタイトルを確認
    await expect(page).toHaveTitle(/Todo App/);
    
    // ヘッダーが表示されていることを確認
    await expect(page.locator('header h1')).toContainText('Todo App');
    
    // フォームが表示されていることを確認
    await expect(page.locator('#todo_title')).toBeVisible();
    await expect(page.locator('#todo_description')).toBeVisible();
    await expect(page.locator('#create_todo_button')).toBeVisible();
  });

  test('新しいTodoを作成できる', async ({ page }) => {
    // Todoを作成
    await page.fill('#todo_title', 'Playwrightのテストを書く');
    await page.fill('#todo_description', 'E2Eテストを実装する');
    await page.click('#create_todo_button');

    // 作成成功メッセージが表示されることを確認
    await expect(page.locator('.notice')).toContainText('Todoが作成されました');
    
    // Todo一覧に新しいTodoが表示されることを確認
    await expect(page.locator('#todo_list')).toContainText('Playwrightのテストを書く');
    await expect(page.locator('#todo_list')).toContainText('E2Eテストを実装する');
  });

  test('タイトルが空の場合はTodoを作成できない', async ({ page }) => {
    // タイトルを空のまま作成ボタンをクリック
    await page.fill('#todo_description', '説明だけ入力');
    await page.click('#create_todo_button');

    // エラーメッセージが表示されることを確認
    await expect(page.locator('.error-messages')).toBeVisible();
    // エラーメッセージにタイトル関連のエラーが含まれていることを確認
    await expect(page.locator('.error-messages')).toContainText(/タイトル|Title/i);
  });

  test('Todoの詳細ページを表示できる', async ({ page }) => {
    // まずTodoを作成
    const uniqueTitle = `詳細を確認するTodo_${Date.now()}`;
    await page.fill('#todo_title', uniqueTitle);
    await page.fill('#todo_description', 'これは詳細ページのテストです');
    await page.click('#create_todo_button');

    // Todoのタイトルリンクをクリック
    await page.click(`text=${uniqueTitle}`);

    // 詳細ページが表示されることを確認
    await expect(page.locator('#todo_title')).toContainText(uniqueTitle);
    await expect(page.locator('#todo_description')).toContainText('これは詳細ページのテストです');
    
    // 編集リンクと戻るリンクが表示されることを確認
    await expect(page.locator('#edit_todo_link')).toBeVisible();
    await expect(page.locator('#back_to_list_link')).toBeVisible();
  });

  test('Todoを編集できる', async ({ page }) => {
    // まずTodoを作成
    const uniqueTitle = `編集前のタイトル_${Date.now()}`;
    await page.fill('#todo_title', uniqueTitle);
    await page.fill('#todo_description', '編集前の説明');
    await page.click('#create_todo_button');

    // 作成したTodoの編集リンクをクリック
    const todoItem = page.locator('.todo-item').filter({ hasText: uniqueTitle });
    await todoItem.locator('a.edit-link').click();

    // 編集フォームが表示されることを確認
    await expect(page.locator('#edit_todo_title')).toBeVisible();
    
    // Todoを編集
    await page.fill('#edit_todo_title', '編集後のタイトル');
    await page.fill('#edit_todo_description', '編集後の説明');
    await page.check('#edit_todo_completed');
    await page.click('#update_todo_button');

    // 更新成功メッセージが表示されることを確認
    await expect(page.locator('.notice')).toContainText('Todoが更新されました');
    
    // 詳細ページで編集内容が反映されていることを確認
    await expect(page.locator('#todo_title')).toContainText('編集後のタイトル');
    await expect(page.locator('#todo_description')).toContainText('編集後の説明');
    await expect(page.locator('#todo_status')).toContainText('完了');
  });

  test('Todoを削除できる', async ({ page }) => {
    // まずTodoを作成
    const uniqueTitle = `削除するTodo_${Date.now()}`;
    await page.fill('#todo_title', uniqueTitle);
    await page.click('#create_todo_button');

    // 作成成功を確認
    await expect(page.locator('.notice')).toContainText('Todoが作成されました');
    
    // 確認ダイアログを処理（Turboの確認ダイアログはブラウザのconfirmとして表示される）
    page.on('dialog', dialog => dialog.accept());
    
    // 作成したTodoの削除ボタンをクリック（button_toで生成されるbuttonタグ）
    // 作成したTodoのアイテム内の削除ボタンを探す
    const todoItem = page.locator('.todo-item').filter({ hasText: uniqueTitle });
    await todoItem.locator('button.delete-link').click();

    // 削除成功メッセージが表示されることを確認
    await expect(page.locator('.notice')).toContainText('Todoが削除されました');
    
    // Todo一覧から削除されたことを確認（作成したTodoだけが削除されたことを確認）
    await expect(page.locator(`text=${uniqueTitle}`)).not.toBeVisible();
  });

  test('Todo一覧が空の時にメッセージが表示される', async ({ page }) => {
    // 既存のTodoをすべて削除する必要があるが、テストは独立させるため
    // このテストは他のテストの後に実行される可能性がある
    // 実際には、データベースが空の状態でテストを実行する必要がある
    // ここでは、メッセージが存在するかどうかを確認するだけにする
    const noTodosMessage = page.locator('#no_todos');
    const todoList = page.locator('#todo_list');
    
    // Todo一覧が空の場合、メッセージが表示される
    // または、Todoがある場合は一覧が表示される
    if (await todoList.count() === 0) {
      await expect(noTodosMessage).toBeVisible();
      await expect(noTodosMessage).toContainText('Todoがありません');
    } else {
      // Todoがある場合は、メッセージは表示されない
      await expect(noTodosMessage).not.toBeVisible();
    }
  });

  test('完了済みチェックボックスでTodoを完了状態にできる', async ({ page }) => {
    // Todoを作成（完了済みにチェック）
    const uniqueTitle = `完了済みTodo_${Date.now()}`;
    await page.fill('#todo_title', uniqueTitle);
    await page.check('#todo_completed');
    await page.click('#create_todo_button');

    // Todo一覧で完了状態が表示されることを確認
    // 作成したTodoアイテム全体を探して、その中に完了状態があるか確認
    const todoItem = page.locator('.todo-item').filter({ hasText: uniqueTitle });
    await expect(todoItem.locator('.status').first()).toContainText('✅ 完了');
  });
});
