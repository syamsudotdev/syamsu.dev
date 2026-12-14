import { expect, test } from '@playwright/test';
import { isDraft } from '../src/lib/post-draft';

const post = (frontMatterLine: string, body = 'Body text.') => `+++
date = 2026-01-02T03:04:05
${frontMatterLine}
title = "Fixture Post"
+++

${body}
`;

// Expected values: TOML front matter rules. draft = true marks a draft, any
// spacing around the equals sign is valid TOML, and a missing key means published.
const cases: [string, string, boolean][] = [
  ['draft = true', post('draft = true'), true],
  ['draft=true without spaces', post('draft=true'), true],
  ['draft = false', post('draft = false'), false],
  ['no draft key', post('slug = "fixture"'), false],
  ['draft = true only in the body', post('draft = false', 'draft = true'), false],
];

for (const [name, content, expected] of cases) {
  test(`isDraft: ${name}`, () => {
    expect(isDraft(content)).toBe(expected);
  });
}
