import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = [
  { path: '/', heading: 'HeyOrca, reimagined' },
  { path: '/app/calendar', heading: 'Calendar' },
] as const;

const themes = ['light', 'dark'] as const;

for (const { path, heading } of routes) {
  for (const theme of themes) {
    test(`${path} renders with no axe violations (${theme})`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem('heyorca-theme', t), theme);
      await page.goto(path);

      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();

      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }
}

test('falls back to prefers-color-scheme when nothing is stored', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await context.close();
});
