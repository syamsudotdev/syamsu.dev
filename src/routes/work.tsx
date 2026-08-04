import { createFileRoute } from '@tanstack/react-router';
import { projects, type ProjectData } from '~/content/projects';
import { buildPageHead } from '~/utils/seo';

export const Route = createFileRoute('/work')({
  head: () => buildPageHead({
    title: 'Work — syamsu.dev',
    description: 'Selected Android, iOS, web, and open-source work by Mochamad Noor Syamsu.',
    path: '/work',
  }),
  component: WorkPage,
});

const maxTags = 5;

function ProjectEntry({ project }: { project: ProjectData }) {
  const tech = [...project.tech].sort((a, b) => a.localeCompare(b));
  const visibleTech = tech.slice(0, maxTags);

  return (
    <article className="border-b border-rule py-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:gap-12">
        <p className="shrink-0 font-mono text-ui uppercase text-pencil lg:w-48">{project.time}</p>
        <div className="min-w-0 flex-1">
          <h2 className="font-heading text-heading-lg">{project.title}</h2>
          <p className="mt-3 max-w-prose font-body text-body text-ink/80">{project.shortDescription}</p>
          <ul className="mt-4 space-y-1">
            {project.description.split('\n').map((line) => (
              <li key={line} className="flex gap-2 text-sm text-pencil">
                <span className="text-redline" aria-hidden="true">—</span>
                {line.replace(/^- /, '')}
              </li>
            ))}
          </ul>
          <p className="mt-5 font-mono text-[11px] uppercase leading-6 text-pencil">
            {visibleTech.join(' · ')}{tech.length > maxTags ? ` · +${tech.length - maxTags}` : ''}
          </p>
        </div>
      </div>
    </article>
  );
}

function WorkPage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen">
      <section className="px-6 pt-20 pb-12 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-content">
          <div className="max-w-prose">
            <p className="mb-6 font-mono text-ui uppercase tracking-widest text-redline">Portfolio</p>
            <h1 id="page-title" tabIndex={-1} className="font-display text-[clamp(3.5rem,12vw,5.5rem)] leading-[0.95] tracking-[-0.02em]">Work across mobile and web.</h1>
            <p className="mt-8 font-body text-body text-ink/80">A chronological record of products I have helped build, maintain, and improve.</p>
          </div>
        </div>
      </section>

      <div className="section-rule mx-auto max-w-content" />

      <section className="px-6 py-12 sm:py-16" aria-label="Project catalogue">
        <div className="mx-auto max-w-content">
          {projects.map((project) => <ProjectEntry key={`${project.title}-${project.time}`} project={project} />)}
        </div>
      </section>
    </main>
  );
}
