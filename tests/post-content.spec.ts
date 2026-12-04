import { expect, test } from '@playwright/test';
import { parsePostContent } from '../src/lib/post-content';

// Every post in posts/ has a description, so this fixture covers the
// fallback to the excerpt when the description is empty.
const fixture = (descriptionLine: string) => `+++
date = 2026-01-02T03:04:05
${descriptionLine}
tags = ["fixture"]
title = "Fixture Post"
+++

First paragraph of the fixture post.
`;

// Expected value: the body text of the fixture, as written above.
const excerpt = 'First paragraph of the fixture post.';

test('an empty description falls back to the excerpt', async () => {
  const { description } = await parsePostContent(fixture('description = ""'));
  expect(description).toBe(excerpt);
});

test('a whitespace-only description falls back to the excerpt', async () => {
  const { description } = await parsePostContent(fixture('description = "   "'));
  expect(description).toBe(excerpt);
});

test('a missing description falls back to the excerpt', async () => {
  const { description } = await parsePostContent(fixture('draft = false'));
  expect(description).toBe(excerpt);
});

test('a non-empty description is used as is', async () => {
  const { description } = await parsePostContent(fixture('description = "Front matter description."'));
  expect(description).toBe('Front matter description.');
});
