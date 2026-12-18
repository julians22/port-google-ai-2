import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { id: 'tech-stack', href: '#tech-stack', label: 'Tech Stack' },
  { id: 'keahlian', href: '#keahlian', label: 'Keahlian' },
  { id: 'pengalaman', href: '#pengalaman', label: 'Pengalaman' },
  { id: 'arsitektur', href: '#arsitektur', label: 'Arsitektur' },
  { id: 'kontak', href: '#kontak', label: 'Kontak' },
] as const;

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  activeSection: string;
}

export function Header({ theme, onToggleTheme, activeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-surface/92 backdrop-blur-md border-b border-outline-variant transition-colors duration-300 ease-out">
      <div className="max-w-6xl mx-auto px-lg md:px-2xl py-md flex items-center justify-between gap-md">
        <a
          href="#tentang"
          aria-label={`${PROFILE.name} — Kembali ke atas`}
          className="inline-flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
        >
          <img
            src="/assets/logo/logo.jpeg"
            alt={PROFILE.name}
            referrerPolicy="no-referrer"
            className="h-6 sm:h-7 md:h-8 w-auto max-w-[200px] sm:max-w-[260px] object-contain mix-blend-multiply dark:invert dark:hue-rotate-180 dark:brightness-110 dark:mix-blend-screen transition-[filter] duration-300"
          />
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-lg lg:gap-xl">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-xs font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm ${
                  isActive
                    ? 'text-primary-text'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-primary transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-sm shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Beralih ke Light Mode' : 'Beralih ke Dark Mode'}
            className="inline-flex items-center justify-center gap-xs h-10 px-md rounded-[8px] bg-surface-container border border-outline text-on-surface font-label text-label-sm transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
            <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-surface-container border border-outline text-on-surface transition-colors duration-state-change ease-state-change hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi mobile"
          className="md:hidden border-t border-outline-variant bg-surface px-lg py-md"
        >
          <div className="flex flex-col gap-xs">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-sm py-sm rounded-[8px] font-label text-label-lg whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-surface-container text-primary-text'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/60'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="font-mono text-label-sm text-primary-text" aria-hidden="true">
                      ·
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
