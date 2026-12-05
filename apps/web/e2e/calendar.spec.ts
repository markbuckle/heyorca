import { expect, type Page, test } from '@playwright/test';

// A day is named by its summary ("Thursday, December 3, today, 1 post.") followed by its posts.
const day = (page: Page, summary: string | RegExp) =>
  page.getByRole('gridcell', {
    name: typeof summary === 'string' ? new RegExp(`^${summary}\\.`) : summary,
  });

test.beforeEach(async ({ page }) => {
  await page.goto('/app/calendar');
});

test('the grid is one tab stop with arrow, Home and End keys', async ({ page }) => {
  // The control just before the grid.
  await page.getByRole('button', { name: 'More create options' }).focus();
  await page.keyboard.press('Tab');
  await expect(day(page, 'Thursday, December 3, today, 1 post')).toBeFocused();

  await page.keyboard.press('ArrowRight');
  await expect(day(page, /^Friday, December 4,/)).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(day(page, /^Friday, December 11,/)).toBeFocused();
  await page.keyboard.press('Home');
  await expect(day(page, /^Sunday, December 6,/)).toBeFocused();
  await page.keyboard.press('End');
  await expect(day(page, /^Saturday, December 12,/)).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('ArrowLeft');
  await expect(day(page, /^Friday, December 4,/)).toBeFocused();
});

test('Tab moves into a day’s posts, then out of the grid, and back', async ({ page }) => {
  const grid = page.getByRole('grid', { name: 'December 2026' });
  await page.getByRole('button', { name: 'More create options' }).focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(day(page, /^Thursday, December 17,/)).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('button', { name: /^Scheduled: Extended hours this week/ }),
  ).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('button', { name: /^Awaiting approval: Last call for shipping/ }),
  ).toBeFocused();
  await page.keyboard.press('Tab');
  // Focus has left the grid.
  expect(await grid.evaluate((el) => el.contains(document.activeElement))).toBe(false);

  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(day(page, /^Thursday, December 17,/)).toBeFocused();
});

test('Previous, Next and Today change the month and the legend', async ({ page }) => {
  const heading = page.getByRole('heading', { level: 1 });
  await page.getByRole('button', { name: 'Next month' }).click();
  await expect(heading).toHaveText('January 2027');
  await expect(page.getByRole('grid', { name: 'January 2027' })).toBeVisible();
  await expect(page.getByRole('list', { name: 'This month' })).toContainText('Scheduled · 0');

  await page.getByRole('button', { name: 'Today' }).click();
  await expect(heading).toHaveText('December 2026');
  await expect(page.getByRole('list', { name: 'This month' })).toContainText('Scheduled · 2');

  await page.getByRole('button', { name: 'Previous month' }).click();
  await expect(heading).toHaveText('November 2026');
});
