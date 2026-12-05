import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const DISCLAIMER = 'Concept redesign by Mark Buckle. Not affiliated with or endorsed by HeyOrca.';

const sections = [
  'Home',
  'Inspo',
  'Notes',
  'Library',
  'Reports',
  'Listening',
  'Inbox',
  'Settings',
  'Chat',
];

const routes = [
  { path: '/', heading: 'The social media tool your team and clients will actually love' },
  { path: '/app/calendar', heading: 'December 2026' },
  ...sections.map((name) => ({ path: `/app/${name.toLowerCase()}`, heading: name })),
];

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

test('the landing footer keeps the disclaimer exactly', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('contentinfo').getByText(DISCLAIMER, { exact: true })).toBeVisible();
});

// page.goto, not a click: Next's static export on Windows writes some prefetch files under the
// wrong names, so client navigation there can render an empty page.
for (const [path, current, other] of [
  ['/app/calendar', 'Dashboard', 'Chat'],
  ['/app/inspo', 'Dashboard', 'Chat'],
  ['/app/chat', 'Chat', 'Dashboard'],
] as const) {
  test(`the mode switch marks ${current} on ${path}`, async ({ page }) => {
    await page.goto(path);
    const modes = page.getByRole('navigation', { name: 'Mode' });
    await expect(modes.getByRole('link', { name: current })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await expect(modes.getByRole('link', { name: other })).not.toHaveAttribute('aria-current');
  });
}

test('the sidebar marks the current section and navigates', async ({ page }) => {
  await page.goto('/app/calendar');
  const main = page.getByRole('navigation', { name: 'Main' });
  await expect(main.getByRole('link', { name: 'Calendar' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await main.getByRole('link', { name: 'Inspo' }).click();
  await expect(page).toHaveURL(/\/app\/inspo$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Inspo' })).toBeVisible();
  await expect(main.getByRole('link', { name: 'Inspo' })).toHaveAttribute('aria-current', 'page');
});

for (const path of ['/', '/app/calendar']) {
  test(`${path} does not scroll sideways on a phone`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBe(clientWidth);
  });
}

test('falls back to prefers-color-scheme when nothing is stored', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await context.close();
});
