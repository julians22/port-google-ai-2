import { useEffect, useRef, useState } from 'react';

export interface CubeLayerSpec {
  id: string;
  indexLabel: string;
  name: string;
  accent: 'sage' | 'olive';
  subtitle: string;
  technologies: string;
}

export const CUBE_LAYERS: CubeLayerSpec[] = [
  {
    id: 'client-web',
    indexLabel: '01',
    name: 'Client / Web',
    accent: 'sage',
    subtitle: 'Next.js SSR, React UI, Google One Tap & Leaflet Interactive Maps',
    technologies: 'Next.js · React · TypeScript · Tailwind CSS',
  },
  {
    id: 'api-logic-core',
    indexLabel: '02',
    name: 'API / Logic Core',
    accent: 'olive',
    subtitle: 'Domain Rules, Filament v4 Admin, Print/Reporting & Tech Spec Automation',
    technologies: 'Laravel 11 · REST API · Custom AI Skills',
  },
  {
    id: 'cloud-r2-edge',
    indexLabel: '03',
    name: 'Cloud / R2 Edge',
    accent: 'sage',
    subtitle: 'Cloudflare R2 Image Transformations, GitHub Actions & Podman/Docker',
    technologies: 'Cloudflare R2 · GitHub Actions · Containers',
  },
  {
    id: 'erp-database',
    indexLabel: '04',
    name: 'ERP / Database',
    accent: 'olive',
    subtitle: 'Accurate ERP Sync, ACID Relational Storage & On-Premise POC',
    technologies: 'Accurate ERP · PostgreSQL · SQLite',
  },
];

interface CrystalCube3DProps {
  explodeProgress: number; // 0 = solid fused cube, 1 = fully exploded layers
  size?: number;
  activeLayerId?: string | null;
  onSelectLayer?: (layerId: string) => void;
  interactive?: boolean;
}

