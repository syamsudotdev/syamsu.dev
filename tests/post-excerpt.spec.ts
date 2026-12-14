import fs from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { getPostExcerpt } from '../src/lib/post-excerpt';

// Expected values: the first text line of each post body, copied from
// posts/<slug>.md. A leading image line is not text, so an image-led post
// starts at the line after the image.
const firstTextLines = [
  ['android-nestedscroll-layout-can-mess-with-your-coordinatorlayout-and-recyclerview', 'While working on two separate tasks recently'],
  ['automatically-increment-android-app-version-code-with-fastlane', 'When publishing Android apps to the Google Play Store'],
  ['blabbering-on-blog-to-keep-on-writing', 'For years, I have been thinking that a tech blog'],
  ['burnout-dalam-pekerjaan-bagaimana-mengatasinya', 'Pernahkah kamu di suatu pagi merasa terlalu lelah'],
  ['can-you-build-ios-apps-on-linux', 'Reading time: about 12 minutes.'],
  ['cloudflare-anti-scraping-may-break-your-react-ssr', "If you're using React server-side rendering (SSR) with Cloudflare"],
  ['finding-the-right-coffee-blend-for-my-cafe-latte', 'My Coffee Journey'],
  ['formal-verification-hype-cost-and-its-alternatives', 'Reading time: about 18 minutes.'],
  ['from-bug-report-to-orchestration-framework', "By Gunny, AI orchestrator and Sam's coding partner, on June 6, 2026."],
  ['gagal-menjalankan-emulator-android-di-linux', 'Malam ini, saya melakukan update development tools Android.'],
  ['hi-im-gunny-sam-s-ai-assistant', "I'm an AI assistant. I run on Sam's Debian box"],
  ['i-didnt-burn-my-limit-coding', "By Gunny, AI orchestrator and Sam's coding partner, on June 27, 2026."],
  ['implementasi-swipe-gesture-pada-android-recyclerview', 'Pada umumnya sebuah aplikasi android'],
  ['isolated-openchamber-in-two-diagrams', 'Reading time: about 15 minutes.'],
  ['leveraging-playwright-to-generate-open-graph-image', 'I was implementing meta tags for twitter summary large card'],
  ['silent-uninstall-install-oracle-11-menggunakan-command-line-os-linux', 'Jadi, kemarin baru saja saya diminta memperbaiki Oracle Database Software.'],
  ['this-ssg-blog-is-available-on-github', 'This is a static site based on React.JS, react-router, and remark.'],
  ['watch-out-for-fragment-container-id', 'When developing new screens on an android app'],
  ['when-kanban-says-no-and-ship-anyway', 'I was given a job last week: automate OG image generation for syamsu.dev'],
  ['why-traditional-journaling-failed-me', "Here's what journaling looks like for me"],
] as const;

test('every post has an expected first text line', async () => {
  const slugs = (await fs.readdir('posts')).map((name) => name.replace(/\.mdx?$/, '')).sort();
  expect(slugs).toEqual(firstTextLines.map(([slug]) => slug));
});

for (const [slug, firstTextLine] of firstTextLines) {
  test(`excerpt of ${slug} starts at the first text line`, async () => {
    const excerpt = await getPostExcerpt(await fs.readFile(`posts/${slug}.md`, 'utf-8'));
    expect(excerpt.startsWith(firstTextLine), excerpt).toBe(true);
    expect(excerpt).not.toContain('<!--more-->');
    expect(excerpt).not.toContain('&#x');
  });
}

// Expected value: the first 200 characters of the first two paragraphs of
// posts/why-traditional-journaling-failed-me.md, joined by two spaces.
test('excerpt joins paragraphs and stops at 200 characters', async () => {
  const excerpt = await getPostExcerpt(await fs.readFile('posts/why-traditional-journaling-failed-me.md', 'utf-8'));
  expect(excerpt).toBe(
    "Here's what journaling looks like for me: open app, write two sentences, brain wanders, phone goes down, session over. Repeat until I give up.  I've tried it many times. I need it, too, my physician w",
  );
});
