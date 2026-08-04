import { createFileRoute, Link } from '@tanstack/react-router';
import { projects } from '~/content/projects';
import { buildPageHead } from '~/utils/seo';

export const Route = createFileRoute('/for/recruiters')({
  head: () => buildPageHead({
    title: 'Hire Mochamad Noor Syamsu — syamsu.dev',
    description: 'Android and web engineer working across product delivery, maintenance, and technical clarity.',
    path: '/for/recruiters',
  }),
  component: RecruitersPage,
});

function RecruitersPage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen">
      <section className="px-6 pt-20 pb-12 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-content">
          <div className="max-w-prose">
            <p className="mb-6 font-mono text-ui uppercase tracking-widest text-redline">For recruiters</p>
            <h1 id="page-title" tabIndex={-1} className="font-display text-[clamp(3.5rem,12vw,5.5rem)] leading-[0.95] tracking-[-0.02em]">Engineer for products that need to keep working.</h1>
            <p className="mt-8 font-body text-body text-ink/80">I work across Android and web products, from focused MVP delivery to the ongoing work of making established systems clearer and more dependable.</p>
          </div>
        </div>
      </section>

      <div className="section-rule mx-auto max-w-content" />

      <section className="px-6 py-16 sm:py-20" aria-labelledby="evidence-heading">
        <div className="mx-auto grid max-w-content gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
          <div>
            <p className="font-mono text-ui uppercase tracking-widest text-pencil">Evidence</p>
            <h2 id="evidence-heading" className="mt-4 font-heading text-heading-lg">Product work, not placeholders.</h2>
          </div>
          <ul className="border-t border-rule">
            {projects.slice(0, 3).map((project) => (
              <li key={project.title} className="border-b border-rule py-5">
                <h3 className="font-heading text-heading">{project.title}</h3>
                <p className="mt-2 font-body text-body text-ink/80">{project.shortDescription}</p>
              </li>
            ))}
            <li className="py-5">
              <Link to="/work" className="redaction-link pressable inline-flex min-h-11 items-center font-mono text-ui uppercase">View complete work</Link>
            </li>
          </ul>
        </div>
      </section>

      <div className="section-rule mx-auto max-w-content" />

      <section className="px-6 py-16 sm:py-20" aria-labelledby="approach-heading">
        <div className="mx-auto max-w-content">
          <p className="font-mono text-ui uppercase tracking-widest text-pencil">How I work</p>
          <h2 id="approach-heading" className="mt-4 max-w-prose font-heading text-heading-lg">Clear systems, useful delivery, and room for the next engineer.</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              ['Start from the product', 'Understand the customer path and the operating constraints before choosing a solution.'],
              ['Keep work legible', 'Use clear code, documentation, and decisions that make handoff less costly.'],
              ['Improve in place', 'Ship practical changes while respecting the systems and people already involved.'],
            ].map(([title, description]) => (
              <div key={title} className="border-t-2 border-rule pt-5">
                <h3 className="font-heading text-heading">{title}</h3>
                <p className="mt-3 font-body text-body text-ink/80">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-bleed px-6 py-16 sm:py-20" aria-labelledby="contact-heading">
        <div className="mx-auto max-w-prose">
          <p className="font-mono text-ui uppercase tracking-widest text-redline">Contact</p>
          <h2 id="contact-heading" className="mt-4 font-heading text-heading-lg">Let&apos;s discuss the role.</h2>
          <p className="mt-4 font-body text-body text-ink/80">My resume is available on request. Email is the best first step.</p>
          <a href="mailto:hi@syamsu.dev?subject=Role%20opportunity" className="redaction-link pressable mt-8 inline-flex min-h-11 items-center font-mono text-ui uppercase">Email me</a>
        </div>
      </section>
    </main>
  );
}
