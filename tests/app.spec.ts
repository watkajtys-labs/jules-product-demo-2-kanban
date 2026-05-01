import { test, expect } from '@playwright/test';

test('load data and create task', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1').filter({ hasText: 'Engineering Sprint 42' })).toBeVisible();
  
  // check columns are loaded
  await expect(page.locator('text=To Do')).toBeVisible();
  
  // open new task modal
  await page.click('button:has-text("New Task")');
  await expect(page.locator('h2').filter({ hasText: 'Create New Task' })).toBeVisible();
  
  // fill task
  await page.fill('input[placeholder="e.g. Update user documentation"]', 'E2E Test Task');
  await page.selectOption('select:has(option[value="todo"])', 'todo');
  await page.click('button:has-text("Add Task")');
  
  // check if added
  await expect(page.locator('text=E2E Test Task')).toBeVisible();
});
