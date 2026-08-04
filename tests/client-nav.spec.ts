import { test, expect, type Page } from '@playwright/test';

function collectServerFunctionErrors(page: Page) {
  const errors: string[] = [];
  page.on('response', (response) => {
    if (response.url().includes('/_serverFn/') && response.status() >= 400) {
      errors.push(`${response.url()} — ${response.status()}`);
    }
  });
  return errors;
}

test.describe('client-side navigation (staticFunctionMiddleware)', () => {
  test('homepage → posts archive via client-side nav', async ({ page }) => {
    const serverFunctionErrors = collectServerFunctionErrors(page);

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await page.getByRole('link', { name: 'View all writing' }).click();

    await page.waitForURL('**/posts**');
    await expect(page.locator('h1', { hasText: 'Writing' })).toBeVisible();

    const postLinks = page.locator('a[href^="/posts/"]');
    await expect(postLinks).not.toHaveCount(0);

    expect(serverFunctionErrors).toEqual([]);
  });

  test('posts archive → individual post via client-side nav', async ({ page }) => {
    const serverFunctionErrors = collectServerFunctionErrors(page);

    await page.goto('/posts');
    await page.waitForLoadState('networkidle');

    const firstPostLink = page.locator('a[href^="/posts/"]').first();
    const href = await firstPostLink.getAttribute('href');
    await firstPostLink.click();

    await page.waitForURL(`**${href}**`);
    await expect(page.locator('h1').first()).toBeVisible();

    expect(serverFunctionErrors).toEqual([]);
  });

  test('homepage → individual post via client-side nav', async ({ page }) => {
    const serverFunctionErrors = collectServerFunctionErrors(page);

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const latestPostLink = page.locator('a[href^="/posts/"]').first();
    const href = await latestPostLink.getAttribute('href');
    await latestPostLink.click();

    await page.waitForURL(`**${href}**`);
    await expect(page.locator('h1').first()).toBeVisible();

    expect(serverFunctionErrors).toEqual([]);
  });
});
