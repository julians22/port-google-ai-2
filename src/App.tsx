import { useEffect, useState } from 'react';
import { AnimatedSuperhero } from './components/AnimatedSuperhero';
import { ArchitectureCubeStage } from './components/ArchitectureCubeStage';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactModal } from './components/ContactModal';
import { CrystalCube3D } from './components/CrystalCube3D';
import { HangingLampSwitch } from './components/HangingLampSwitch';
import { Header } from './components/Header';
import { TechStackSection } from './components/TechStackSection';
import {
  ARCHITECTURE_PILLARS,
  CASE_STUDIES,
  EXPERIENCE_ITEMS,
  EXPERTISE_ITEMS,
  PROFILE,
  TECH_SPEC_SECTIONS,
} from './data/portfolio';

const SECTION_IDS = [
  'tentang',
  'tech-stack',
  'keahlian',
  'pengalaman',
  'arsitektur',
  'kontak',
] as const;

export default function App() {
  const [selectedCaseStudyId, setSelectedCaseStudyId] = useState<string | null>(null);
  const [expandedExpertiseId, setExpandedExpertiseId] = useState<string | null>(null);
  const [techSpecOpen, setTechSpecOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('tentang');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom <= 48) {
        setActiveSection('kontak');
        return;
      }

      const anchorY = window.innerHeight * 0.32;
      let current: string = SECTION_IDS[0];

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleExpertise = (id: string) => {
    setExpandedExpertiseId((prev) => (prev === id ? null : id));
  };

  const selectedCaseStudy =
    CASE_STUDIES.find((item) => item.id === selectedCaseStudyId) ?? null;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body transition-colors duration-300 ease-out">
      <Header theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="tentang"
          className="scroll-mt-24 relative max-w-6xl mx-auto px-lg md:px-2xl pt-3xl pb-2xl md:py-3xl"
        >
          {/* Hanging Lamp Switch anchored from top edge of Hero */}
          <div className="absolute top-0 right-4 sm:right-8 lg:right-6 z-20">
            <HangingLampSwitch theme={theme} onToggle={toggleTheme} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-xl lg:gap-2xl">
            <div className="lg:col-span-7 flex flex-col items-start gap-lg">
              <p className="font-label text-label-sm text-primary-text">
                {PROFILE.role} · {PROFILE.location}
              </p>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {PROFILE.name}
              </h1>

              <p className="font-body text-body-lg text-on-surface-variant text-pretty w-full">
                {PROFILE.heroSummary}
              </p>

              <div className="pt-sm flex flex-wrap items-center gap-lg w-full">
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-[8px] bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
                >
                  {PROFILE.ctaLabel}
                </button>

                <a
                  href="#arsitektur"
                  className="group inline-flex items-center gap-md px-md py-sm rounded-[8px] bg-surface-container border border-outline text-on-surface transition-[transform,border-color,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-surface hover:border-primary hover:shadow-[0_10px_24px_-10px_rgba(30,36,32,0.14)] dark:hover:shadow-[0_10px_24px_-10px_rgba(0,0,0,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="shrink-0 -my-2 -ml-1">
                    <CrystalCube3D explodeProgress={0} size={56} />
                  </div>
                  <div className="flex flex-col gap-xs pr-xs">
                    <span className="font-label text-label-sm text-primary-text">
                      Sistem Arsitektur 4-Lapisan
                    </span>
                    <span className="inline-flex items-center gap-xs font-body text-body-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                      <span>Scroll untuk bedah arsitektur</span>
                      <span
                        className="material-symbols-outlined text-body-md transition-transform duration-200 group-hover:translate-y-0.5"
                        aria-hidden="true"
                      >
                        arrow_downward
                      </span>
                    </span>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 order-first lg:order-last flex items-center justify-center">
              <AnimatedSuperhero />
            </div>
          </div>
        </section>

        {/* Bagian Tech Stack */}
        <TechStackSection />

        {/* Bagian Keahlian Utama */}
        <section
          id="keahlian"
          className="scroll-mt-24 max-w-6xl mx-auto px-lg md:px-2xl py-2xl md:py-3xl border-t border-outline-variant"
        >
          <div className="flex flex-col gap-2xl">
            <div className="flex flex-col gap-sm max-w-5xl">
              <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                Keahlian Utama
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Tiga pilar kompetensi yang menopang keandalan sistem teknis dan pertumbuhan organisasi engineering.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 items-stretch gap-lg">
              {EXPERTISE_ITEMS.map((item) => {
                const isExpanded = expandedExpertiseId === item.id;
                return (
                  <article
                    key={item.id}
                    onClick={() => toggleExpertise(item.id)}
                    className={`group cursor-pointer h-full flex flex-col justify-between gap-lg p-xl rounded-md border transition-[transform,box-shadow,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 active:translate-y-0 hover:border-primary hover:bg-surface hover:shadow-[0_12px_28px_-10px_rgba(30,36,32,0.14)] dark:hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] active:shadow-sm ${
                      isExpanded
                        ? 'bg-surface border-primary shadow-[0_10px_24px_-10px_rgba(30,36,32,0.12)] dark:shadow-[0_10px_24px_-10px_rgba(0,0,0,0.4)]'
                        : 'bg-surface-container border-outline'
                    }`}
                  >
                    <div className="flex flex-col gap-lg">
                      <header className="flex flex-col gap-md">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-surface border border-outline text-primary-text transition-[transform,background-color,color,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:bg-primary group-hover:text-on-primary group-hover:border-primary">
                          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                            {item.icon}
                          </span>
                        </div>
                        <h3 className="font-title text-title-lg text-on-surface text-balance transition-colors duration-200 group-hover:text-primary-text">
                          {item.title}
                        </h3>
                      </header>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {item.description}
                      </p>

                      {isExpanded && (
                        <ul className="flex flex-col gap-xs pt-md border-t border-outline-variant font-body text-body-sm text-on-surface">
                          {item.focusAreas.map((area) => (
                            <li key={area} className="flex items-start gap-sm">
                              <span className="text-primary-text font-semibold" aria-hidden="true">
                                ·
                              </span>
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={(event) => {
                        event.stopPropagation();
                        toggleExpertise(item.id);
                      }}
                      className="inline-flex items-center gap-xs font-label text-label-sm text-primary-text hover:opacity-80 transition-opacity duration-200 self-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                    >
                      <span>{isExpanded ? 'Tutup Fokus Kompetensi' : 'Lihat Fokus Kompetensi'}</span>
                      <span
                        className={`material-symbols-outlined text-body-md transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isExpanded ? 'rotate-180' : 'group-hover:translate-y-0.5'
                        }`}
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bagian Ringkasan Pengalaman Kerja */}
        <section
          id="pengalaman"
          className="scroll-mt-24 max-w-6xl mx-auto px-lg md:px-2xl py-2xl md:py-3xl border-t border-outline-variant"
        >
          <div className="flex flex-col gap-2xl">
            <div className="flex flex-col gap-sm max-w-5xl">
              <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                Ringkasan Pengalaman Kerja
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Rekam jejak kepemimpinan departemen pemrograman dan eksekusi proyek Full-Stack dari fase analisis kebutuhan hingga rilis produksi.
              </p>
            </div>

            <div className="flex flex-col border-t border-outline-variant">
              {EXPERIENCE_ITEMS.map((exp) => (
                <article
                  key={exp.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl py-xl border-b border-outline-variant items-start"
                >
                  <div className="lg:col-span-4 flex flex-col gap-xs">
                    <span className="font-mono text-label-sm text-primary-text tabular-nums">
                      {exp.period}
                    </span>
                    <h3 className="font-title text-title-lg text-on-surface text-balance">
                      {exp.role}
                    </h3>
                    <p className="font-label text-label-sm text-on-surface-variant">
                      {exp.scope}
                    </p>
                  </div>

                  <div className="lg:col-span-8 flex flex-col gap-md">
                    <p className="font-body text-body-md text-on-surface text-pretty">
                      {exp.summary}
                    </p>

                    {exp.highlights.length > 0 && (
                      <ul className="flex flex-col gap-sm font-body text-body-sm text-on-surface-variant">
                        {exp.highlights.map((highlight) => {
                          const colonIdx = highlight.indexOf(': ');
                          const hasLead = colonIdx > 0 && colonIdx < 48;
                          const lead = hasLead ? highlight.slice(0, colonIdx) : null;
                          const rest = hasLead ? highlight.slice(colonIdx + 2) : highlight;

                          return (
                            <li key={highlight} className="flex items-start gap-sm">
                              <span className="text-primary-text font-semibold" aria-hidden="true">
                                ·
                              </span>
                              <span className="text-pretty">
                                {lead && (
                                  <strong className="font-semibold text-on-surface">
                                    {lead}:{' '}
                                  </strong>
                                )}
                                {rest}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    {exp.skills && (
                      <p className="pt-xs font-mono text-label-sm text-primary-text text-pretty">
                        {exp.skills}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bagian Tech Lead & Systems Architecture */}
        <section
          id="arsitektur"
          className="scroll-mt-24 max-w-6xl mx-auto px-lg md:px-2xl py-2xl md:py-3xl border-t border-outline-variant"
        >
          <div className="flex flex-col gap-2xl">
            <div className="flex flex-col gap-sm max-w-5xl">
              <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                Tech Lead &amp; Systems Architecture
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Memimpin eksekusi teknis, menyatukan alur bisnis dan ERP, serta merancang infrastruktur yang ringan dan efisien.
              </p>
            </div>

            {/* Scroll-Driven Exploding 3D Crystal Cube Stage */}
            <ArchitectureCubeStage />

            {/* 2-Column Grid di Desktop: Kiri Core Pillars, Kanan Highlight Case Studies */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-start">
              {/* Kolom Kiri: Blok A — Core Pillars */}
              <div className="flex flex-col gap-lg">
                <h3 className="font-headline text-headline-md text-on-surface">
                  Core Pillars
                </h3>

                <div className="flex flex-col gap-lg">
                  {ARCHITECTURE_PILLARS.map((pillar) => (
                    <article
                      key={pillar.id}
                      className="group flex flex-col gap-md p-xl rounded-md bg-surface-container border border-outline transition-[transform,box-shadow,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-primary hover:bg-surface hover:shadow-[0_12px_28px_-10px_rgba(30,36,32,0.14)] dark:hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)]"
                    >
                      <header className="flex items-center gap-md">
                        <div className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-[8px] bg-surface border border-outline text-primary-text transition-[transform,background-color,color,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:bg-primary group-hover:text-on-primary group-hover:border-primary">
                          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                            {pillar.icon}
                          </span>
                        </div>
                        <h4 className="font-title text-title-lg text-on-surface text-balance transition-colors duration-200 group-hover:text-primary-text">
                          {pillar.title}
                        </h4>
                      </header>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {pillar.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              {/* Kolom Kanan: Blok B — Highlight Case Studies */}
              <div className="flex flex-col gap-lg">
                <h3 className="font-headline text-headline-md text-on-surface">
                  Highlight Case Studies
                </h3>

                <div className="flex flex-col gap-md">
                  {CASE_STUDIES.map((study) => (
                    <article
                      key={study.id}
                      onClick={() => setSelectedCaseStudyId(study.id)}
                      className="group cursor-pointer flex flex-col gap-sm p-lg rounded-md bg-surface-container border border-outline transition-[transform,box-shadow,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 active:translate-y-0 hover:border-primary hover:bg-surface hover:shadow-[0_12px_28px_-10px_rgba(30,36,32,0.14)] dark:hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] active:shadow-sm"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-sm">
                        <h4 className="font-title text-title-lg text-on-surface text-balance">
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedCaseStudyId(study.id);
                            }}
                            className="text-left transition-colors duration-200 group-hover:text-primary-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                          >
                            {study.title}
                          </button>
                        </h4>
                        <span className="font-mono text-label-sm text-primary-text whitespace-nowrap">
                          {study.badge}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                        {study.summary}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA di Akhir Section */}
            <div className="flex flex-col gap-lg pt-md">
              <div className="flex flex-wrap items-center gap-md">
                <button
                  type="button"
                  onClick={() => setSelectedCaseStudyId(CASE_STUDIES[0].id)}
                  className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-[8px] bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
                >
                  <span>Lihat Detail Studi Kasus</span>
                </button>

                <button
                  id="tech-spec-toggle"
                  type="button"
                  aria-expanded={techSpecOpen}
                  aria-controls="tech-spec-preview"
                  onClick={() => setTechSpecOpen((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-[8px] bg-surface border border-outline text-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    description
                  </span>
                  <span>Contoh Struktur Tech Spec</span>
                </button>
              </div>

              {/* Cuplikan Ringkas Struktur Tech Spec (Progressive Disclosure) */}
              {techSpecOpen && (
                <div
                  id="tech-spec-preview"
                  className="p-xl rounded-md bg-surface-container border border-outline"
                >
                  <div className="flex flex-col gap-md">
                    <div className="flex flex-wrap items-center justify-between gap-sm border-b border-outline-variant pb-sm">
                      <h4 className="font-title text-title-lg text-on-surface">
                        Template Ringkas: Technical Specification &amp; Estimasi
                      </h4>
                      <span className="font-label text-label-sm text-on-surface-variant">
                        AI-Assisted Planning
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
                      {TECH_SPEC_SECTIONS.map((spec) => (
                        <div key={spec.title} className="flex flex-col gap-xs">
                          <span className="font-label text-label-sm text-on-surface">
                            {spec.title}
                          </span>
                          <p className="font-body text-body-sm text-on-surface-variant text-pretty tabular-nums">
                            {spec.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer Minimalis */}
      <footer id="kontak" className="scroll-mt-24 w-full border-t border-outline-variant bg-surface">
        <div className="max-w-6xl mx-auto px-lg md:px-2xl py-2xl md:py-3xl flex flex-col gap-xl">
          <div className="flex flex-col items-start gap-lg">
            <div className="flex flex-col gap-sm max-w-5xl w-full">
              <h2 className="font-headline text-headline-md text-on-surface">
                Terbuka untuk kolaborasi strategis dan konsultasi kepemimpinan teknis.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant w-full">
                Silakan hubungi saya secara langsung untuk mendiskusikan peran eksekutif teknologi, proyek Full-Stack, audit arsitektur, atau konsultasi tim engineering.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-md">
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-[8px] bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
                <span>Kirim Email / WhatsApp</span>
              </button>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-[8px] bg-surface border border-outline text-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  open_in_new
                </span>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="pt-lg border-t border-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-sm">
            <p className="font-body text-body-sm text-on-surface-variant text-balance">
              © 2026 {PROFILE.name} — {PROFILE.role}
            </p>
            <p className="font-label text-label-sm text-on-surface-variant">
              {PROFILE.location}
            </p>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudyId(null)}
        onSelectCaseStudy={(id) => setSelectedCaseStudyId(id)}
        allCaseStudies={CASE_STUDIES}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
