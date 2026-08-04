type OpenGraphTwitterMeta = {
  title: string;
  description: string;
  path: string;
  imagePath?: string;
  type?: 'website' | 'article';
};

type PageHead = OpenGraphTwitterMeta & {
  path: string;
  robots?: string;
};

const siteUrl = 'https://syamsu.dev';

export function buildOpenGraphTwitterMeta({
  title,
  description,
  path,
  imagePath,
  type = 'website',
}: OpenGraphTwitterMeta) {
  const image = imagePath ? `${siteUrl}/meta/${imagePath}` : undefined;

  return [
    { property: 'og:site_name', content: 'syamsu.dev' },
    { property: 'og:type', content: type },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: `${siteUrl}${path}` },
    ...(image ? [{ property: 'og:image', content: image }] : []),
    { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' },
    { name: 'twitter:site', content: '@syamsudotdev' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    ...(image ? [{ name: 'twitter:image', content: image }] : []),
  ];
}

export function buildPageHead({ title, description, path, robots, imagePath, type }: PageHead) {
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      ...(robots ? [{ name: 'robots', content: robots }] : []),
      ...buildOpenGraphTwitterMeta({ title, description, path, imagePath, type }),
    ],
    links: [{ rel: 'canonical', href: `${siteUrl}${path}` }],
  };
}
