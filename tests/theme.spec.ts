import { expect, test, type Page } from '@playwright/test';

// Expected values come from the token table in src/styles/app.css.
const lightPaper = 'rgb(255, 255, 255)';
const darkPaper = 'rgb(20, 20, 20)';

function bodyBackground(page: Page) {
  return page.evaluate(() => getComputedStyle(document.body).backgroundColor);
}

test.describe('dark system preference', () => {
  test.use({ colorScheme: 'dark' });

  test('first load uses the dark theme', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    expect(await bodyBackground(page)).toBe(darkPaper);
  });

  test('theme attribute is set before the app scripts run', async ({ page }) => {
    // Block every external script, so only the inline head script can set the attribute.
    await page.route('**/*', (route) => (route.request().resourceType() === 'script' ? route.abort() : route.continue()));
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark');
  });
});

test.describe('light system preference', () => {
  test.use({ colorScheme: 'light' });

  test('first load uses the light theme', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await bodyBackground(page)).toBe(lightPaper);
  });

  test('toggle changes the theme and the choice stays after reload', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const toggle = page.getByRole('button', { name: 'Dark theme' });
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');

    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(await bodyBackground(page)).toBe(darkPaper);

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('button', { name: 'Dark theme' })).toHaveAttribute('aria-pressed', 'true');
    expect(await bodyBackground(page)).toBe(darkPaper);
  });

  test('toggle has an accessible name and no visible text', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Dark theme' });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveText('');
    await expect(toggle.locator('svg:visible')).toHaveCount(1);
  });
});
