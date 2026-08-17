import { test, expect } from '@playwright/test';
import { GetStartedPage } from './pages/get-started';
import { BoardPage } from './pages/board';
import { MyBoardsPage } from './pages/my-boards';

test.beforeAll(async ({ request }) => {
  // Clear the database
  await request.post('http://localhost:3000/api/reset');
});

test('Create a new board with a list and cards', async ({ page }) => {
  const getStartedPage = new GetStartedPage(page);
  const boardPage = new BoardPage(page);
  const myBoardsPage = new MyBoardsPage(page);

  //Load the app
  await getStartedPage.load();

  // Create new board

  await getStartedPage.createFirstBoard('Chores');

  await getStartedPage.createFirstBoard('Chores');
  await boardPage.expectNewBoardLoaded('Chores');

  // Create new list
  await boardPage.addList('TODO');
  await expect(boardPage.listName).toHaveValue('TODO');

  // Add cards
  await page.getByText('Add another card').click();
  await page.getByTestId('new-card-input').fill('Put away laundry');
  await page.getByRole('button', { name: 'Add card' }).click();

  await page.getByPlaceholder('Enter a title for this card...').click();
  await page.getByTestId('new-card-input').fill('Mow lawn');
  await page.getByRole('button', { name: 'Add card' }).click();

  await page.getByPlaceholder('Enter a title for this card...').click();
  await page.getByTestId('new-card-input').fill('Empty dishwasher');
  await page.getByRole('button', { name: 'Add card' }).click();

  await expect(page.getByTestId('card-text')).toHaveText(['Put away laundry', 'Mow lawn', 'Empty dishwasher']);

  // Return home
  await page.getByTestId('home').click();

  await expect(page.getByText('My Boards')).toBeVisible();
  await expect(page.getByText('Chores')).toBeVisible();
});
