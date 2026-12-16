import { useEffect, useState } from 'react';
import { AnimatedSuperhero } from './components/AnimatedSuperhero';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactModal } from './components/ContactModal';
import { HangingLampSwitch } from './components/HangingLampSwitch';
import { Header } from './components/Header';
import { TechStackSection } from './components/TechStackSection';
import { CASE_STUDIES, EXPERTISE_ITEMS, PROFILE } from './data/portfolio';

export default function App() {
  const [selectedCaseStudyId, setSelectedCaseStudyId] = useState<string | null>(null);
  const [expandedExpertiseId, setExpandedExpertiseId] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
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
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-1">
        {/* Hero Section */}
        <section id="tentang" className="relative max-w-6xl mx-auto px-lg md:px-2xl pt-3xl pb-2xl md:py-3xl">
          {/* Hanging Lamp Switch anchored from top edge of Hero */}
          <div className="absolute top-0 right-4 sm:right-8 lg:right-6 z-20">
            <HangingLampSwitch theme={theme} onToggle={toggleTheme} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-xl lg:gap-2xl">
            <div className="lg:col-span-7 flex flex-col items-start gap-lg">
              <span
                role="status"
                className="inline-flex items-center px-md py-xs rounded-full bg-primary text-on-primary font-label text-label-sm"
              >
                {PROFILE.role}
              </span>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {PROFILE.name}
              </h1>

              <p className="font-body text-body-lg text-on-surface-variant text-pretty w-full">
                {PROFILE.heroSummary}
              </p>

              <div className="pt-sm">
                <a
                  href="#kontak"
                  className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-[8px] bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
                >
                  {PROFILE.ctaLabel}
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
          className="max-w-6xl mx-auto px-lg md:px-2xl py-2xl md:py-3xl border-t border-outline-variant"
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

        {/* Bagian Proyek & Pencapaian */}
        <section
          id="proyek"
          className="max-w-6xl mx-auto px-lg md:px-2xl py-2xl md:py-3xl border-t border-outline-variant"
        >
          <div className="flex flex-col gap-2xl">
            <div className="flex flex-col gap-sm max-w-5xl">
              <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                Proyek &amp; Pencapaian
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Inisiatif strategis yang menghasilkan peningkatan keandalan sistem, kecepatan rilis, dan retensi talenta.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 items-stretch gap-lg">
              {CASE_STUDIES.map((study) => (
                <article
                  key={study.id}
                  onClick={() => setSelectedCaseStudyId(study.id)}
                  className="group cursor-pointer h-full flex flex-col justify-between gap-lg p-xl rounded-md bg-surface-container border border-outline transition-[transform,box-shadow,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 active:translate-y-0 hover:border-primary hover:bg-surface hover:shadow-[0_12px_28px_-10px_rgba(30,36,32,0.14)] dark:hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] active:shadow-sm"
                >
                  <div className="flex flex-col gap-md">
                    <header className="flex flex-col gap-xs">
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {study.role}
                      </p>
                      <h3 className="font-title text-title-lg text-on-surface text-balance">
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
                      </h3>
                    </header>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty tabular-nums">
                      {study.summary}
                    </p>
                  </div>

                  <footer className="flex flex-col gap-md pt-md border-t border-outline-variant">
                    <div className="flex flex-wrap items-center gap-sm">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-sm py-xs rounded-full bg-surface border border-outline font-label text-label-sm text-on-surface transition-colors duration-200 group-hover:border-primary/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedCaseStudyId(study.id);
                      }}
                      className="inline-flex items-center gap-xs font-label text-label-sm text-primary-text hover:opacity-80 transition-opacity duration-200 self-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                    >
                      <span>Lihat Detail Studi Kasus</span>
                      <span
                        className="material-symbols-outlined text-body-md transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer Minimalis */}
      <footer id="kontak" className="w-full border-t border-outline-variant bg-surface">
        <div className="max-w-6xl mx-auto px-lg md:px-2xl py-2xl md:py-3xl flex flex-col gap-xl">
          <div className="flex flex-col items-start gap-lg">
            <div className="flex flex-col gap-sm max-w-5xl w-full">
              <h2 className="font-headline text-headline-md text-on-surface">
                Terbuka untuk kolaborasi strategis dan konsultasi kepemimpinan teknis.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant w-full">
                Silakan hubungi saya secara langsung untuk mendiskusikan peran eksekutif teknologi, audit arsitektur, atau kemitraan rekayasa.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-md">
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-[8px] bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  mail
                </span>
                <span>Kirim Email</span>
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