export function CrystalCube3D({
  explodeProgress,
  size = 152,
  activeLayerId = null,
  onSelectLayer,
  interactive = false,
}: CrystalCube3DProps) {
  const [spinDeg, setSpinDeg] = useState(-34);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    let lastTime = performance.now();
    let angle = -34;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      // Rotate steadily when solid (Hero), slow gentle showcase rotation when exploded
      const speed = 22 * (1 - explodeProgress * 0.65);
      angle = (angle + dt * speed) % 360;
      setSpinDeg(angle);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [explodeProgress]);

  const slabHeight = size / 4;
  const maxGap = size * 0.28;
  const currentGap = maxGap * explodeProgress;
  const stepY = slabHeight + currentGap;
  const totalHeight = slabHeight * 4 + currentGap * 3;
  const halfDepth = size / 2;
  const halfSlabH = slabHeight / 2;

  // Target showcase angle when exploded so layer faces stay readable
  const fusedAngle = spinDeg;
  const explodedAngle = -36 + Math.sin((spinDeg * Math.PI) / 180) * 10;
  const currentRotateY =
    fusedAngle * (1 - explodeProgress) + explodedAngle * explodeProgress;
  const currentRotateX = -24 + explodeProgress * 3;

  return (
    <div
      className="relative flex items-center justify-center select-none"
      style={{
        width: `${Math.round(size * 1.55)}px`,
        height: `${Math.round(size * 1.15 + maxGap * 3)}px`,
        perspective: '920px',
      }}
    >
      {/* Subtle sage ambient glow behind the crystal cube */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full blur-2xl transition-opacity duration-300"
        style={{
          backgroundImage:
            'radial-gradient(circle at 45% 45%, var(--cube-ambient-a), var(--cube-ambient-b) 55%, transparent 75%)',
          opacity: 0.65 + explodeProgress * 0.35,
        }}
      />

      {/* 3D Scene Root */}
      <div
        className="relative"
        style={{
          width: `${size}px`,
          height: `${totalHeight}px`,
          transformStyle: 'preserve-3d',
          transform: `rotateX(${currentRotateX.toFixed(2)}deg) rotateY(${currentRotateY.toFixed(2)}deg)`,
          transition: 'height 120ms ease-out',
        }}
      >
        {/* Glowing Vertical Connection Beams (appear during explode view) */}
        {explodeProgress > 0.04 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              transformStyle: 'preserve-3d',
              opacity: Math.min(1, explodeProgress * 1.25),
            }}
          >
            {/* Central Deep Sage energy core beam (2 crossed planes for full 3D visibility) */}
            {[0, 90].map((rot) => (
              <div
                key={`core-beam-${rot}`}
                className="absolute left-1/2 top-[12%] bottom-[12%] w-[3px] -ml-[1.5px] overflow-hidden rounded-full"
                style={{
                  transform: `rotateY(${rot}deg)`,
                  backgroundImage: 'var(--cube-beam-core)',
                  boxShadow: 'var(--cube-beam-glow)',
                }}
              >
                <div
                  className="w-full h-1/3 rounded-full animate-cube-beam-pulse"
                  style={{
                    backgroundImage: 'var(--cube-beam-pulse)',
                  }}
                />
              </div>
            ))}

            {/* Secondary corner conduit lines */}
            {[
              { x: -size * 0.27, z: size * 0.27, colorVar: 'var(--cube-conduit-sage)' },
              { x: size * 0.27, z: -size * 0.27, colorVar: 'var(--cube-conduit-olive)' },
            ].map((conduit, idx) => (
              <div
                key={`conduit-${idx}`}
                className="absolute left-1/2 top-[14%] bottom-[14%] w-[1.5px] -ml-[0.75px]"
                style={{
                  transform: `translate3d(${conduit.x}px, 0, ${conduit.z}px)`,
                  backgroundImage: `linear-gradient(180deg, transparent, ${conduit.colorVar}, transparent)`,
                  boxShadow: `0 0 6px ${conduit.colorVar}`,
                }}
              />
            ))}
          </div>
        )}

        {/* 4 Stacked Architectural Layers */}
        {CUBE_LAYERS.map((layer, index) => {
          const yOffset = index * stepY;
          const isHighlighted = activeLayerId === layer.id;
          const isDimmed = activeLayerId !== null && !isHighlighted;
          const isSage = layer.accent === 'sage';

          const edgeColor = isSage
            ? isHighlighted
              ? 'var(--cube-edge-sage-active)'
              : 'var(--cube-edge-sage)'
            : isHighlighted
              ? 'var(--cube-edge-olive-active)'
              : 'var(--cube-edge-olive)';

          const glowShadow = isHighlighted
            ? 'var(--cube-shadow-sage-active)'
            : 'var(--cube-shadow-sage)';

          const baseGradient = isSage
            ? isHighlighted
              ? 'var(--cube-face-sage-active)'
              : 'var(--cube-face-sage)'
            : isHighlighted
              ? 'var(--cube-face-olive-active)'
              : 'var(--cube-face-olive)';

          const faceBaseStyle = {
            backgroundImage: baseGradient,
            border: `1px solid ${edgeColor}`,
            boxShadow: glowShadow,
            backdropFilter: 'blur(6px)',
          };

          const topGridColor = isSage
            ? 'var(--cube-top-grid-sage)'
            : 'var(--cube-top-grid-olive)';

          return (
            <div
              key={layer.id}
              onClick={
                interactive && onSelectLayer
                  ? () => onSelectLayer(layer.id)
                  : undefined
              }
              role={interactive ? 'button' : undefined}
              tabIndex={interactive ? 0 : undefined}
              aria-label={interactive ? `${layer.name}: ${layer.subtitle}` : undefined}
              onKeyDown={
                interactive && onSelectLayer
                  ? (event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        onSelectLayer(layer.id);
                      }
                    }
                  : undefined
              }
              className={`absolute left-0 top-0 ${interactive ? 'cursor-pointer' : ''}`}
              style={{
                width: `${size}px`,
                height: `${slabHeight}px`,
                transformStyle: 'preserve-3d',
                transform: `translate3d(0, ${yOffset.toFixed(2)}px, 0)`,
                opacity: isDimmed ? 0.52 : 1,
                transition: 'opacity 200ms ease-out',
              }}
            >
              {/* Front Face */}
              <div
                className="absolute inset-0 flex items-center justify-between px-2.5 overflow-hidden"
                style={{
                  ...faceBaseStyle,
                  transform: `translateZ(${halfDepth}px)`,
                }}
              >
                <span
                  className="font-mono text-[9px] font-semibold tracking-wider uppercase truncate transition-opacity duration-200"
                  style={{
                    color: isSage ? 'var(--cube-label-sage)' : 'var(--cube-label-olive)',
                    opacity: explodeProgress > 0.35 ? 1 : 0,
                  }}
                >
                  {layer.name}
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{
                    backgroundColor: isSage ? 'var(--cube-dot-sage)' : 'var(--cube-dot-olive)',
                  }}
                />
              </div>

              {/* Back Face */}
              <div
                className="absolute inset-0"
                style={{
                  ...faceBaseStyle,
                  transform: `rotateY(180deg) translateZ(${halfDepth}px)`,
                }}
              />

              {/* Right Face */}
              <div
                className="absolute inset-0 flex items-center justify-center overflow-hidden"
                style={{
                  ...faceBaseStyle,
                  transform: `rotateY(90deg) translateZ(${halfDepth}px)`,
                }}
              >
                <div
                  className="w-3/4 h-[1px]"
                  style={{
                    backgroundImage: `linear-gradient(90deg, transparent, ${edgeColor}, transparent)`,
                  }}
                />
              </div>

              {/* Left Face */}
              <div
                className="absolute inset-0 flex items-center justify-center overflow-hidden"
                style={{
                  ...faceBaseStyle,
                  transform: `rotateY(-90deg) translateZ(${halfDepth}px)`,
                }}
              >
                <div
                  className="w-3/4 h-[1px]"
                  style={{
                    backgroundImage: `linear-gradient(90deg, transparent, ${edgeColor}, transparent)`,
                  }}
                />
              </div>

              {/* Top Glass Face */}
              <div
                className="absolute left-1/2 top-1/2 overflow-hidden"
                style={{
                  ...faceBaseStyle,
                  width: `${size}px`,
                  height: `${size}px`,
                  marginLeft: `-${halfDepth}px`,
                  marginTop: `-${halfDepth}px`,
                  transform: `rotateX(90deg) translateZ(${halfSlabH}px)`,
                  backgroundImage: `
                    linear-gradient(135deg, var(--cube-top-glint) 0%, transparent 48%),
                    linear-gradient(to right, ${topGridColor} 1px, transparent 1px),
                    linear-gradient(to bottom, ${topGridColor} 1px, transparent 1px),
                    ${baseGradient}
                  `,
                  backgroundSize: '100% 100%, 24px 24px, 24px 24px, 100% 100%',
                }}
              />

              {/* Bottom Glass Face */}
              <div
                className="absolute left-1/2 top-1/2"
                style={{
                  ...faceBaseStyle,
                  width: `${size}px`,
                  height: `${size}px`,
                  marginLeft: `-${halfDepth}px`,
                  marginTop: `-${halfDepth}px`,
                  transform: `rotateX(-90deg) translateZ(${halfSlabH}px)`,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
