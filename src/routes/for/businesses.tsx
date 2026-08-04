import { createFileRoute, Link } from '@tanstack/react-router';
import { buildPageHead } from '~/utils/seo';

export const Route = createFileRoute('/for/businesses')({
  head: () => buildPageHead({
    title: 'Kurangi kerja berulang untuk bisnis — syamsu.dev',
    description: 'Saya membantu bisnis mengurangi kerja berulang dengan memperjelas alur pelanggan dan merapikan pekerjaan manual.',
    path: '/for/businesses',
  }),
  component: BusinessesPage,
});

function BusinessesPage() {
  return (
    <main id="main-content" tabIndex={-1} lang="id" className="min-h-screen">
      <section className="relative px-6 pt-20 pb-12 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-content">
          <div className="relative max-w-prose">
            <p className="mb-6 font-mono text-ui uppercase tracking-widest text-redline">Kurangi kerja berulang</p>
            <h1 id="page-title" tabIndex={-1} className="font-display text-[clamp(3.25rem,12vw,5.5rem)] leading-[0.95] tracking-[-0.02em]">Kurangi pekerjaan berulang. Hemat waktu operasional.</h1>
            <p className="mt-8 font-body text-body text-ink/80">Saya membantu bisnis memperjelas alur pelanggan dan mengurangi pekerjaan manual yang membuang waktu—tanpa langsung membuat aplikasi.</p>
            <span className="annotation absolute -right-10 top-8 hidden rotate-[-4deg] lg:block" aria-hidden="true">mulai dari waktu yang terbuang</span>
          </div>
        </div>
      </section>

      <div className="section-rule mx-auto max-w-content" />

      <section className="px-6 py-16 sm:py-20" aria-labelledby="ladder-heading">
        <div className="mx-auto max-w-content">
          <p className="font-mono text-ui uppercase tracking-widest text-pencil">Prioritas</p>
          <h2 id="ladder-heading" className="mt-4 max-w-prose font-heading text-heading-lg">Kurangi kerja ulang sebelum menambah sistem.</h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Situs web', 'Kurangi pertanyaan dasar yang berulang dengan informasi yang jelas.'],
              ['Alat bantu', 'Hilangkan satu tugas manual yang berulang.'],
              ['Otomasi', 'Hubungkan penerusan informasi atau pengingat yang sudah tervalidasi.'],
              ['Perangkat lunak khusus', 'Bangun hanya ketika alat dan proses yang ada tidak cukup.'],
            ].map(([title, description], index) => (
              <li key={title} className="border-t-2 border-rule pt-5">
                <span className="font-mono text-ui text-redline">0{index + 1}</span>
                <h3 className="mt-5 font-heading text-heading">{title}</h3>
                <p className="mt-3 font-body text-body text-ink/80">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="section-rule mx-auto max-w-content" />

      <section className="px-6 py-16 sm:py-20" aria-labelledby="process-heading">
        <div className="mx-auto max-w-content">
          <p className="font-mono text-ui uppercase tracking-widest text-pencil">Panduan alur</p>
          <h2 id="process-heading" className="mt-4 max-w-prose font-heading text-heading-lg">Temukan bagian kerja yang paling banyak membuang waktu.</h2>
          <ol className="mt-10 grid gap-px border border-rule bg-rule md:grid-cols-4">
            {[
              ['Catat', 'Catat pertanyaan, penerusan informasi, dan pekerjaan manual yang terus berulang.'],
              ['Pahami', 'Pahami penyebabnya dan dampaknya pada waktu kerja.'],
              ['Pilih langkah kecil', 'Pilih langkah terkecil untuk menghemat waktu atau memperjelas langkah berikutnya.'],
              ['Bangun jika perlu', 'Bangun hanya bila pilihan yang lebih ringan tidak cukup.'],
            ].map(([title, description], index) => (
              <li key={title} className="bg-paper p-6 sm:p-7">
                <span className="font-mono text-ui text-redline">0{index + 1}</span>
                <h3 className="mt-6 font-heading text-heading">{title}</h3>
                <p className="mt-3 font-body text-body text-ink/80">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="section-rule mx-auto max-w-content" />

      <section className="px-6 py-16 sm:py-20" aria-labelledby="proof-heading">
        <div className="mx-auto grid max-w-content gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
          <div>
            <p className="font-mono text-ui uppercase tracking-widest text-pencil">Bukti kerja</p>
            <h2 id="proof-heading" className="mt-4 font-heading text-heading-lg">Pengalaman membangun dan merawat produk.</h2>
          </div>
          <div className="border-t border-rule pt-5">
            <p className="font-body text-body text-ink/80">Saya berpengalaman membangun dan merawat produk digital, dari peluncuran awal sampai perbaikan pada produk yang sudah berjalan.</p>
            <Link to="/work" className="redaction-link pressable mt-6 inline-flex min-h-11 items-center font-mono text-ui uppercase">Lihat portofolio</Link>
            <p className="mt-8 border-t border-rule pt-5 font-body text-body text-ink/80">Di klinik hewan, pertanyaan dan tindak lanjut yang berulang dapat menyita waktu staf.</p>
            <Link to="/for/vet-clinics" className="redaction-link pressable mt-4 inline-flex min-h-11 items-center font-mono text-ui uppercase">Untuk klinik hewan</Link>
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-bleed px-6 py-16 sm:py-20" aria-labelledby="contact-heading">
        <div className="mx-auto max-w-prose">
          <p className="font-mono text-ui uppercase tracking-widest text-redline">Mulai percakapan</p>
          <h2 id="contact-heading" className="mt-4 font-heading text-heading-lg">Ceritakan pekerjaan yang paling sering diulang.</h2>
          <p className="mt-4 font-body text-body text-ink/80">Saya mulai dari satu pekerjaan berulang tanpa menambah sistem baru.</p>
          <a href="mailto:hi@syamsu.dev" className="redaction-link pressable mt-8 inline-flex min-h-11 items-center font-mono text-ui uppercase">Konsultasi lewat email</a>
        </div>
      </section>
    </main>
  );
}
