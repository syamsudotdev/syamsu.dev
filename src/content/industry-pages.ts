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

export const semaPetCarePage: IndustryPageContent = {
  eyebrow: 'Kurangi kerja admin · SEMA\u00A0Pet\u00A0Care',
  title: 'Kurangi kerja admin antara Instagram, WhatsApp, dan Vethub.',
  summary: 'Perjelas pertanyaan masuk, penerusan informasi, dan tindak lanjut tanpa mengganti Vethub. Ini hipotesis awal yang perlu dikonfirmasi bersama tim SEMA Pet Care.',
  annotation: 'hipotesis untuk dikonfirmasi',
  journeyTitle: 'Perjelas penerusan informasi tanpa menambah sistem.',
  journey: [
    { title: 'Temukan SEMA', description: 'Tampaknya Instagram menjadi tempat orang mengenal layanan dan mengajukan pertanyaan pertama; perlu dikonfirmasi.' },
    { title: 'Mulai percakapan', description: 'Perlu dikonfirmasi apakah WhatsApp menjadi jalur untuk memahami pertanyaan dan kebutuhan awal.' },
    { title: 'Gunakan layanan yang ada', description: 'Tampaknya Vethub sudah menjadi bagian dari alur; perannya perlu dikonfirmasi.' },
    { title: 'Lanjutkan perawatan', description: 'Perlu dikonfirmasi apakah perawatan preventif dan grooming memerlukan tindak lanjut yang lebih jelas.' },
  ],
  operationalNote: {
    label: 'Hipotesis operasional',
    title: 'Jawab pertanyaan umum lebih awal.',
    description: 'Teruskan kebutuhan penting ke staf, lalu catat hasil yang relevan di Vethub. Tidak perlu sistem baru.',
  },
  contextTitle: 'Asumsi publik yang perlu dikonfirmasi',
  context: [
    'Perlu dikonfirmasi apakah komunikasi publik banyak berlangsung melalui Instagram.',
    'Perlu dikonfirmasi apakah WhatsApp menjadi jalur percakapan untuk calon pelanggan.',
    'Perlu dikonfirmasi peran Vethub dalam ekosistem layanan.',
    'Perlu dikonfirmasi relevansi perawatan preventif dan grooming dalam konteks layanan.',
  ],
  ladderTitle: 'Kurangi kerja berulang sebelum menambah sistem.',
  ladder: [
    { title: 'Situs web', description: 'Uji ringkasan layanan dan langkah awal yang konsisten dengan informasi publik.' },
    { title: 'Alat bantu', description: 'Uji bantuan kecil untuk menjawab pertanyaan awal atau mengarahkan kebutuhan.' },
    { title: 'Otomasi', description: 'Gunakan pengingat hanya untuk jadwal yang sudah dikonfirmasi, disetujui pelanggan, dan masih memerlukan tindak lanjut.' },
    { title: 'Perangkat lunak khusus', description: 'Tidak disarankan sebelum kebutuhan yang tidak dapat ditangani Vethub benar-benar dikonfirmasi.' },
  ],
  deliverablesTitle: 'Validasi awal yang dapat dilakukan',
  deliverables: ['Validasi jalur Instagram, WhatsApp, dan Vethub bersama tim', 'Peta pertanyaan berulang, titik penerusan informasi, dan pekerjaan admin yang memakan waktu.', 'Identifikasi satu perbaikan awal untuk diuji, bukan ditetapkan', 'Catatan validasi yang dapat dipakai tim'],
  faq: [
    { question: 'Apakah proposal ini menggantikan Vethub?', answer: 'Tidak. Proposal ini sengaja mencari cara untuk bekerja di sekitar layanan yang sudah ada.' },
    { question: 'Apakah ini sudah menjadi ruang lingkup final?', answer: 'Belum. Ini titik awal berbasis informasi publik dan perlu divalidasi bersama tim SEMA Pet Care.' },
  ],
  ctaTitle: 'Konfirmasi bagian alur yang paling menyita waktu.',
  ctaDescription: 'Cocokkan asumsi publik ini dengan kondisi kerja tim SEMA Pet Care.',
};
