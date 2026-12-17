export interface ExpertiseItem {
  id: string;
  icon: 'architecture' | 'groups' | 'speed';
  title: string;
  description: string;
  focusAreas: string[];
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
  role: 'Head of Programming Dept.',
  location: 'Jakarta, Indonesia',
  email: 'dabnerjulian@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/deanabner/',
  heroSummary:
    'Memimpin departemen pemrograman beranggotakan 60+ engineer dalam merancang dan mengoperasikan sistem perangkat lunak berskala enterprise. Berfokus pada arsitektur terdistribusi yang andal, efisiensi siklus pengiriman produk, serta pengembangan kultur rekayasa yang disiplin dan kolaboratif.',
  ctaLabel: 'Diskusikan Kolaborasi',
};

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'architecture',
    icon: 'architecture',
    title: 'Arsitektur Sistem & Skalabilitas',
    description:
      'Merancang sistem terdistribusi dan infrastruktur cloud-native yang tangguh untuk menangani jutaan transaksi harian dengan latensi rendah.',
    focusAreas: [
      'Event-Driven & Domain-Driven Design',
      'High-Availability & Multi-Region Resilience',
      'Observability & Distributed Tracing',
    ],
  },
  {
    id: 'leadership',
    icon: 'groups',
    title: 'Kepemimpinan & Kultur Engineering',
    description:
      'Membangun tim lintas fungsi dengan standar code review yang ketat, jalur karier teknis yang jelas, serta program mentoring berkelanjutan.',
    focusAreas: [
      'Engineering Career Ladder & Calibration',
      'Structured Architecture Review Board (ARB)',
      'Cross-Squad Autonomy & Psychological Safety',
    ],
  },
  {
    id: 'strategy',
    icon: 'speed',
    title: 'Strategi Teknis & Pengiriman',
    description:
      'Menyelaraskan peta jalan teknologi dengan target bisnis, mengotomatiskan alur CI/CD, dan menekan utang teknis secara terukur.',
    focusAreas: [
      'DORA Metrics & Delivery Predictability',
      'Automated Quality Gates & DevSecOps',
      'Technical Debt Budgeting & Modernization',
    ],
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
    badge: 'ERP Sync • E-Commerce',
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
    stack: ['Laravel', 'REST API', 'Accurate Integration', 'PostgreSQL', 'Reporting Engine'],
  },
  {
    id: 'temanpiaraan',
    role: 'Lead Architect & Full-Stack Lead',
    title: 'TemanPiaraan',
    summary:
      'Direktori dan aplikasi web berbasis Laravel 11, Filament v4, SQLite, Next.js, dan Leaflet yang dilengkapi Google OAuth/One Tap serta optimasi SEO.',
    badge: 'Laravel • Next.js • R2',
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
    id: 'caffino-wink-indonesia',
    role: 'Tech Lead & Release Manager',
    title: 'Caffino Capsule & Wink Indonesia',
    summary:
      'Pengembangan landing page kampanye responsif dan CMS kustom berbasis Laravel 11 dengan alur staging hingga production yang terstruktur.',
    badge: 'Laravel CMS • CI/CD',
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
