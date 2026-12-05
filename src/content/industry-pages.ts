export type IndustryPageContent = {
  eyebrow: string;
  title: string;
  summary: string;
  annotation: string;
  journeyTitle: string;
  journey: Array<{ title: string; description: string }>;
  operationalNote: { label: string; title: string; description: string };
  contextTitle: string;
  context: string[];
  ladderTitle: string;
  ladder: Array<{ title: string; description: string }>;
  deliverablesTitle: string;
  deliverables: string[];
  faq: Array<{ question: string; answer: string }>;
  ctaTitle: string;
  ctaDescription: string;
};

export const vetClinicsPage: IndustryPageContent = {
  eyebrow: 'Kurangi kerja admin berulang',
  title: 'Kurangi pertanyaan berulang. Ringankan kerja admin klinik.',
  summary: 'Rapikan informasi layanan, jadwal, dan tindak lanjut agar pemilik hewan tahu langkah berikutnya dan staf tidak perlu mengulang jawaban yang sama.',
  annotation: 'mulai dari pertanyaan berulang',
  journeyTitle: 'Buat setiap pemilik hewan tahu apa yang harus dilakukan berikutnya.',
  journey: [
    { title: 'Temukan layanan', description: 'Informasi layanan dan jadwal yang jelas mengurangi jawaban berulang dari staf.' },
    { title: 'Tanya atau jadwalkan', description: 'Pertanyaan awal lebih terarah agar chat tidak bolak-balik.' },
    { title: 'Datang dengan siap', description: 'Informasi awal tersedia lebih awal agar staf tidak perlu mengulang pertanyaan yang sama.' },
    { title: 'Lanjutkan perawatan', description: 'Pemilik hewan tahu tindak lanjut yang jelas tanpa staf mengulang arahan.' },
  ],
  operationalNote: {
    label: 'Waktu admin',
    title: 'Kurangi jawaban berulang di chat.',
    description: 'Jawab pertanyaan umum lebih awal, lalu teruskan hanya kebutuhan yang memerlukan keputusan staf. Tidak perlu dashboard baru.',
  },
  contextTitle: 'Di mana waktu admin terbuang',
  context: [
    'Informasi layanan tersebar di beberapa tempat.',
    'Chat tidak terstruktur sehingga pertanyaan yang sama diulang.',
    'Tindak lanjut bergantung pada ingatan staf.',
  ],
  ladderTitle: 'Kurangi kerja ulang sebelum menambah sistem.',
  ladder: [
    { title: 'Situs web', description: 'Rapikan informasi dasar agar pertanyaan umum berkurang.' },
    { title: 'Alat bantu', description: 'Hilangkan satu tugas manual yang berulang.' },
    { title: 'Otomasi', description: 'Kirim pengingat vaksinasi, pemeriksaan, grooming, atau tindak lanjut setelah jadwal dan persetujuan pelanggan sudah jelas.' },
    { title: 'Perangkat lunak khusus', description: 'Bangun hanya ketika alat dan proses yang ada tidak cukup.' },
  ],
  deliverablesTitle: 'Yang dapat mengurangi kerja admin',
  deliverables: ['Audit pertanyaan yang sering berulang', 'Peta titik penerusan dan tindak lanjut', 'Satu perbaikan yang diprioritaskan', 'Catatan titik penerusan yang mudah dipakai tim'],
  faq: [
    { question: 'Haruskah langsung membuat aplikasi?', answer: 'Tidak. Saya mulai dari masalah dan alur yang paling perlu diperjelas. Aplikasi hanya masuk akal jika langkah yang lebih ringan tidak cukup.' },
    { question: 'Apakah sistem lama harus diganti?', answer: 'Tidak harus. Saya mencari cara untuk memperjelas atau melengkapi alur yang sudah dipakai sebelum menyarankan perubahan besar.' },
  ],
  ctaTitle: 'Ceritakan pertanyaan yang paling sering dijawab staf.',
  ctaDescription: 'Mulai dari pertanyaan atau tindak lanjut yang paling sering diulang staf.',
};
