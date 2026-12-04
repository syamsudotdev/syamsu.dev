import { remark } from 'remark';
import stripMarkdown from 'strip-markdown';

// Image-only lines are removed instead of the first line, so an image-led
// post and a text-led post both start at their first text line.
export async function getPostExcerpt(content: string): Promise<string> {
  const parts = content.split('+++');
  const markdown = (parts.length > 2 ? parts.slice(2).join('+++') : content)
    .replace(/^!\[[^\]]*\]\([^)]*\)[ \t]*$/gm, '');
  const strippedMarkdown = await remark().use(stripMarkdown).process(markdown);

  return strippedMarkdown
    .toString()
    .replaceAll(' ', ' ')
    .split('\n')
    .join(' ')
    .trim()
    .substring(0, 200);
}
