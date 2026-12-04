import { expect, test } from '@playwright/test';

for (const path of ['/', '/app/calendar']) {
  test(`the theme toggle switches and persists across reload (${path})`, async ({ page }) => {
    await page.addInitScript(() => {
      // Start light on the first visit only, so the reload keeps the stored choice.
      if (!sessionStorage.getItem('seeded')) {
        localStorage.setItem('heyorca-theme', 'light');
        sessionStorage.setItem('seeded', '1');
      }
    });
    await page.goto(path);
    const html = page.locator('html');
    const theme = page.getByRole('radiogroup', { name: 'Theme' });
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(theme.getByRole('radio', { name: 'Light theme' })).toBeChecked();

    await theme.getByRole('radio', { name: 'Dark theme' }).click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(theme.getByRole('radio', { name: 'Dark theme' })).toBeChecked();

    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(theme.getByRole('radio', { name: 'Dark theme' })).toBeChecked();
  });
}
