import type { IndustryPageContent } from '~/content/industry-pages';

type IndustryPageProps = {
  page: IndustryPageContent;
  lang?: 'id' | 'ms-MY';
};

const labels = {
  id: {
    priority: 'Prioritas',
    journeyGuide: 'Panduan alur',
    context: 'Konteks',
    workspace: 'Ruang kerja',
    questions: 'Pertanyaan',
    beforeProceeding: 'Sebelum melangkah lebih jauh',
    nextStep: 'Langkah berikutnya',
    consultEmail: 'Konsultasi lewat email',
  },
  'ms-MY': {
    priority: 'Keutamaan',
    journeyGuide: 'Panduan perjalanan',
    context: 'Konteks',
    workspace: 'Skop kerja',
    questions: 'Soalan',
    beforeProceeding: 'Sebelum melangkah lebih jauh',
    nextStep: 'Langkah seterusnya',
    consultEmail: 'Konsultasi melalui emel',
  },
} as const;

export default function IndustryPage({ page, lang = 'id' }: IndustryPageProps) {
  const l = labels[lang];
  return (
    <main id="main-content" tabIndex={-1} lang={lang} className="min-h-screen">
      <section className="relative px-6 pt-20 pb-12 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-content">
          <div className="relative max-w-prose">
            <p className="mb-6 font-mono text-ui uppercase tracking-widest text-redline">{page.eyebrow}</p>
            <h1 id="page-title" tabIndex={-1} className="font-display text-[clamp(3.25rem,12vw,5.5rem)] leading-[0.95] tracking-[-0.02em]">
              {page.title}
            </h1>
            <p className="mt-8 max-w-xl font-body text-body text-ink/80">{page.summary}</p>
            <span className="annotation absolute -right-12 top-6 hidden rotate-[-4deg] lg:block" aria-hidden="true">{page.annotation}</span>
          </div>
        </div>
      </section>

      <div className="section-rule mx-auto max-w-content" />

      <section className="px-6 py-16 sm:py-20" aria-labelledby="ladder-heading">
        <div className="mx-auto max-w-content">
          <div className="max-w-prose">
            <p className="font-mono text-ui uppercase tracking-widest text-pencil">{l.priority}</p>
            <h2 id="ladder-heading" className="mt-4 font-heading text-heading-lg">{page.ladderTitle}</h2>
          </div>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.ladder.map((item, index) => (
              <li key={item.title} className="border-t-2 border-rule pt-5">
                <span className="font-mono text-ui text-redline">0{index + 1}</span>
                <h3 className="mt-5 font-heading text-heading">{item.title}</h3>
                <p className="mt-3 font-body text-body text-ink/80">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="section-rule mx-auto max-w-content" />

      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-content">
          <div className="max-w-prose border-l-2 border-redline bg-redline-wash px-6 py-5">
            <p className="font-mono text-ui uppercase tracking-wider text-redline">{page.operationalNote.label}</p>
            <h3 className="mt-3 font-heading text-heading">{page.operationalNote.title}</h3>
            <p className="mt-2 font-body text-body text-ink/80">{page.operationalNote.description}</p>
          </div>
        </div>
      </section>

      <div className="section-rule mx-auto max-w-content" />

      <section className="px-6 py-16 sm:py-20" aria-labelledby="journey-heading">
        <div className="mx-auto max-w-content">
          <div className="max-w-prose">
            <p className="mb-4 font-mono text-ui uppercase tracking-widest text-pencil">{l.journeyGuide}</p>
            <h2 id="journey-heading" className="font-heading text-heading-lg">{page.journeyTitle}</h2>
          </div>
          <ol className="mt-10 grid gap-px border border-rule bg-rule md:grid-cols-2">
            {page.journey.map((step, index) => (
              <li key={step.title} className="bg-paper p-6 sm:p-8">
                <span className="font-mono text-ui text-redline">0{index + 1}</span>
                <h3 className="mt-6 font-heading text-heading">{step.title}</h3>
                <p className="mt-3 max-w-sm font-body text-body text-ink/80">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="section-rule mx-auto max-w-content" />

      <section className="px-6 py-16 sm:py-20" aria-labelledby="context-heading">
        <div className="mx-auto grid max-w-content gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
          <div>
            <p className="font-mono text-ui uppercase tracking-widest text-pencil">{l.context}</p>
            <h2 id="context-heading" className="mt-4 font-heading text-heading-lg">{page.contextTitle}</h2>
          </div>
          <ul className="border-t border-rule">
            {page.context.map((item) => (
              <li key={item} className="border-b border-rule py-5 pl-5 font-body text-body text-ink/80 before:mr-3 before:text-redline before:content-['—']">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="section-rule mx-auto max-w-content" />

      <section className="px-6 py-16 sm:py-20" aria-labelledby="deliverables-heading">
        <div className="mx-auto grid max-w-content gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
          <div>
            <p className="font-mono text-ui uppercase tracking-widest text-pencil">{l.workspace}</p>
            <h2 id="deliverables-heading" className="mt-4 font-heading text-heading-lg">{page.deliverablesTitle}</h2>
          </div>
          <ul className="space-y-4 border-t border-rule pt-5">
            {page.deliverables.map((item) => (
              <li key={item} className="flex gap-3 font-body text-body text-ink/80">
                <span className="font-mono text-redline" aria-hidden="true">→</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="section-rule mx-auto max-w-content" />

      <section className="px-6 py-16 sm:py-20" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-prose">
          <p className="font-mono text-ui uppercase tracking-widest text-pencil">{l.questions}</p>
          <h2 id="faq-heading" className="mt-4 font-heading text-heading-lg">{l.beforeProceeding}</h2>
          <div className="mt-8 border-t border-rule">
            {page.faq.map((item) => (
              <details key={item.question} className="group border-b border-rule">
                <summary className="pressable flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 font-heading text-heading">
                  {item.question}
                  <span className="faq-icon font-mono text-redline transition-transform duration-[160ms] ease-out group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="pb-5 font-body text-body text-ink/80">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-bleed px-6 py-16 sm:py-20" aria-labelledby="contact-heading">
        <div className="mx-auto max-w-prose">
          <p className="font-mono text-ui uppercase tracking-widest text-redline">{l.nextStep}</p>
          <h2 id="contact-heading" className="mt-4 font-heading text-heading-lg">{page.ctaTitle}</h2>
          <p className="mt-4 font-body text-body text-ink/80">{page.ctaDescription}</p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <a href="mailto:hi@syamsu.dev" className="redaction-link pressable inline-flex min-h-11 items-center font-mono text-ui uppercase">
              {l.consultEmail}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
