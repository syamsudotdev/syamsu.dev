import { createFileRoute, Link } from '@tanstack/react-router';
import { getLatestPosts } from '~/lib/posts';
import { buildPageHead } from '~/utils/seo';

export const Route = createFileRoute('/')({
  loader: () => getLatestPosts(),
  head: () => buildPageHead({
    title: 'Mochamad Noor Syamsu — Software engineer',
    description: 'Android and web engineer building useful products and practical digital improvements.',
    path: '/',
    imagePath: 'homepage.jpeg',
  }),
  component: HomeComponent,
});

const routes = [
  {
    to: '/for/recruiters' as const,
    title: 'Hire an engineer',
    detail: 'Android and web product work',
  },
  {
    to: '/for/businesses' as const,
    title: 'Improve a business',
    detail: 'Practical digital improvement',
    language: 'Bahasa Indonesia',
  },
  {
    to: '/work' as const,
    title: 'Explore work',
    detail: 'Products, platforms, and notes',
  },
];

function HomeComponent() {
  const latestPosts = Route.useLoaderData();
  const latestPost = latestPosts[0];

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen">
      <section className="px-6 pt-8 pb-10 sm:pt-12 sm:pb-16">
        <div className="mx-auto max-w-content">
          <div className="max-w-prose">
            <p className="mb-4 font-mono text-ui uppercase tracking-widest text-redline">Software engineer · product partner</p>
            <h1 id="page-title" tabIndex={-1} className="font-display text-[clamp(3.25rem,14vw,5.5rem)] leading-[0.9] tracking-[-0.02em]">Mochamad Noor Syamsu</h1>
            <p className="mt-5 max-w-md font-body text-body text-ink/80">I build dependable Android and web products, and help teams choose the next useful digital improvement.</p>
          </div>

          <nav className="mt-8" aria-label="Choose a path">
            <p className="mb-3 font-mono text-ui uppercase tracking-widest text-pencil">Choose a path</p>
            <div className="grid gap-2 md:grid-cols-[1.25fr_1fr] md:gap-4">
              {routes.map((route, index) => (
                <Link
                  key={route.to}
                  to={route.to}
                  className={`route-choice pressable ${index === 0 ? 'md:row-span-2' : ''}`}
                >
                  <span className="min-w-0">
                    <span className="flex items-center gap-3 font-heading text-[1.35rem] leading-tight text-ink md:text-heading-lg">
                      {route.title}
                      {route.language && <span className="font-mono text-[10px] uppercase tracking-wider text-pencil">{route.language}</span>}
                    </span>
                    <span className="mt-1 hidden font-body text-body text-ink/70 md:block">{route.detail}</span>
                  </span>
                  <span className="font-mono text-xl text-redline" aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </section>

      <div className="section-rule mx-auto max-w-content" />

      <section className="px-6 py-10 sm:py-14" aria-labelledby="proof-heading">
        <div className="mx-auto max-w-content">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-10">
            <div>
              <p id="proof-heading" className="font-mono text-ui uppercase tracking-widest text-pencil">Compact proof</p>
              <p className="mt-3 max-w-md font-body text-body text-ink/80">Since 2016: Kotlin, TypeScript, Android, iOS, and web work from MVPs to maintained products.</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-ui uppercase text-pencil">
              <span>Product delivery</span>
              <span>Maintenance</span>
              <span>Technical clarity</span>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-rule pt-5">
            <Link to="/posts" className="redaction-link pressable inline-flex min-h-11 items-center font-mono text-ui uppercase">View all writing</Link>
            {latestPost && (
              <Link to="/posts/$slug" params={{ slug: latestPost.slug }} className="redaction-link pressable inline-flex min-h-11 items-center font-mono text-ui uppercase">
                Latest: {latestPost.title}
              </Link>
            )}
            <a href="mailto:hi@syamsu.dev" className="redaction-link pressable inline-flex min-h-11 items-center font-mono text-ui uppercase">Contact</a>
          </div>
        </div>
      </section>
    </main>
  );
}
