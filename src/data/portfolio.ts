export interface ExpertiseItem {
  id: string;
  icon: 'architecture' | 'groups' | 'speed';
  title: string;
  description: string;
  focusAreas: string[];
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
  tags: string[];
  period: string;
  organizationScale: string;
  challenge: string;
  approach: string[];
  metrics: CaseStudyMetric[];
  stack: string[];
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

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'core-banking-modernization',
    role: 'Head of Programming & Lead Architect',
    title: 'Modernisasi Platform Core Banking',
    summary:
      'Memimpin migrasi 18 layanan monolitik ke arsitektur event-driven, memangkas latensi transaksi hingga 42% dan menjaga SLA produksi 99,98%.',
    tags: ['Distributed Systems', 'FinTech'],
    period: '2024 — 2025',
    organizationScale: '28 Engineer · 4 Skuad Lintas Fungsi',
    challenge:
      'Arsitektur monolitik warisan mengalami bottleneck saat beban transaksi puncak harian meningkat, menyebabkan antrean sinkronisasi yang panjang dan risiko downtime saat rilis pembaruan fitur regulasi.',
    approach: [
      'Menerapkan pola Strangler Fig untuk memisahkan 18 modul domain kritis secara bertahap tanpa menghentikan operasional produksi.',
      'Membangun tulang punggung event-streaming idempoten dengan dead-letter recovery dan rekonsiliasi ledger otomatis.',
      'Menetapkan kontrak API terstandar serta pengujian chaos terotomasi sebelum pemotongan trafik produksi.',
    ],
    metrics: [
      { label: 'Penurunan Latensi p95', value: '-42%' },
      { label: 'Ketersediaan SLA Produksi', value: '99,98%' },
      { label: 'Layanan Dimigrasi', value: '18 Layanan' },
    ],
    stack: ['Go', 'Kafka', 'PostgreSQL', 'Kubernetes', 'OpenTelemetry'],
  },
  {
    id: 'cicd-devsecops-automation',
    role: 'Engineering Director',
    title: 'Otomatisasi Pipeline CI/CD & DevSecOps',
    summary:
      'Merombak alur pengujian otomatis dan deployment terpadu untuk 12 skuad produk, meningkatkan frekuensi rilis hingga 3,2x per minggu.',
    tags: ['Platform Engineering', 'DevSecOps'],
    period: '2023 — 2024',
    organizationScale: '12 Skuad Produk · 45+ Kontributor Aktif',
    challenge:
      'Proses rilis sebelumnya bergantung pada verifikasi manual lintas tim QA dan operasi, mengakibatkan lead time perubahan mencapai 11 hari dan tingginya tingkat rollback pasca-rilis.',
    approach: [
      'Merancang internal developer platform dengan template pipeline standar, pemindaian SAST/DAST otomatis, dan verifikasi kontrak layanan.',
      'Mengimplementasikan canary deployment progresif yang terhubung langsung dengan metrik kesalahan real-time untuk rollback otomatis.',
      'Menyediakan metrik DORA mingguan di level skuad untuk mengidentifikasi hambatan code review dan stabilitas pengujian.',
    ],
    metrics: [
      { label: 'Peningkatan Frekuensi Rilis', value: '3,2x / mgg' },
      { label: 'Penurunan Change Failure Rate', value: '-61%' },
      { label: 'Skuad Terintegrasi', value: '12 Skuad' },
    ],
    stack: ['GitHub Actions', 'ArgoCD', 'Terraform', 'SonarQube', 'Prometheus'],
  },
  {
    id: 'org-restructuring-scalability',
    role: 'Head of Programming Dept.',
    title: 'Restrukturisasi Organisasi & Skalabilitas Tim',
    summary:
      'Membentuk kerangka jenjang karier teknis dan program onboarding 30 hari bagi 60+ engineer, menurunkan tingkat turnover tahunan sebesar 28%.',
    tags: ['Engineering Leadership', 'Org Design'],
    period: '2022 — 2025',
    organizationScale: '60+ Engineer · Jalur IC & Management',
    challenge:
      'Pertumbuhan tim yang cepat menciptakan ketimpangan ekspektasi kompetensi, kejelasan promosi jalur kontributor individual (Staff/Principal), serta lamanya waktu adaptasi engineer baru.',
    approach: [
      'Menyusun matriks kompetensi dua jalur (Individual Contributor dan Engineering Management) dari tingkat Junior hingga Principal Engineer.',
      'Meluncurkan kurikulum onboarding 30 hari terstruktur dengan buddy system, arsitektur walkthrough, dan target kontribusi produksi minggu pertama.',
      'Membangun forum Architecture Decision Record (ADR) terbuka dan sesi mentoring lintas senioritas setiap dua minggu.',
    ],
    metrics: [
      { label: 'Penurunan Turnover Tahunan', value: '-28%' },
      { label: 'Durasi Onboarding Produktif', value: '30 Hari' },
      { label: 'Cakupan Departemen', value: '60+ Engineer' },
    ],
    stack: ['Team Topologies', 'ADR Governance', 'DORA Framework', '360 Calibration'],
  },
];
