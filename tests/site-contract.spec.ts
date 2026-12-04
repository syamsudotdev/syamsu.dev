import { expect, test, type Page } from '@playwright/test';
import { buildPageHead } from '../src/utils/seo';

const routeChoices = ['/for/recruiters', '/for/businesses', '/work'] as const;
const emailHref = 'mailto:hi@syamsu.dev';
const indonesianRoutes = ['/for/businesses', '/for/vet-clinics'];

function collectServerFunctionErrors(page: Page) {
  const errors: string[] = [];
  page.on('response', (response) => {
    if (response.url().includes('/_serverFn/') && response.status() >= 400) {
      errors.push(`${response.url()} — ${response.status()}`);
    }
  });
  return errors;
}

test('homepage route choices navigate without server-function errors', async ({ page }) => {
  const serverFunctionErrors = collectServerFunctionErrors(page);
  await page.goto('/');

  const routeChooser = page.getByRole('navigation', { name: 'Choose a path' });
  await expect(routeChooser.getByRole('link')).toHaveCount(routeChoices.length);

  for (const path of routeChoices) {
    const link = routeChooser.locator(`a[href="${path}"]`);
    await expect(link).toBeVisible();
    await link.click();
    await page.waitForURL(`**${path}`);
    await page.goto('/');
  }

  expect(serverFunctionErrors).toEqual([]);
});

test('homepage route chooser fits a 360px mobile width', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
  const routeChooser = page.getByRole('navigation', { name: 'Choose a path' });
  for (const path of routeChoices) {
    await expect(routeChooser.locator(`a[href="${path}"]`)).toBeInViewport();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('business pages pass the mobile text overflow audit', async ({ page }) => {
  for (const path of indonesianRoutes) {
    for (const width of [280, 320, 360, 390]) {
      await page.setViewportSize({ width, height: 640 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);

      await expect(page.getByRole('main')).toBeInViewport();
      await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();

      const audit = await page.evaluate((viewportWidth) => {
        const tolerance = 1;
        const textSelector = 'h1,h2,h3,p,a,li,summary,span';
        const isVisible = (element: Element) => {
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0' && rect.width > 0 && rect.height > 0;
        };
        const describe = (element: Element) => {
          const rect = element.getBoundingClientRect();
          const text = element.textContent?.trim().replace(/\s+/g, ' ').slice(0, 48) || '(no text)';
          return `${element.tagName.toLowerCase()}#${element.id || '-'} [${Math.round(rect.left)},${Math.round(rect.right)}] ${text}`;
        };
        const allElements = [...document.querySelectorAll('*')].filter(isVisible);
        const textOverflow = [...document.querySelectorAll(textSelector)]
          .filter((element) => isVisible(element) && element.textContent?.trim())
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            return rect.left < -tolerance || rect.right > viewportWidth + tolerance;
          })
          .map(describe);
        const horizontalClip = allElements
          .filter((element) => ['hidden', 'clip', 'scroll', 'auto'].includes(getComputedStyle(element).overflowX))
          .filter((element) => element.scrollWidth > element.clientWidth + tolerance)
          .map((element) => `${describe(element)} scroll=${element.scrollWidth}/${element.clientWidth}`);
        const verticalTextClip = allElements
          .filter((element) => element.textContent?.trim() && ['hidden', 'clip'].includes(getComputedStyle(element).overflowY))
          .filter((element) => element.scrollHeight > element.clientHeight + tolerance)
          .map((element) => `${describe(element)} scroll=${element.scrollHeight}/${element.clientHeight}`);

        return { documentWidth: document.documentElement.scrollWidth, textOverflow, horizontalClip, verticalTextClip };
      }, width);

      expect(audit, `${path} at ${width}px: ${JSON.stringify(audit)}`).toEqual({
        documentWidth: width,
        textOverflow: [],
        horizontalClip: [],
        verticalTextClip: [],
      });
    }
  }
});

test('recognized routes and unknown paths declare exact document language', async ({ page }) => {
  for (const [path, language] of [
    ['/for/recruiters', 'en'],
    ['/work', 'en'],
    ...indonesianRoutes.map((path) => [path, 'id']),
  ]) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
  }

  for (const path of ['/proposal/unknown', '/for/businesses-old']) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  }
});

test('Indonesian pages keep skip link translated and navigation marked English', async ({ page }) => {
  await page.goto('/for/businesses');

  await expect(page.getByRole('link', { name: 'Lewati ke konten utama' })).toBeVisible();
  const primaryNavigation = page.locator('header nav[aria-label="Primary navigation"]');
  await expect(primaryNavigation).toHaveCount(2);
  for (const navigation of await primaryNavigation.all()) {
    await expect(navigation).toHaveAttribute('lang', 'en');
  }
});

