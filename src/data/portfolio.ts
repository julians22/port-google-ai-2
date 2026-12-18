export interface ExpertiseItem {
  id: string;
  icon: 'analytics' | 'terminal' | 'groups';
  title: string;
  description: string;
  focusAreas: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  scope: string;
  summary: string;
  highlights: string[];
  skills?: string;
}

export interface ArchitecturePillar {
  id: string;
  icon: 'terminal' | 'cloud_done';
  title: string;
  description: string;
}

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  role: string;
  title: string;
  summary: string;
  badge: string;
  tags: string[];
  period: string;
  organizationScale: string;
  challenge: string;
  approach: string[];
  metrics: CaseStudyMetric[];
  stack: string[];
}

export interface TechSpecSection {
  title: string;
  description: string;
}

export const PROFILE = {
  initials: 'DA',
  name: 'Dean Abner Julian',
  role: 'Head of Programming & Full-Stack Developer',
  location: 'Jakarta, Indonesia',
  email: 'dabnerjulian@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/deanabner/',
  heroSummary:
    'Head of Programming & Full-Stack Developer dengan fokus pada analisis kebutuhan sistem, pengembangan aplikasi web, dan pengaturan alur kerja tim. Terbiasa menangani proyek dari perancangan teknis hingga deployment yang efisien.',
  ctaLabel: 'Diskusikan Kolaborasi',
};

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'analisa',
    icon: 'analytics',
    title: '1. Analisa',
    description:
      'Membedah kebutuhan bisnis, alur data, dan skema sistem sebelum menulis kode—termasuk pemetaan integrasi, technical spec, dan estimasi man-hours yang realistis.',
    focusAreas: [
      'Pemetaan alur proses bisnis dan kebutuhan fitur sebelum masuk ke tahap coding',
      'Perancangan skema data dan alur integrasi antar-sistem atau aplikasi pihak ketiga',
      'Penyusunan technical specification dan estimasi man-hours yang terukur',
    ],
  },
  {
    id: 'implementasi',
    icon: 'terminal',
    title: '2. Implementasi',
    description:
      'Membangun aplikasi end-to-end serta infrastruktur yang efisien dan ringan—mulai dari fitur bisnis, integrasi sistem, hingga deployment dan otomasi build.',
    focusAreas: [
      'Pengembangan fitur aplikasi web dan alur transaksi end-to-end',
      'Integrasi sistem eksternal, pelaporan, dan fitur operasional pendukung',
      'Penyiapan deployment, CI/CD, dan optimasi aset agar server tetap ringan',
    ],
  },
  {
    id: 'management',
    icon: 'groups',
    title: '3. Management',
    description:
      'Mengawal alur kerja tim engineering, pembagian tugas, dan timeline rilis agar proyek tetap terarah tanpa bottleneck maupun pemborosan waktu.',
    focusAreas: [
      'Penyusunan timeline pengerjaan dan pembagian tugas tim engineering',
      'Pemantauan progres, bottleneck, dan kesiapan rilis proyek',
      'Penyelarasan alur kerja teknis dengan kebutuhan tim dan target waktu',
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'head-of-web-programming-designcub3',
    period: 'Sep 2022 — Saat ini · 4 thn 4 bln',
    role: 'Head of Web Programming / Full-Stack Developer',
    scope: 'designcub3',
    summary:
      'Memimpin departemen Web Development di designcub3 dengan fokus pada perancangan arsitektur sistem, pengembangan full-stack, infrastruktur DevOps, serta manajemen alur kerja tim untuk berbagai proyek klien agensi.',
    highlights: [
      'Kepemimpinan Departemen & SOP: Memimpin, membimbing, dan mengelola tim programming—mulai dari penyusunan spesifikasi teknis, estimasi timeline proyek, code review, hingga otomatisasi SOP internal. Mengadakan workshop internal untuk mempercepat alur kerja pembuatan website menggunakan teknologi AI modern.',
      'Arsitektur & Pengembangan Full-Stack: Merancang dan membangun aplikasi web yang scalable, website perusahaan, dan platform e-commerce menggunakan PHP (7.4–8.4), Laravel (10 & 11), Filament (v4/v5), Livewire, Inertia.js, Vue.js, Next.js, Tailwind CSS v4, dan Alpine.js.',
      'Integrasi Pihak Ketiga & ERP: Mengembangkan ekosistem bisnis kustom dengan mengintegrasikan payment gateway (Midtrans), API logistik/pengiriman (Biteship), serta sinkronisasi akuntansi/ERP (Accurate).',
      'DevOps, Cloud & Infrastruktur Edge: Mengelola server Linux/Ubuntu, reverse proxy Nginx, kontainerisasi Docker/Podman, serta pipeline CI/CD otomatis (GitHub Actions / GitLab CI/CD). Mengoptimalkan performa dan penyimpanan menggunakan Cloudflare Workers, R2 Object Storage, Image Transformations, dan AWS CloudFront.',
      'Technical SEO & Analytics: Melakukan audit technical SEO serta mengimplementasikan Google Search Console (GSC), Google Analytics 4 (GA4), dan Google Tag Manager (GTM) untuk memastikan performa dan standar konversi website klien.',
    ],
    skills:
      'Laravel · Full-Stack Development · System Architecture · Docker · Cloudflare Workers · CI/CD · Nginx · Technical Leadership · API Integration · Tailwind CSS',
  },
  {
    id: 'junior-web-developer-designcub3',
    period: 'Mar 2020 — Agt 2022 · 2 thn 6 bln',
    role: 'Junior Web Developer',
    scope: 'designcub3',
    summary:
      'Membangun website klien responsif dari desain UI/UX hingga deployment produksi dengan ekosistem PHP/Laravel dan frontend modern.',
    highlights: [
      'Menerjemahkan desain UI/UX menjadi website yang responsif dan siap produksi menggunakan framework frontend modern (termasuk Vue.js) serta ekosistem PHP/Laravel.',
      'Menangani perancangan serta pengelolaan database (MySQL/MariaDB) dan integrasi API pihak ketiga.',
      'Mengelola deployment website, lingkungan staging, dan pemeliharaan rutin pada VPS serta penyedia hosting WHM/cPanel.',
      'Berkolaborasi erat dengan tim desainer dan project manager untuk memastikan ketepatan waktu rilis dan kompatibilitas lintas browser.',
    ],
  },
  {
    id: 'freelance-web-developer',
    period: 'Jan 2018 — Des 2021 · 4 thn',
    role: 'Freelance Web Developer',
    scope: 'Independen',
    summary:
      'Merancang, mengembangkan, dan melakukan deployment website serta aplikasi web kustom untuk berbagai klien secara end-to-end—mulai dari pengumpulan kebutuhan, pengembangan frontend/backend, pengaturan database, hingga deployment ke hosting.',
    highlights: [],
  },
  {
    id: 'programmer-internship-centratama',
    period: 'Des 2019 — Feb 2020 · 3 bln',
    role: 'Programmer Internship',
    scope: 'Centratama Group',
    summary:
      'Membantu tim engineering dalam mengembangkan, menguji, dan melakukan debugging aplikasi berbasis web internal sambil mempelajari alur kerja pengembangan perangkat lunak tingkat perusahaan dan praktik terbaik version control.',
    highlights: [],
  },
];

