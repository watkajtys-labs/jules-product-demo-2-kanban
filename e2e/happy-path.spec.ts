import { test, expect } from '@playwright/test';

test.describe('Kanban Application Happy Path', () => {
  test('should create, move, update, and delete a task with visual checks', async ({ page }) => {
    // 1. Load the app
    await page.goto('/');
    
    // Fix A: Verify Initial Loading State
    await expect(page.getByText('Synchronizing Data...')).toBeVisible();

    // Wait for the login screen to load
    await expect(page.getByRole('heading', { name: 'Welcome to Kanban', exact: true })).toBeVisible();

    // Visual Check: Login Screen
    await expect(page).toHaveScreenshot('login-screen.png', { maxDiffPixelRatio: 0.1 });

    // 2. Login
    await page.click('button:has-text("Sign In")');

    // Wait for the app to load by checking for column headings
    await expect(page.getByRole('heading', { name: 'To Do', exact: true })).toBeVisible();

    // Visual Check: Initial Board
    // We mask the dynamic content or just wait for network idle to be safe, but since this is mock data, it should be stable.
    await expect(page).toHaveScreenshot('kanban-board.png', { maxDiffPixelRatio: 0.1 });

    // 3. Create Task
    await page.click('button:has-text("New Task")');
    await expect(page.getByRole('heading', { name: 'Create New Task' })).toBeVisible();

    // Fill in the task details
    const taskTitle = 'E2E Test Task Static Title'; // Use static title for screenshot consistency
    await page.fill('input[placeholder="e.g. Update user documentation"]', taskTitle);
    await page.fill('textarea[placeholder="Add details about this task..."]', 'Initial Description');
    await page.selectOption('select', { label: 'Medium' }); // For Priority
    // The second select is for Status, but 'To Do' is default.
    
    await page.click('button:has-text("Add Task")');

    // Verify task is added in "To Do"
    const taskCard = page.locator('.group').filter({ hasText: taskTitle });
    await expect(taskCard).toBeVisible({ timeout: 1000 }); // small wait for network to add

    // Visual Check: Board with new task
    // We add a small delay to ensure any CSS transitions or mock latency completes
    await expect(page).toHaveScreenshot('kanban-board-with-task.png', { maxDiffPixelRatio: 0.1 });

    // 4. Update Task (Edit Title & Description)
    // Click the task to open edit modal
    await taskCard.click();
    await expect(page.getByRole('heading', { name: 'Edit Task' })).toBeVisible();
    
    // Change Title & Description
    const updatedTaskTitle = 'Updated Task Name';
    await page.fill('input[placeholder="e.g. Update user documentation"]', updatedTaskTitle);
    await page.fill('textarea[placeholder="Add details about this task..."]', 'Updated Description');
    
    await page.click('button:has-text("Save Task")');

    // Verify the 'Updated Task Name' is instantly visible on the board (Fix B: check optimistic UI)
    await expect(page.getByText(updatedTaskTitle).first()).toBeVisible({ timeout: 100 });
    
    // Update our taskCard reference to match the new title
    const updatedTaskCard = page.locator('.group').filter({ hasText: updatedTaskTitle });

    // 5. Move Task to 'Done' (Drag and Drop)
    const doneColumn = page.locator('.kanban-column').filter({ hasText: 'Done' });
    
    // Playwright's dragTo handles the Drag Events
    await updatedTaskCard.dragTo(doneColumn);

    // Verify task is now in the "Done" column instantly (Fix B: check optimistic UI)
    await expect(doneColumn.locator('.group').filter({ hasText: updatedTaskTitle })).toBeVisible({ timeout: 100 });

    // Wait for optimistic/API updates to settle
    // Visual Check: Board after moving task
    await expect(page).toHaveScreenshot('kanban-board-task-moved.png', { maxDiffPixelRatio: 0.1 });

    // 6. Delete Task
    // Hover over the task card to reveal the delete button
    await doneColumn.locator('.group').filter({ hasText: updatedTaskTitle }).hover();
    
    // Click the delete button inside that specific task card
    await doneColumn.locator('.group').filter({ hasText: updatedTaskTitle }).locator('button[aria-label="Delete Task"]').click();

    // Verify task is deleted
    await expect(page.locator('.group').filter({ hasText: updatedTaskTitle })).toHaveCount(0);
    
    // Visual Check: Board after deleting task
    await expect(page).toHaveScreenshot('kanban-board-task-deleted.png', { maxDiffPixelRatio: 0.1 });
  });
});
