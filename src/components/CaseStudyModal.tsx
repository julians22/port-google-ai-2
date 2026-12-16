import { useEffect } from 'react';
import { CaseStudy } from '../data/portfolio';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onSelectCaseStudy: (id: string) => void;
  allCaseStudies: CaseStudy[];
}

export function CaseStudyModal({
  caseStudy,
  onClose,
  onSelectCaseStudy,
  allCaseStudies,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!caseStudy) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  const currentIndex = allCaseStudies.findIndex((item) => item.id === caseStudy.id);
  const prevItem = currentIndex > 0 ? allCaseStudies[currentIndex - 1] : null;
  const nextItem =
    currentIndex >= 0 && currentIndex < allCaseStudies.length - 1
      ? allCaseStudies[currentIndex + 1]
      : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-md md:p-lg bg-charcoal-olive/50 dark:bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-[680px] max-h-[90vh] overflow-y-auto rounded-lg bg-surface border border-outline shadow-lg p-lg md:p-xl flex flex-col gap-lg">
        <div className="flex items-start justify-between gap-md pb-md border-b border-outline-variant">
          <div className="flex flex-col gap-xs">
            <p className="font-body text-body-sm text-on-surface-variant">
              {caseStudy.role} · {caseStudy.period}
            </p>
            <h2
              id="case-study-modal-title"
              className="font-headline text-headline-md text-on-surface text-balance"
            >
              {caseStudy.title}
            </h2>
            <p className="font-label text-label-sm text-primary-text">
              {caseStudy.organizationScale}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail studi kasus"
            className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-surface-container border border-outline text-on-surface transition-colors duration-state-change ease-state-change hover:border-primary shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
          {caseStudy.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-md rounded-[8px] bg-surface-container border border-outline-variant flex flex-col gap-xs"
            >
              <span className="font-headline text-headline-md text-primary-text tabular-nums">
                {metric.value}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-md">
          <div className="flex flex-col gap-xs">
            <h3 className="font-title text-title-lg text-on-surface">Konteks & Tantangan</h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {caseStudy.challenge}
            </p>
          </div>

          <div className="flex flex-col gap-xs">
            <h3 className="font-title text-title-lg text-on-surface">Pendekatan Eksekusi</h3>
            <ul className="flex flex-col gap-sm pl-md list-disc text-on-surface-variant font-body text-body-md">
              {caseStudy.approach.map((step) => (
                <li key={step} className="text-pretty">
                  {step}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-xs">
            <h3 className="font-title text-title-lg text-on-surface">Teknologi & Kerangka Kerja</h3>
            <div className="flex flex-wrap items-center gap-sm pt-xs">
              {caseStudy.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center px-sm py-xs rounded-[8px] bg-surface-container border border-outline-variant font-mono text-label-sm text-on-surface"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-md border-t border-outline-variant flex items-center justify-between gap-md">
          <button
            type="button"
            disabled={!prevItem}
            onClick={() => prevItem && onSelectCaseStudy(prevItem.id)}
            className="inline-flex items-center gap-xs px-md py-sm rounded-[8px] border border-outline bg-surface font-label text-label-sm text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Sebelumnya</span>
          </button>

          <button
            type="button"
            disabled={!nextItem}
            onClick={() => nextItem && onSelectCaseStudy(nextItem.id)}
            className="inline-flex items-center gap-xs px-md py-sm rounded-[8px] border border-outline bg-surface font-label text-label-sm text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap"
          >
            <span>Berikutnya</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
