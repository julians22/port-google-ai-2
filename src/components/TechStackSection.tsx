import { ReactNode, useState } from 'react';

type TechCategoryId = 'backend' | 'frontend' | 'infra' | 'integrations';

interface TechItem {
  id: string;
  name: string;
  categoryId: TechCategoryId;
  detail: string;
  floatVariant: 'a' | 'b' | 'c';
  delay: string;
  desktopPos: string;
  icon: ReactNode;
}

interface TechCategorySummary {
  id: TechCategoryId;
  title: string;
  groups: {
    label: string;
    items: string;
  }[];
}

const CATEGORY_TABS: { id: 'all' | TechCategoryId; label: string }[] = [
  { id: 'all', label: 'Semua Stack' },
  { id: 'backend', label: 'Backend & Full-Stack' },
  { id: 'frontend', label: 'Frontend & 3D' },
  { id: 'infra', label: 'Database & Infra' },
  { id: 'integrations', label: 'Integrasi & Analytics' },
];

const TECH_CATEGORY_SUMMARIES: TechCategorySummary[] = [
  {
    id: 'backend',
    title: 'Backend & Full-Stack',
    groups: [
      {
        label: 'Bahasa Pemrograman',
        items: 'PHP (7, 8.2, 8.3, 8.4) · Java (libGDX)',
      },
      {
        label: 'Framework & Admin',
        items: 'Laravel (10 & 11) · Filament (v4 & v5)',
      },
      {
        label: 'Stack & Library',
        items: 'Livewire · Inertia.js',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & Interactive',
    groups: [
      {
        label: 'Framework',
        items: 'Vue.js · Next.js',
      },
      {
        label: 'Styling & Interactivity',
        items: 'Tailwind CSS (v4) · Alpine.js',
      },
      {
        label: '3D & Mapping',
        items: 'Three.js (GLB/Draco) · Leaflet Maps',
      },
    ],
  },
  {
    id: 'infra',
    title: 'Database, DevOps & Cloud',
    groups: [
      {
        label: 'Database',
        items: 'MySQL · MariaDB · SQLite',
      },
      {
        label: 'Server & Container',
        items: 'Ubuntu · Nginx · Docker · Podman',
      },
      {
        label: 'CI/CD, Cloud & Self-Hosted',
        items:
          'GitHub Actions · GitLab CI/CD · Cloudflare (Workers, R2, Image Transformations) · AWS CloudFront · Nextcloud CE',
      },
    ],
  },
  {
    id: 'integrations',
    title: 'Integrasi, Scripting & Analytics',
    groups: [
      {
        label: 'Python, CV & Media',
        items: 'OpenCV · mss · NumPy · FFmpeg (HLS .m3u8) · pngquant',
      },
      {
        label: 'Integrasi Pihak Ketiga',
        items: 'Midtrans · Biteship · Accurate (Akuntansi)',
      },
      {
        label: 'SEO & Tracking',
        items: 'Technical SEO · GSC · GA4 · GTM',
      },
    ],
  },
];

const TECH_ITEMS: TechItem[] = [
  // Top Row (7 icons: left 8%, 22%, 36%, 50%, 64%, 78%, 92%)
  {
    id: 'php',
    name: 'PHP',
    categoryId: 'backend',
    detail: 'PHP 7, 8.2, 8.3 & 8.4 Backend Engine',
    floatVariant: 'a',
    delay: '0s',
    desktopPos: 'top-[12%] left-[8%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="9.75" ry="6.25" stroke="currentColor" strokeWidth="1.65" />
        <path
          d="M5.75 14.25V9.75H7.6C8.45 9.75 9 10.2 9 10.95C9 11.7 8.45 12.15 7.6 12.15H5.75M10.75 9.75V14.25M13.25 9.75V14.25M10.75 12H13.25M15.25 14.25V9.75H17.1C17.95 9.75 18.5 10.2 18.5 10.95C18.5 11.7 17.95 12.15 17.1 12.15H15.25"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'laravel',
    name: 'Laravel',
    categoryId: 'backend',
    detail: 'Laravel 10 & 11 Full-Stack Framework',
    floatVariant: 'b',
    delay: '-1.1s',
    desktopPos: 'top-[10%] left-[22%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M4.25 7.25L8 5L11.75 7.25V13.75L15.75 11.5L19.75 13.75V17.75L12 21.75L4.25 17.75V7.25Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M4.25 7.25L8 9.5L11.75 7.25M8 9.5V16L12 18.25M12 18.25L15.75 16V11.5M15.75 16L19.75 13.75"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'filament',
    name: 'Filament',
    categoryId: 'backend',
    detail: 'Filament v4 & v5 Admin Panel',
    floatVariant: 'c',
    delay: '-2.2s',
    desktopPos: 'top-[12%] left-[36%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.65" />
        <path
          d="M8.5 16.5V8H15.5M8.5 12.25H13.75"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="15.5" cy="15.25" r="1.15" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'livewire-inertia',
    name: 'Livewire & Inertia.js',
    categoryId: 'backend',
    detail: 'Reactive Full-Stack Bridge',
    floatVariant: 'a',
    delay: '-3.1s',
    desktopPos: 'top-[10%] left-[50%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M13.25 3.75L7.5 12.5H12L10.75 20.25L16.5 11.5H12L13.25 3.75Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="5" cy="7.5" r="1.35" stroke="currentColor" strokeWidth="1.45" />
        <circle cx="19" cy="16.5" r="1.35" stroke="currentColor" strokeWidth="1.45" />
      </svg>
    ),
  },
  {
    id: 'vuejs',
    name: 'Vue.js',
    categoryId: 'frontend',
    detail: 'Vue.js Reactive Frontend Framework',
    floatVariant: 'b',
    delay: '-0.7s',
    desktopPos: 'top-[12%] left-[64%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M3.25 5.25L12 19.75L20.75 5.25H17.15L12 13.75L6.85 5.25H3.25Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 5.25L12 11L15.5 5.25"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    categoryId: 'frontend',
    detail: 'Next.js App Router, SSR & SEO',
    floatVariant: 'c',
    delay: '-1.9s',
    desktopPos: 'top-[10%] left-[78%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M8.75 16V8.5L16.75 18.2M15.25 8.5V13.25"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'tailwind-alpine',
    name: 'Tailwind v4 & Alpine.js',
    categoryId: 'frontend',
    detail: 'Modern Styling & Lightweight Interactivity',
    floatVariant: 'a',
    delay: '-4.1s',
    desktopPos: 'top-[13%] left-[92%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M6.75 9.85C7.6 7.45 9.45 6.4 11.75 6.85C13.35 7.15 14.15 8.5 15.45 8.85C16.75 9.2 17.85 8.7 18.75 7.65C17.9 10.05 16.05 11.1 13.75 10.65C12.15 10.35 11.35 9 10.05 8.65C8.75 8.3 7.65 8.8 6.75 9.85Z"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinejoin="round"
        />
        <path
          d="M4.75 15.35C5.6 12.95 7.45 11.9 9.75 12.35C11.35 12.65 12.15 14 13.45 14.35C14.75 14.7 15.85 14.2 16.75 13.15C15.9 15.55 14.05 16.6 11.75 16.15C10.15 15.85 9.35 14.5 8.05 14.15C6.75 13.8 5.65 14.3 4.75 15.35Z"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },

  // Left Flank (3 icons: top 33%, 50%, 67%)
  {
    id: 'java-libgdx',
    name: 'Java & libGDX',
    categoryId: 'backend',
    detail: 'Java Programming & libGDX Game Engine',
    floatVariant: 'b',
    delay: '-2.6s',
    desktopPos: 'top-[33%] left-[8%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M6.25 10.5H15.75V14.25C15.75 16.75 13.65 18.75 11 18.75C8.35 18.75 6.25 16.75 6.25 14.25V10.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M15.75 11.5H17.5C18.45 11.5 19.25 12.25 19.25 13.25C19.25 14.25 18.45 15 17.5 15H15.75M5.5 20.75H16.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M9.25 7.75C9.25 6.25 10.75 6 10.5 4.25M12.75 7.75C12.75 6.25 14.25 6 14 4.25"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'threejs',
    name: 'Three.js',
    categoryId: 'frontend',
    detail: '3D WebGL, GLB & Draco Compression',
    floatVariant: 'c',
    delay: '-1.5s',
    desktopPos: 'top-[50%] left-[8%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M12 3.75L20.25 18.5H3.75L12 3.75Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M7.9 11.15L16.1 11.15L12 18.5L7.9 11.15Z"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <path
          d="M12 3.75V11.15"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    ),
  },
  {
    id: 'leaflet',
    name: 'Leaflet Maps',
    categoryId: 'frontend',
    detail: 'Interactive Geospatial & Directory Mapping',
    floatVariant: 'a',
    delay: '-3.6s',
    desktopPos: 'top-[67%] left-[8%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M3.75 6.75L9 4.5L15 7L20.25 4.75V17.25L15 19.5L9 17L3.75 19.25V6.75Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9 4.5V17M15 7V19.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="2 2"
        />
        <circle cx="12" cy="11" r="1.6" fill="currentColor" />
      </svg>
    ),
  },

  // Right Flank (3 icons: top 33%, 50%, 67%)
  {
    id: 'databases',
    name: 'MySQL · MariaDB · SQLite',
    categoryId: 'infra',
    detail: 'Relational Data Modeling & Query Optimization',
    floatVariant: 'c',
    delay: '-0.9s',
    desktopPos: 'top-[33%] left-[92%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="currentColor" strokeWidth="1.65" />
        <path
          d="M5 6.5V17.5C5 19.15 8.13 20.5 12 20.5C15.87 20.5 19 19.15 19 17.5V6.5"
          stroke="currentColor"
          strokeWidth="1.65"
        />
        <path
          d="M5 12C5 13.65 8.13 15 12 15C15.87 15 19 13.65 19 12"
          stroke="currentColor"
          strokeWidth="1.65"
        />
      </svg>
    ),
  },
  {
    id: 'docker-podman',
    name: 'Docker & Podman',
    categoryId: 'infra',
    detail: 'Containerized Deployment & Daemonless Pods',
    floatVariant: 'a',
    delay: '-2.9s',
    desktopPos: 'top-[50%] left-[92%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M3.25 13.25H17.5C18.8 13.25 19.8 12.6 20.5 11.5C19.6 11.1 18.8 11.2 18.3 11.5C18.1 10.3 17.3 9.4 16.5 9C16 9.8 16 10.9 16.4 11.75H3.25C3.25 16.1 6.3 19 11 19C15.5 19 18.7 16.4 19.7 13.25"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.5 10.75H9V8.5H6.5V10.75ZM9.75 10.75H12.25V8.5H9.75V10.75ZM13 10.75H15.5V8.5H13V10.75ZM9.75 7.75H12.25V5.5H9.75V7.75Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'ubuntu-nginx',
    name: 'Ubuntu & Nginx',
    categoryId: 'infra',
    detail: 'Linux Server Tuning & Reverse Proxy',
    floatVariant: 'b',
    delay: '-4.4s',
    desktopPos: 'top-[67%] left-[92%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M12 3.25L19.5 7.5V16.5L12 20.75L4.5 16.5V7.5L12 3.25Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d="M9.25 15.25V8.75L14.75 15.25V8.75"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },

  // Bottom Row (7 icons: left 8%, 22%, 36%, 50%, 64%, 78%, 92%)
  {
    id: 'cicd',
    name: 'GitHub Actions & GitLab CI/CD',
    categoryId: 'infra',
    detail: 'Automated Asset Builds & Release Pipelines',
    floatVariant: 'b',
    delay: '-1.3s',
    desktopPos: 'top-[87%] left-[8%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <circle cx="7" cy="6.5" r="2.25" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="7" cy="17.5" r="2.25" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M7 8.75V15.25M9.15 7.25C11.5 8 12.75 9.6 14.5 11M9.15 16.75C11.5 16 12.75 14.4 14.5 13"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'cloudflare-aws',
    name: 'Cloudflare & AWS CloudFront',
    categoryId: 'infra',
    detail: 'Workers, R2 Storage, Image Transform & CDN',
    floatVariant: 'c',
    delay: '-3.4s',
    desktopPos: 'top-[89%] left-[22%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M6.75 17.5H17.75C19.65 17.5 21 16.1 21 14.25C21 12.55 19.8 11.2 18.15 11C17.65 7.9 14.95 5.75 11.8 5.75C8.55 5.75 5.9 8.15 5.55 11.3C4 11.75 3 13.1 3 14.7C3 16.35 4.3 17.5 6.75 17.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 10L10.5 13.25H13.5L11.5 16.5"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'nextcloud',
    name: 'Nextcloud CE',
    categoryId: 'infra',
    detail: 'Self-Hosted Storage & Collaboration',
    floatVariant: 'a',
    delay: '-0.4s',
    desktopPos: 'top-[87%] left-[36%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.65" />
        <circle cx="5.75" cy="12" r="2.25" stroke="currentColor" strokeWidth="1.55" />
        <circle cx="18.25" cy="12" r="2.25" stroke="currentColor" strokeWidth="1.55" />
      </svg>
    ),
  },
  {
    id: 'python-cv',
    name: 'Python (OpenCV, mss, NumPy)',
    categoryId: 'integrations',
    detail: 'Computer Vision & Screen Automation Scripting',
    floatVariant: 'b',
    delay: '-2.5s',
    desktopPos: 'top-[89%] left-[50%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M12 3.5C9.5 3.5 8.5 4.7 8.5 6.5V8.5H13.5V9.5H6.5C4.7 9.5 3.5 10.7 3.5 13C3.5 15.3 4.7 16.5 6.5 16.5H8V14.2C8 12.6 9.3 11.5 11 11.5H14.5C15.9 11.5 17 10.4 17 9V6.5C17 4.7 15.6 3.5 12 3.5Z"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinejoin="round"
        />
        <path
          d="M12 20.5C14.5 20.5 15.5 19.3 15.5 17.5V15.5H10.5V14.5H17.5C19.3 14.5 20.5 13.3 20.5 11C20.5 8.7 19.3 7.5 17.5 7.5H16V9.8C16 11.4 14.7 12.5 13 12.5H9.5C8.1 12.5 7 13.6 7 15V17.5C7 19.3 8.4 20.5 12 20.5Z"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinejoin="round"
        />
        <circle cx="10.25" cy="6" r="0.85" fill="currentColor" />
        <circle cx="13.75" cy="18" r="0.85" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'ffmpeg-pngquant',
    name: 'FFmpeg & pngquant',
    categoryId: 'integrations',
    detail: 'HLS (.m3u8) Streaming & Lossy Asset Compression',
    floatVariant: 'c',
    delay: '-1.7s',
    desktopPos: 'top-[87%] left-[64%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <rect x="3.5" y="5" width="17" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M10.25 9.25L15.25 12L10.25 14.75V9.25Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M6.75 5V19M17.25 5V19"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeDasharray="2 2"
        />
      </svg>
    ),
  },
  {
    id: 'third-party-integrations',
    name: 'Midtrans · Biteship · Accurate',
    categoryId: 'integrations',
    detail: 'Payment Gateway, Logistics API & Accounting Sync',
    floatVariant: 'a',
    delay: '-3.9s',
    desktopPos: 'top-[89%] left-[78%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <rect x="3.5" y="4.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.55" />
        <rect x="14" y="4.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.55" />
        <rect x="8.75" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.55" />
        <path
          d="M10 7.75H14M6.75 11V16.75H8.75M17.25 11V16.75H15.25"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'seo-analytics',
    name: 'Technical SEO · GSC · GA4 · GTM',
    categoryId: 'integrations',
    detail: 'Search Indexing, Event Tracking & Tag Management',
    floatVariant: 'b',
    delay: '-4.8s',
    desktopPos: 'top-[86%] left-[92%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M4.5 19.5H19.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M6.5 16.5V12.75M10.75 16.5V10.25M15 16.5V7.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M6.25 10.25L10.5 7.25L14.5 8.5L18.75 4.75M18.75 4.75H15.75M18.75 4.75V7.75"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

function TechNodeButton({
  item,
  isActive,
  isDimmed,
  onSelect,
}: {
  item: TechItem;
  isActive: boolean;
  isDimmed: boolean;
  onSelect: (item: TechItem | null) => void;
}) {
  const floatClass =
    item.floatVariant === 'a'
      ? 'animate-float-a'
      : item.floatVariant === 'b'
        ? 'animate-float-b'
        : 'animate-float-c';

  return (
    <div
      className={`${floatClass} transition-opacity duration-200 ${isDimmed ? 'opacity-25' : 'opacity-100'}`}
      style={{ animationDelay: item.delay }}
    >
      <button
        type="button"
        onClick={() => onSelect(isActive ? null : item)}
        onMouseEnter={() => onSelect(item)}
        onFocus={() => onSelect(item)}
        aria-label={`${item.name} — ${item.detail}`}
        title={item.name}
        className={`group flex flex-col items-center justify-center w-11 h-11 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-md border transition-[transform,color,background-color,border-color,box-shadow] duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
          isActive
            ? 'bg-primary text-on-primary border-primary shadow-sm scale-105'
            : 'bg-surface text-on-surface border-outline hover:border-primary hover:text-primary-text'
        }`}
      >
        {item.icon}
      </button>
    </div>
  );
}

export function TechStackSection() {
  const [activeTech, setActiveTech] = useState<TechItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'all' | TechCategoryId>('all');

  const mobileTopItems = TECH_ITEMS.slice(0, 10);
  const mobileBottomItems = TECH_ITEMS.slice(10);

  const handleSelectCategory = (categoryId: 'all' | TechCategoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId !== 'all' && activeTech && activeTech.categoryId !== categoryId) {
      setActiveTech(null);
    }
  };

  return (
    <section
      id="tech-stack"
      className="scroll-mt-24 max-w-6xl mx-auto px-lg md:px-2xl py-2xl md:py-3xl border-t border-outline-variant"
    >
      <div className="flex flex-col gap-xl">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-sm text-primary-text">
              Ekosistem Teknologi Inti
            </span>
            <p className="font-body text-body-sm text-on-surface-variant">
              Filter kategori atau arahkan kursor ke ikon untuk melihat detail teknologi yang sering digunakan.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori tech stack"
            className="flex flex-wrap items-center gap-xs p-1 rounded-[8px] bg-surface-container border border-outline-variant"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCategory(tab.id)}
                  className={`px-md py-xs rounded-[6px] font-label text-label-sm transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Floating Icon Constellation */}
        <div
          onMouseLeave={() => setActiveTech(null)}
          className="relative overflow-hidden rounded-md bg-surface-container border border-outline min-h-[460px] md:min-h-[520px] flex flex-col items-center justify-center p-lg md:p-2xl gap-lg md:gap-0"
        >
          {/* Mobile floating icons (top cluster) */}
          <div className="md:hidden flex flex-wrap items-center justify-center gap-sm sm:gap-md">
            {mobileTopItems.map((item) => {
              const isDimmed =
                selectedCategory !== 'all' && item.categoryId !== selectedCategory;
              return (
                <TechNodeButton
                  key={item.id}
                  item={item}
                  isActive={activeTech?.id === item.id}
                  isDimmed={isDimmed}
                  onSelect={setActiveTech}
                />
              );
            })}
          </div>

          {/* Desktop floating icons constellation */}
          <div className="hidden md:block absolute inset-0 pointer-events-none">
            {TECH_ITEMS.map((item) => {
              const isDimmed =
                selectedCategory !== 'all' && item.categoryId !== selectedCategory;
              return (
                <div
                  key={item.id}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto ${item.desktopPos}`}
                >
                  <TechNodeButton
                    item={item}
                    isActive={activeTech?.id === item.id}
                    isDimmed={isDimmed}
                    onSelect={setActiveTech}
                  />
                </div>
              );
            })}
          </div>

          {/* Centered Title */}
          <div className="relative z-10 flex flex-col items-center text-center gap-xs px-lg md:px-xl py-md rounded-md bg-surface-container/92 backdrop-blur-[2px] max-w-[340px] md:max-w-[380px] lg:max-w-[440px]">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Tech Stack
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant min-h-[40px] flex items-center justify-center text-pretty">
              {activeTech
                ? `${activeTech.name} · ${activeTech.detail}`
                : 'Backend full-stack, frontend interaktif, infrastruktur container & cloud, hingga integrasi pihak ketiga.'}
            </p>
          </div>

          {/* Mobile floating icons (bottom cluster) */}
          <div className="md:hidden flex flex-wrap items-center justify-center gap-sm sm:gap-md">
            {mobileBottomItems.map((item) => {
              const isDimmed =
                selectedCategory !== 'all' && item.categoryId !== selectedCategory;
              return (
                <TechNodeButton
                  key={item.id}
                  item={item}
                  isActive={activeTech?.id === item.id}
                  isDimmed={isDimmed}
                  onSelect={setActiveTech}
                />
              );
            })}
          </div>
        </div>

        {/* Clean 4-Column Typographic Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-xl pt-sm">
          {TECH_CATEGORY_SUMMARIES.map((category) => {
            const isHighlighted =
              selectedCategory === 'all' || selectedCategory === category.id;
            return (
              <div
                key={category.id}
                className={`flex flex-col gap-md pt-md border-t transition-opacity duration-200 ${
                  isHighlighted
                    ? 'border-primary/60 opacity-100'
                    : 'border-outline-variant opacity-40'
                }`}
              >
                <h3 className="font-title text-body-md font-semibold text-on-surface">
                  {category.title}
                </h3>
                <dl className="flex flex-col gap-sm">
                  {category.groups.map((group) => (
                    <div key={group.label} className="flex flex-col gap-xs">
                      <dt className="font-label text-label-sm text-primary-text">
                        {group.label}
                      </dt>
                      <dd className="font-body text-body-sm text-on-surface-variant text-pretty">
                        {group.items}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