export const ARCHITECTURE_PILLARS: ArchitecturePillar[] = [
  {
    id: 'technical-leadership-automation',
    icon: 'terminal',
    title: 'Technical Leadership & Workflow Automation',
    description:
      'Memimpin tim engineering dalam penyusunan technical specification, estimasi man-hours, dan timeline proyek, sekaligus mengotomatiskan fase perencanaan serta dokumen teknis dengan custom AI skills.',
  },
  {
    id: 'lean-cloud-cicd',
    icon: 'cloud_done',
    title: 'Lean Cloud & CI/CD Architecture',
    description:
      'Menekan biaya egress dan beban server VPS melalui penyimpanan media Cloudflare R2 (Image Transformations), memindahkan build asset ke runner GitHub Actions, serta mengelola deployment kontainer (Podman/Docker) dan POC penyimpanan on-premise.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'custom-shirt-erp-ecommerce',
    role: 'Tech Lead & Systems Architect',
    title: 'Custom Shirt Order & Integrated E-Commerce',
    summary:
      'Sistem pemesanan baju custom dengan print form dan reporting yang terhubung ke E-Commerce untuk menyatukan data pelanggan serta sinkronisasi transaksi ke Accurate.',
    badge: 'ERP Sync · E-Commerce',
    tags: ['ERP Sync', 'E-Commerce'],
    period: '2024 — 2025',
    organizationScale: 'Tim Full-Stack & Integrasi ERP',
    challenge:
      'Alur pemesanan baju custom sebelumnya berjalan terpisah dari kanal e-commerce dan pencatatan akuntansi Accurate, menyebabkan duplikasi input data pelanggan, selisih stok varian, dan lambatnya rekap laporan produksi.',
    approach: [
      'Merancang modul custom order terpusat dengan print form produksi otomatis dan generator laporan operasional harian.',
      'Menghubungkan data pelanggan dan riwayat pesanan antara platform e-commerce dan sistem order internal secara real-time.',
      'Membangun pipeline sinkronisasi transaksi idempoten menuju Accurate ERP lengkap dengan log rekonsiliasi dan retry otomatis.',
    ],
    metrics: [
      { label: 'Sinkronisasi Data Pelanggan', value: 'Terpadu' },
      { label: 'Integrasi Pembukuan', value: 'Accurate ERP' },
      { label: 'Otomatisasi Print & Report', value: '100%' },
    ],
    stack: ['PHP 8.3', 'Laravel', 'REST API', 'Accurate Integration', 'MySQL', 'Reporting Engine'],
  },
  {
    id: 'omnichannel-checkout-logistics',
    role: 'Head of Programming & Full-Stack Architect',
    title: 'Omnichannel Checkout & Logistics Automation',
    summary:
      'Arsitektur transaksi end-to-end yang menghubungkan pembayaran Midtrans, kalkulasi ongkir dan pelacakan Biteship, serta rekonsiliasi invoice otomatis.',
    badge: 'Midtrans · Biteship · Laravel',
    tags: ['Midtrans', 'Biteship', 'Laravel'],
    period: '2024 — 2025',
    organizationScale: 'Platform Transaksi & Operasional Gudang',
    challenge:
      'Tim operasional kesulitan mencocokkan status pembayaran, nomor resi pengiriman multi-kurir, dan pencatatan piutang karena proses verifikasi masih melibatkan input manual lintas dashboard.',
    approach: [
      'Mengimplementasikan webhook listener idempoten untuk Midtrans guna memperbarui status order secara instan tanpa double-posting.',
      'Mengintegrasikan API Biteship untuk perbandingan tarif otomatis, pemesanan kurir pickup, dan pelacakan resi langsung di admin Filament.',
      'Menyiapkan audit log transaksi serta pemantauan konversi checkout melalui Google Analytics 4 dan Google Tag Manager.',
    ],
    metrics: [
      { label: 'Payment Gateway', value: 'Midtrans' },
      { label: 'Otomasi Kurir & Resi', value: 'Biteship API' },
      { label: 'Tracking Konversi', value: 'GA4 + GTM' },
    ],
    stack: ['PHP 8.4', 'Laravel 11', 'Filament v5', 'Midtrans', 'Biteship', 'MariaDB'],
  },
  {
    id: 'temanpiaraan',
    role: 'Lead Architect & Full-Stack Lead',
    title: 'TemanPiaraan',
    summary:
      'Direktori dan aplikasi web berbasis Laravel 11, Filament v4, SQLite, Next.js, dan Leaflet yang dilengkapi Google OAuth/One Tap serta optimasi SEO.',
    badge: 'Laravel · Next.js · R2',
    tags: ['Laravel', 'Next.js', 'R2'],
    period: '2024 — 2025',
    organizationScale: 'Arsitektur Ringan & Multi-Surface',
    challenge:
      'Kebutuhan membangun platform direktori layanan hewan peliharaan yang cepat diindeks mesin pencari, ringan biaya operasional server, dan mudah dikelola oleh tim konten maupun mitra direktori.',
    approach: [
      'Membangun backend API dan panel admin operasional menggunakan Laravel 11, Filament v4, serta database SQLite yang efisien.',
      'Mengimplementasikan frontend Next.js dengan peta interaktif Leaflet, autentikasi instan Google OAuth/One Tap, serta metadata SEO terstruktur.',
      'Mengalihkan penyimpanan aset gambar ke Cloudflare R2 dengan transformasi gambar di edge untuk menekan egress dan beban VPS.',
    ],
    metrics: [
      { label: 'Autentikasi Pengguna', value: 'Google One Tap' },
      { label: 'Penyimpanan Media', value: 'Cloudflare R2' },
      { label: 'Peta & Direktori', value: 'Leaflet + SSR' },
    ],
    stack: ['Laravel 11', 'Filament v4', 'SQLite', 'Next.js', 'Leaflet', 'Cloudflare R2'],
  },
  {
    id: 'interactive-3d-hls-pipeline',
    role: 'Systems Architect & Full-Stack Developer',
    title: 'Interactive 3D Showcase & HLS Media Pipeline',
    summary:
      'Aplikasi showcase produk berbasis Three.js (GLB/Draco) yang didukung pipeline kompresi gambar pngquant, streaming video HLS (.m3u8) FFmpeg, dan CDN edge.',
    badge: 'Three.js · FFmpeg · CloudFront',
    tags: ['Three.js', 'FFmpeg', 'CloudFront'],
    period: '2024',
    organizationScale: 'Web Interaktif & Distribusi Media',
    challenge:
      'Aset visual resolusi tinggi, model 3D, dan video demo produk berukuran besar sering memperlambat loading halaman pada koneksi mobile dan membebani bandwidth VPS.',
    approach: [
      'Mengoptimalkan model 3D Three.js menggunakan kompresi GLB/Draco dan lazy asset loading pada frontend Vue.js / Next.js.',
      'Membangun pipeline otomasi media dengan FFmpeg untuk segmentasi video HLS (.m3u8) serta pngquant untuk kompresi gambar ringan.',
      'Mendistribusikan seluruh media melalui Cloudflare R2 Workers dan AWS CloudFront agar server aplikasi tetap ringan.',
    ],
    metrics: [
      { label: 'Format Aset 3D', value: 'GLB + Draco' },
      { label: 'Video Streaming', value: 'FFmpeg HLS' },
      { label: 'Pengiriman Edge', value: 'R2 & CloudFront' },
    ],
    stack: ['Three.js', 'Vue.js', 'FFmpeg', 'pngquant', 'Cloudflare Workers', 'AWS CloudFront'],
  },
  {
    id: 'caffino-wink-indonesia',
    role: 'Tech Lead & Release Manager',
    title: 'Caffino Capsule & Wink Indonesia',
    summary:
      'Pengembangan landing page kampanye responsif dan CMS kustom berbasis Laravel 11 dengan alur staging hingga production yang terstruktur.',
    badge: 'Laravel CMS · CI/CD',
    tags: ['Laravel CMS', 'CI/CD'],
    period: '2024',
    organizationScale: 'Tim Web Engineering & Campaign Delivery',
    challenge:
      'Tim kampanye pemasaran membutuhkan peluncuran landing page responsif dengan pembaruan konten dinamis yang cepat tanpa risiko regresi saat rilis ke server produksi.',
    approach: [
      'Mengembangkan landing page kampanye berperforma tinggi yang responsif di perangkat mobile maupun desktop.',
      'Menyusun CMS kustom berbasis Laravel 11 agar tim non-teknis dapat memperbarui aset dan materi kampanye secara mandiri.',
      'Menerapkan pipeline build asset di GitHub Actions dan alur deployment terstruktur dari staging hingga production menggunakan kontainer.',
    ],
    metrics: [
      { label: 'Pipeline Build & Deploy', value: 'GitHub Actions' },
      { label: 'Alur Rilis Lingkungan', value: 'Staging -> Prod' },
      { label: 'Fondasi CMS', value: 'Laravel 11' },
    ],
    stack: ['Laravel 11', 'Custom CMS', 'GitHub Actions', 'Podman / Docker', 'Tailwind CSS'],
  },
];

export const TECH_SPEC_SECTIONS: TechSpecSection[] = [
  {
    title: '1. Konteks & Ruang Lingkup',
    description:
      'Pemetaan alur bisnis, integrasi ERP/API, serta batasan non-fungsional (SLA & keamanan).',
  },
  {
    title: '2. Arsitektur & Skema Data',
    description:
      'Diagram alur data, kontrak endpoint, strategi caching, dan penyimpanan media R2.',
  },
  {
    title: '3. Breakdown Man-Hours',
    description:
      'Rincian tugas per modul (BE/FE/QA), estimasi jam kerja, buffer risiko 15%, dan milestone rilis.',
  },
];
