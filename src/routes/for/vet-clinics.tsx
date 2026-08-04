import { createFileRoute } from '@tanstack/react-router';
import IndustryPage from '~/components/industry-page';
import { vetClinicsPage } from '~/content/industry-pages';
import { buildPageHead } from '~/utils/seo';

export const Route = createFileRoute('/for/vet-clinics')({
  head: () => buildPageHead({
    title: 'Kurangi pertanyaan berulang di klinik hewan — syamsu.dev',
    description: 'Rapikan informasi layanan, pertanyaan awal, dan tindak lanjut agar kerja admin lebih ringan dan pemilik hewan tahu langkah berikutnya.',
    path: '/for/vet-clinics',
  }),
  component: VetClinicsPage,
});

function VetClinicsPage() {
  return <IndustryPage page={vetClinicsPage} />;
}
