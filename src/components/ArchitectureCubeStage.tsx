import { useEffect, useRef, useState } from 'react';
import { CUBE_LAYERS, CrystalCube3D } from './CrystalCube3D';

export function ArchitectureCubeStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [scrollExplode, setScrollExplode] = useState(0);
  const [manualMode, setManualMode] = useState<'auto' | 'solid' | 'exploded'>('auto');
  const [activeLayerId, setActiveLayerId] = useState<string | null>(null);
  const [cubeSize, setCubeSize] = useState(156);

  useEffect(() => {
    const updateSize = () => {
      setCubeSize(window.innerWidth < 640 ? 124 : 156);
    };
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) {
      setScrollExplode(1);
      return;
    }

    let rafId = 0;

    const computeScrollProgress = () => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Progress 0 when stage top is near bottom of viewport (0.95*vh)
      // Progress 1 when stage top reaches upper-middle of viewport (0.42*vh)
      const startY = vh * 0.95;
      const endY = vh * 0.42;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      const clamped = Math.max(0, Math.min(1, raw));
      // Smooth cubic ease-out curve
      const eased = 1 - Math.pow(1 - clamped, 3);
      setScrollExplode(eased);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computeScrollProgress();
      });
    };

    computeScrollProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const explodeProgress =
    manualMode === 'solid' ? 0 : manualMode === 'exploded' ? 1 : scrollExplode;

  const isExploded = explodeProgress > 0.5;

  const handleToggleView = () => {
    setManualMode((prev) => {
      if (prev === 'auto') {
        return isExploded ? 'solid' : 'exploded';
      }
      return prev === 'exploded' ? 'solid' : 'exploded';
    });
  };

  const handleSelectLayer = (layerId: string) => {
    setActiveLayerId((prev) => (prev === layerId ? null : layerId));
    if (!isExploded) {
      setManualMode('exploded');
    }
  };

  return (
    <div
      ref={stageRef}
      className="relative overflow-hidden rounded-md border border-outline bg-surface-container text-on-surface p-lg md:p-2xl transition-colors duration-300"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--cube-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--cube-grid-line) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Ambient sage & olive corner lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl"
        style={{ backgroundColor: 'var(--cube-ambient-a)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full blur-3xl"
        style={{ backgroundColor: 'var(--cube-ambient-b)' }}
      />

      <div className="relative z-10 flex flex-col gap-xl">
        {/* Stage Top Controls */}
        <div className="flex flex-wrap items-center justify-between gap-md pb-md border-b border-outline-variant">
          <div className="flex flex-col gap-xs">
            <h3 className="font-headline text-title-lg text-on-surface">
              Decomposisi Arsitektur Sistem
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              {isExploded
                ? 'Tampilan terurai aktif — klik lapisan untuk melihat peran teknologi dan koneksinya.'
                : 'Blok sistem menyatu padat — gulir lebih lanjut atau klik tombol untuk membedah lapisan.'}
            </p>
          </div>

          <div className="flex items-center gap-sm shrink-0">
            <button
              type="button"
              onClick={handleToggleView}
              className="inline-flex items-center gap-xs px-md py-sm rounded-[8px] border border-outline bg-surface text-primary-text font-label text-label-sm transition-colors duration-200 hover:bg-primary hover:text-on-primary hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                {isExploded ? 'layers_clear' : 'layers'}
              </span>
              <span>{isExploded ? 'Satukan Kubus' : 'Bedah Lapisan'}</span>
            </button>
          </div>
        </div>

        {/* Main Split: Left 3D Cube, Right 4 Layer Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-xl">
          <div className="lg:col-span-5 flex flex-col items-center justify-center py-md">
            <CrystalCube3D
              explodeProgress={explodeProgress}
              size={cubeSize}
              activeLayerId={activeLayerId}
              onSelectLayer={handleSelectLayer}
              interactive
            />
          </div>

          {/* Right: 4 Architectural Layer Breakdown */}
          <div className="lg:col-span-7 relative flex flex-col gap-sm">
            {/* Vertical sage bus connecting the 4 layer rows when exploded */}
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute left-[18px] top-6 bottom-6 w-[2px] transition-opacity duration-300"
              style={{
                opacity: 0.25 + explodeProgress * 0.75,
                backgroundImage: 'var(--cube-beam-core)',
                boxShadow:
                  explodeProgress > 0.4 ? 'var(--cube-beam-glow)' : 'none',
              }}
            />

            {CUBE_LAYERS.map((layer) => {
              const isSelected = activeLayerId === layer.id;
              const isSage = layer.accent === 'sage';

              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => handleSelectLayer(layer.id)}
                  onMouseEnter={() => setActiveLayerId(layer.id)}
                  onMouseLeave={() => setActiveLayerId(null)}
                  className={`group relative flex items-start gap-md text-left p-md rounded-[8px] border transition-[transform,border-color,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'bg-surface border-primary shadow-[0_10px_24px_-10px_rgba(30,36,32,0.12)] dark:shadow-[0_10px_24px_-10px_rgba(0,0,0,0.4)] translate-x-1'
                      : 'bg-surface/75 border-outline-variant hover:bg-surface hover:border-outline'
                  }`}
                >
                  {/* Layer Index Marker */}
                  <span
                    className={`relative z-10 inline-flex items-center justify-center w-9 h-9 rounded-[8px] font-mono text-label-sm tabular-nums shrink-0 border transition-colors duration-200 ${
                      isSelected
                        ? 'bg-primary border-primary text-on-primary'
                        : isSage
                          ? 'bg-primary/10 border-primary/40 text-primary-text'
                          : 'bg-surface-container border-outline text-on-surface'
                    }`}
                  >
                    {layer.indexLabel}
                  </span>

                  <div className="flex flex-col gap-xs min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-sm">
                      <span className="font-title text-body-md font-semibold text-on-surface transition-colors duration-200 group-hover:text-primary-text">
                        {layer.name}
                      </span>
                      <span
                        className={`font-mono text-label-sm ${
                          isSage ? 'text-primary-text' : 'text-on-surface-variant'
                        }`}
                      >
                        {layer.technologies}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                      {layer.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
