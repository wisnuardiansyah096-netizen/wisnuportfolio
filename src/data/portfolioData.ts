export type ViewId = 'home' | 'portfolio' | 'about' | 'contact';

export interface ProjectItem {
  id: 'bpr' | 'urban' | 'dqlab';
  category: 'PWA' | 'E-Commerce' | 'Data Analysis';
  categoryLabel: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  techStack: string[];
  year: string;
  role: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface ExperienceItem {
  company: string;
  aboutCompany?: string;
  role: string;
  period: string;
  description: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  copyable?: boolean;
  external?: boolean;
}

export const PROFILE = {
  greeting: 'Hi, saya',
  fullName: 'Wisnu Ardiansyah',
  brandWordmark: 'WISNU ARDIANSYAH',
  roleKicker: 'Front-End & IT',
  roleTitle: 'Front-End Web Developer',
  location: 'Ngawi, Jawa Timur, Indonesia',
  email: 'wisnuardiansyah096@gmail.com',
  whatsappNumber: '081254473841',
  whatsappHref: 'https://wa.me/6281254473841',
  linkedinDisplay: 'linkedin.com/in/wisnu-ardiansyah-5bb591405',
  linkedinHref: 'https://www.linkedin.com/in/wisnu-ardiansyah-5bb591405',
  githubDisplay: 'github.com/wisnuardiansyah096-netizen',
  githubHref: 'https://github.com/wisnuardiansyah096-netizen',
  instagramHref: 'https://instagram.com',
  portraitSrc: '/assets/aistudio/screen_358b4e59.png',
  portraitAlt: 'Ilustrasi potret line-art Wisnu Ardiansyah dengan aksen rambut Muted Olive',
  aboutHeadline:
    'Ngebangun web sejak 2020 — paham front-end modern sekaligus terbiasa troubleshooting IT.',
  aboutBio:
    'Mulai ngulik HTML, CSS, dan JavaScript sejak 2020, lalu berkembang ke React.js, Next.js, Tailwind CSS, hingga Progressive Web App. Di sisi lain, pengalaman langsung sebagai Computer Operator dan IT Support bikin saya terbiasa mikir praktis: antarmuka harus clean, performanya enteng, dan sistem di belakangnya tahan banting.',
  achievement: {
    label: 'Pencapaian',
    title: 'Top 3 Nominee for Best Computer Operator in Kabupaten Ngawi (2023)',
    description:
      'Diakui atas akurasi pengelolaan data, kecepatan kerja, dan keandalan operasional sistem instansi.',
  },
};

export const FULL_TECH_STACK: string[] = [
  'React.js',
  'Next.js',
  'Tailwind CSS',
  'Bootstrap',
  'JavaScript',
  'MySQL',
  'JSON',
  'REST API',
  'Git',
  'PWA',
  'AI-Assisted Web Development',
  'IT Support & Troubleshooting',
];

export const COMPACT_TECH_STACK: string[] = [
  'React.js',
  'Next.js',
  'Tailwind CSS',
  'JavaScript',
  'PWA',
  'IT Support & Troubleshooting',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bpr',
    category: 'PWA',
    categoryLabel: 'PWA · Fintech',
    title: 'BPR Sumber Uang Web Application (PWA)',
    shortDescription:
      'Progressive Web App untuk cek produk perbankan dan ajukan pinjaman online secara praktis.',
    detailedDescription:
      'Progressive Web App yang dirancang agar nasabah bisa cek produk tabungan, deposito, dan ajukan pinjaman online dengan cepat langsung dari browser maupun di-install ke home screen perangkat mobile.',
    techStack: ['React', 'PWA', 'API'],
    year: '2025',
    role: 'Front-End Developer',
    highlights: [
      'Arsitektur PWA installable dengan loading ringan di perangkat mobile.',
      'Alur eksplorasi produk tabungan, deposito, dan kredit yang ringkas.',
      'Formulir pengajuan pinjaman online responsif dan mudah dipahami.',
    ],
    image: '/src/assets/images/project_bpr_pwa_1797924500934.jpg',
    imageAlt: 'Preview antarmuka Progressive Web App BPR Sumber Uang pada smartphone dan laptop',
  },
  {
    id: 'urban',
    category: 'E-Commerce',
    categoryLabel: 'E-Commerce',
    title: 'Urban Store E-Commerce Web Platform',
    shortDescription:
      'Toko fashion bernuansa Gen Z dengan alur browsing dan belanja yang smooth.',
    detailedDescription:
      'Platform belanja fashion bernuansa Gen Z dengan navigasi katalog yang responsif, filter produk cepat, tampilan kartu produk minimalis, dan alur checkout yang ringkas untuk pengalaman belanja nyaman.',
    techStack: ['Next.js', 'Tailwind'],
    year: '2024',
    role: 'Front-End Developer',
    highlights: [
      'Katalog produk responsif dengan sistem filter dan pengurutan cepat.',
      'Desain editorial minimalis sesuai karakter audiens Gen Z.',
      'Alur keranjang belanja dan checkout sederhana tanpa langkah berlebih.',
    ],
    image: '/src/assets/images/project_urban_store_1797924500169.jpg',
    imageAlt: 'Preview platform e-commerce fashion Urban Store pada layar laptop',
  },
  {
    id: 'dqlab',
    category: 'Data Analysis',
    categoryLabel: 'Data Analysis',
    title: 'DQLab Fashion Sales Data Analysis',
    shortDescription:
      'Analisis data penjualan ritel fashion untuk menemukan tren dan insight bisnis yang actionable.',
    detailedDescription:
      'Eksplorasi dan analisis data penjualan ritel fashion untuk memetakan produk terlaris, pola musiman, kontribusi kategori, dan menyusun rekomendasi bisnis yang terukur berdasarkan data historis.',
    techStack: ['MySQL', 'JSON'],
    year: '2023',
    role: 'Data Analyst & Builder',
    highlights: [
      'Pembersihan dan agregasi dataset transaksi penjualan ritel fashion menggunakan SQL.',
      'Identifikasi kategori produk unggulan serta tren musiman lintas periode.',
      'Ringkasan visual metrik penjualan terstruktur dalam format JSON.',
    ],
    image: '/src/assets/images/project_dqlab_analytics_1797924499776.jpg',
    imageAlt: 'Preview dashboard analisis penjualan ritel fashion DQLab pada laptop',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'PT BPR Pundhi Arta Indonesia',
    role: 'IT Support',
    period: 'Jul – Nov 2026',
    description:
      'Menjaga stabilitas operasional IT perbankan, jaringan, serta troubleshooting hardware dan software harian.',
  },
  {
    company: 'Freelance Front-End Web Developer',
    aboutCompany: 'Freelance Web Developer',
    role: 'Front-End Web Developer',
    period: 'Jan 2020 – Sekarang',
    description:
      'Merancang dan membangun web modern, e-commerce, dan Progressive Web App (PWA) yang responsif dan siap pakai.',
  },
  {
    company: 'Dinas Ketahanan Pangan & Pertanian Ngawi',
    aboutCompany: 'Dinas Ketahanan Pangan & Pertanian Kab. Ngawi',
    role: 'Computer Operator',
    period: 'Jan 2022 – Des 2025',
    description:
      'Mengelola sistem data operasional, pelaporan digital, dan dukungan teknis perangkat kerja instansi.',
  },
  {
    company: 'UD Hajar Firdhous',
    role: 'IT Support',
    period: 'Jan 2020 – Des 2021',
    description:
      'Maintenance perangkat komputer, jaringan toko, serta penanganan kendala teknis operasional harian.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Universitas Terbuka',
    degree: 'S1 Sistem Informasi (Bachelor of Information Systems)',
    period: '2026 – Sekarang',
  },
  {
    institution: 'Politeknik Negeri Samarinda',
    degree: 'D-III Teknik Informatika (Associate Degree in Informatics Engineering)',
    period: '2017 – 2020',
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    copyable: true,
    external: false,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: PROFILE.whatsappNumber,
    href: PROFILE.whatsappHref,
    copyable: true,
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: PROFILE.linkedinDisplay,
    href: PROFILE.linkedinHref,
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: PROFILE.githubDisplay,
    href: PROFILE.githubHref,
    external: true,
  },
];

