import { expect, test, type Locator } from '@playwright/test';

// This post has ordered, unordered, nested, and blockquote lists in its body.
const postWithLists = '/posts/isolated-openchamber-in-two-diagrams';

async function listStyles(lists: Locator) {
  return lists.evaluateAll((elements) =>
    elements.map((element) => {
      const style = getComputedStyle(element);
      return { tag: element.tagName, listStyleType: style.listStyleType, paddingLeft: parseFloat(style.paddingLeft) };
    }),
  );
}

for (const viewport of [{ width: 360, height: 640 }, { width: 1280, height: 800 }]) {
  test(`post body lists show markers at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(postWithLists);

    await expect(page.locator('article li :is(ul, ol)').first()).toBeAttached();
    await expect(page.locator('article blockquote :is(ul, ol)').first()).toBeAttached();

    const styles = await listStyles(page.locator('article ol, article ul'));
    expect(styles.filter(({ tag }) => tag === 'OL').length).toBeGreaterThan(0);
    expect(styles.filter(({ tag }) => tag === 'UL').length).toBeGreaterThan(0);

    for (const style of styles) {
      expect(style.listStyleType, style.tag).toBe(style.tag === 'OL' ? 'decimal' : 'disc');
      expect(style.paddingLeft, style.tag).toBeGreaterThan(0);
    }

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('lists outside post bodies keep no markers', async ({ page }) => {
  await page.goto('/work');

  const styles = await listStyles(page.locator('ul, ol'));
  expect(styles.length).toBeGreaterThan(0);
  for (const style of styles) {
    expect(style.listStyleType, style.tag).toBe('none');
  }
});
