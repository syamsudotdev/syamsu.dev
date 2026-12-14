// A post is a draft when its +++ front matter sets draft to true. TOML allows
// any spacing around the equals sign, and a draft line in the body does not count.
export function isDraft(content: string): boolean {
  const frontMatter = content.match(/^\+\+\+\r?\n([\s\S]*?)\r?\n\+\+\+/)?.[1] ?? '';
  return /^draft\s*=\s*true\s*$/m.test(frontMatter);
}