export function generatePlainTextCv(): string {
  const expText = EXPERIENCES.map(
    (e) => `- ${e.role} | ${e.company} (${e.period})\n  ${e.description}`
  ).join('\n');
  const eduText = EDUCATION.map((e) => `- ${e.institution} (${e.period})\n  ${e.degree}`).join('\n');
  const projText = PROJECTS.map(
    (p) => `- ${p.title} (${p.year}) [${p.techStack.join(', ')}]\n  ${p.shortDescription}`
  ).join('\n');

  return [
    'WISNU ARDIANSYAH',
    'Front-End Web Developer & IT Support',
    `Email: ${PROFILE.email}`,
    `WhatsApp: ${PROFILE.whatsappNumber}`,
    `LinkedIn: ${PROFILE.linkedinHref}`,
    `GitHub: ${PROFILE.githubHref}`,
    '',
    'RINGKASAN PROFIL',
    PROFILE.aboutBio,
    '',
    'PENCAPAIAN',
    `- ${PROFILE.achievement.title}`,
    `  ${PROFILE.achievement.description}`,
    '',
    'PENGALAMAN KERJA',
    expText,
    '',
    'PENDIDIKAN',
    eduText,
    '',
    'PROJECT PILIHAN',
    projText,
    '',
    'KEAHLIAN TEKNIS',
    FULL_TECH_STACK.join(', '),
  ].join('\n');
}
