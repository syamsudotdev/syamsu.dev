import { createFileRoute, Link } from '@tanstack/react-router';
import { getPostWithLink } from '~/lib/posts';
import { buildOpenGraphTwitterMeta } from '~/utils/seo';

export const Route = createFileRoute('/posts/')({
  loader: async () => {
    const posts = await getPostWithLink();
    return { posts: await Promise.all(posts) };
  },
  head: () => ({
    meta: [
      { title: 'Writing — syamsu.dev' },
      {
        name: 'description',
        content: 'Mochamad Noor Syamsu Web Homepage - Posts',
      },
      ...buildOpenGraphTwitterMeta({
        title: 'Writing — syamsu.dev',
        description: 'Mochamad Noor Syamsu Web Homepage - Posts',
        path: '/posts',
        imagePath: 'posts.jpeg',
      }),
    ],
  }),
  component: PostsComponent,
});

function PostsComponent() {
  const { posts } = Route.useLoaderData();

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-paper">
      <section className="pt-24 pb-8 px-6">
        <div className="max-w-prose mx-auto">
          <h1 id="page-title" tabIndex={-1} className="font-display text-display mb-4">
            Writing
          </h1>
          <p className="text-pencil font-body text-body">
            Technical thoughts, guides, and notes on building software.
          </p>
        </div>
      </section>

      <div className="section-rule max-w-prose mx-auto" />

      <section className="py-8 px-6">
        <div className="max-w-prose mx-auto">
          {posts.map((post) => (
            <Link
              key={post.link}
              to="/posts/$slug"
              params={{ slug: post.link }}
              className="archive-row group flex flex-col gap-2 py-6 border-b border-rule min-[481px]:flex-row min-[481px]:items-start min-[481px]:justify-between min-[481px]:gap-8"
            >
              <div className="min-w-0 flex-1">
                <h2 className="archive-title font-heading text-heading-lg">
                  {post.title}
                </h2>
              </div>
              <span className="font-mono text-ui uppercase text-pencil shrink-0 min-[481px]:mt-1.5">
                {post.date}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