test('Indonesian business and industry pages use Indonesian structural labels', async ({ page }) => {
  for (const path of ['/for/businesses', '/for/vet-clinics']) {
    await page.goto(path);
    const main = page.getByRole('main');

    await expect(main.getByText('Panduan alur', { exact: true })).toBeVisible();
    await expect(main.getByText('Field guide', { exact: true })).toHaveCount(0);
  }

  const main = page.getByRole('main');
  await expect(main.getByText('Konteks', { exact: true })).toBeVisible();
  await expect(main.getByText('Context', { exact: true })).toHaveCount(0);
});

test('Indonesian heading IDs follow required DOM order', async ({ page }) => {
  for (const { path, headingIds } of [
    { path: '/for/businesses', headingIds: ['ladder-heading', 'process-heading'] },
    { path: '/for/vet-clinics', headingIds: ['ladder-heading', 'journey-heading', 'context-heading'] },
  ] as const) {
    await page.goto(path);
    for (const id of headingIds) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }

    const inOrder = await page.evaluate((ids) => ids.slice(1).every((id, index) => {
      const previous = document.getElementById(ids[index]);
      const current = document.getElementById(id);
      return Boolean(previous && current && previous.compareDocumentPosition(current) & Node.DOCUMENT_POSITION_FOLLOWING);
    }), headingIds);
    expect(inOrder, `${path}: ${headingIds.join(' before ')}`).toBe(true);
  }
});

test('business consultation areas use one email CTA and no WhatsApp link', async ({ page }) => {
  for (const path of ['/for/businesses', '/for/vet-clinics']) {
    await page.goto(path);
    const contactArea = page.locator('section[aria-labelledby="contact-heading"]');
    const emailCta = contactArea.locator(`a[href="${emailHref}"]`);

    await expect(contactArea).toHaveCount(1);
    await expect(emailCta).toHaveCount(1);
    await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
  }
});

test('vet page is indexable', async ({ page }) => {
  const vetResponse = await page.goto('/for/vet-clinics');
  expect(vetResponse?.ok()).toBe(true);
  await expect(page.locator('meta[name="robots"][content~="noindex"]')).toHaveCount(0);
});

test('desktop keyboard navigation focuses its destination but history does not', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  // Wait until the client app is interactive, so Enter activates the link through React instead of a full page load.
  await page.waitForLoadState('networkidle');

  const primaryNavigation = page.getByRole('navigation', { name: 'Primary navigation' });
  const workLink = primaryNavigation.getByRole('link', { name: 'Work' });
  await workLink.focus();
  await expect(workLink).toBeFocused();
  await page.keyboard.press('Enter');
  await page.waitForURL('**/work');
  await expect(page.locator('#page-title')).toBeFocused();

  await primaryNavigation.getByRole('link', { name: 'Home' }).focus();
  await page.goBack();
  await page.waitForURL('**/');
  await expect(page.locator('#page-title')).not.toBeFocused();
});

test('modified Enter does not arm destination title focus', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  const workLink = page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Work' });
  await workLink.evaluate((link) => {
    link.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'Enter',
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    }));
  });
  await expect(page).toHaveURL(/\/$/);

  await page.getByRole('navigation', { name: 'Choose a path' }).getByRole('link', { name: 'Explore work' }).click();
  await page.waitForURL('**/work');
  await expect(page.locator('#page-title')).not.toBeFocused();
});

test('home and post detail expose complete Open Graph URLs and types', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://syamsu.dev/');

  const postPath = await page.locator('a[href^="/posts/"]').first().getAttribute('href');
  expect(postPath).toBeTruthy();
  await page.goto(postPath!);
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `https://syamsu.dev${postPath}`);
});

// Expected values: the front-matter description of
// posts/isolated-openchamber-in-two-diagrams.md, and the first-paragraph
// excerpt that commit 7b989cc rendered for a post with an empty description.
const postDescriptions = [
  {
    path: '/posts/isolated-openchamber-in-two-diagrams',
    description:
      'How I run OpenCode AI coding agents in one locked-down Docker container, with OpenChamber lead sessions and the oh-my-opencode-slim (OMO-Slim) plugin.',
  },
  {
    path: '/posts/why-traditional-journaling-failed-me',
    description:
      "I've tried it many times. I need it, too, my physician wants day-to-day data on how I'm doing. But every method assumes I can sit with a blank page and produce coherent paragraphs. I can't.  The probl",
  },
];

for (const { path, description } of postDescriptions) {
  test(`post ${path} meta descriptions use front matter or the excerpt`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', description);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', description);
    await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute('content', description);
  });
}

test('page head forwards an explicit Open Graph type', () => {
  const head = buildPageHead({
    title: 'Article',
    description: 'Article description',
    path: '/article',
    type: 'article',
  });

  expect(head.meta).toContainEqual({ property: 'og:type', content: 'article' });
  expect(head.meta).toContainEqual({ property: 'og:url', content: 'https://syamsu.dev/article' });
});
