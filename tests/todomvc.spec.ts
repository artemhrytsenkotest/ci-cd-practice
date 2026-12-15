import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('');
});

test('shows the "todos" heading', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'todos', exact: true })).toBeVisible();
});

test('adds a new todo', async ({ page }) => {
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Buy milk');
  await input.press('Enter');

  await expect(page.getByTestId('todo-title')).toHaveText('Buy milk');
});

test('marks a todo as completed', async ({ page }) => {
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Buy milk');
  await input.press('Enter');

  await page.getByTestId('todo-item').getByRole('checkbox').check();

  await expect(page.getByTestId('todo-item')).toHaveClass('completed');
});

test('deletes a todo', async ({ page }) => {
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Buy milk');
  await input.press('Enter');

  await page.getByTestId('todo-item').hover();
  await page.getByLabel('Delete').click();

  await expect(page.getByTestId('todo-item')).toHaveCount(0);
});
