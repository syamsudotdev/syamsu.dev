import { createServerFn } from '@tanstack/react-start';
import { staticFunctionMiddleware } from '@tanstack/start-static-server-functions';
import { getPostExcerpt } from './post-excerpt';

// Exported apart from the server function, so tests can parse a fixture
// without the Start runtime and the posts directory.
export async function parsePostContent(content: string) {
  const titleLine = content
    .split('\n')
    .find(line => line.startsWith('title = "'));

  const title = titleLine?.substring(
    titleLine.indexOf('"') + 1,
    titleLine.lastIndexOf('"'),
  );

  const tagsLine = content
    .split('\n')
    .find(line => line.startsWith('tags = '));
  const tags: string[] = JSON.parse(
    tagsLine?.substring(tagsLine.indexOf('= ') + 1)?.trim() || '[]',
  );

  const dateLine = content
    .split('\n')
    .find(line => line.startsWith('date = '));
  const dateString =
    dateLine
      ?.substring(dateLine.indexOf('= ') + 1)
      ?.trim()
      ?.substring(0, 10) || '';

  const descriptionLine = content
    .split('\n')
    .find(line => line.startsWith('description = '));
  const description: string = JSON.parse(
    descriptionLine?.substring(descriptionLine.indexOf('= ') + 1)?.trim() ||
      '""',
  );

  const short = await getPostExcerpt(content);
  const post = content.replace('<!--more-->', '');
  return {
    title: title || '',
    description: description.trim() || short,
    post,
    tags,
    date: dateString,
  };
}

export const getPostContent = createServerFn({ method: 'GET' })
  .middleware([staticFunctionMiddleware])
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const fs = await import('node:fs/promises');
    return parsePostContent(await fs.readFile(`posts/${slug}.md`, 'utf-8'));
  });
