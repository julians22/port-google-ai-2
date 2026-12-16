import { useEffect, useRef, useState } from 'react';

const SUPERHERO_SRC =
  '/assets/aistudio/vecteezy_superhero-businessman-3d-cartoon_66712235_bb76ddf1.png';

export function AnimatedSuperhero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let animationFrameId = 0;

    const image = new Image();
    image.src = SUPERHERO_SRC;

    image.onload = () => {
      if (cancelled) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.round(420 * dpr);

      canvas.width = size;
      canvas.height = size;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Offscreen source buffer at working resolution
      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = size;
      srcCanvas.height = size;
      const srcCtx = srcCanvas.getContext('2d');
      if (!srcCtx) return;

      srcCtx.drawImage(image, 0, 0, size, size);
      const srcData = srcCtx.getImageData(0, 0, size, size);
      const pixels = srcData.data;

      // Separate back cape layer (red cape below collar) and foreground character layer
      const capeCanvas = document.createElement('canvas');
      capeCanvas.width = size;
      capeCanvas.height = size;
      const capeCtx = capeCanvas.getContext('2d');

      const bodyCanvas = document.createElement('canvas');
      bodyCanvas.width = size;
      bodyCanvas.height = size;
      const bodyCtx = bodyCanvas.getContext('2d');

      if (!capeCtx || !bodyCtx) return;

      const capeImg = capeCtx.createImageData(size, size);
      const bodyImg = bodyCtx.createImageData(size, size);

      const capeMinY = Math.floor(size * 0.27);
      const capeMaxY = Math.ceil(size * 0.85);

      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const idx = (y * size + x) * 4;
          const r = pixels[idx];
          const g = pixels[idx + 1];
          const b = pixels[idx + 2];
          const a = pixels[idx + 3];

          const isCapePixel =
            a > 12 &&
            y >= capeMinY &&
            y <= capeMaxY &&
            r > 55 &&
            r > g * 1.85 &&
            r > b * 1.85;

          const target = isCapePixel ? capeImg.data : bodyImg.data;
          target[idx] = r;
          target[idx + 1] = g;
          target[idx + 2] = b;
          target[idx + 3] = a;
        }
      }

      capeCtx.putImageData(capeImg, 0, 0);
      bodyCtx.putImageData(bodyImg, 0, 0);

      setCanvasReady(true);

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      const collarCutY = Math.floor(size * 0.34);
      const halfW = size / 2;
      const stripHeight = Math.max(2, Math.round(dpr * 2));

      const drawFrame = (timeMs: number) => {
        if (cancelled) return;
        const t = prefersReducedMotion ? 0 : timeMs * 0.001;

        ctx.clearRect(0, 0, size, size);

        // 1. Draw stationary top collar portion of the cape
        ctx.drawImage(
          capeCanvas,
          0,
          0,
          size,
          collarCutY,
          0,
          0,
          size,
          collarCutY,
        );

        // 2. Draw animated billowing back cape strips (only below collar)
        const totalCapeSpan = Math.max(1, capeMaxY - collarCutY);
        for (let sy = collarCutY; sy < capeMaxY; sy += stripHeight) {
          const sh = Math.min(stripHeight, capeMaxY - sy);
          const progress = (sy - collarCutY) / totalCapeSpan;
          const ramp = Math.pow(progress, 1.45);

          const waveLeft =
            Math.sin(t * 3.1 - progress * 5.0) * (7.5 * dpr * ramp) +
            Math.sin(t * 1.7 - progress * 2.4) * (2.5 * dpr * ramp) -
            2.2 * dpr * ramp;

          const waveRight =
            Math.sin(t * 3.1 - progress * 5.0 + 1.15) * (7.5 * dpr * ramp) +
            Math.sin(t * 1.85 - progress * 2.6 + 0.6) * (2.5 * dpr * ramp) +
            2.2 * dpr * ramp;

          const dyLeft =
            Math.cos(t * 2.8 - progress * 4.2) * (2.2 * dpr * ramp);
          const dyRight =
            Math.cos(t * 2.8 - progress * 4.2 + 1.15) * (2.2 * dpr * ramp);

          // Left wing of back cape
          ctx.drawImage(
            capeCanvas,
            0,
            sy,
            halfW,
            sh,
            waveLeft,
            sy + dyLeft,
            halfW,
            sh + 0.8,
          );

          // Right wing of back cape
          ctx.drawImage(
            capeCanvas,
            halfW,
            sy,
            halfW,
            sh,
            halfW + waveRight,
            sy + dyRight,
            halfW,
            sh + 0.8,
          );
        }

        // 3. Draw crisp, stationary foreground character body on top
        ctx.drawImage(bodyCanvas, 0, 0, size, size);

        if (!prefersReducedMotion) {
          animationFrameId = window.requestAnimationFrame(drawFrame);
        }
      };

      drawFrame(0);
    };

    return () => {
      cancelled = true;
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] mx-auto select-none">
      <div className="relative w-full aspect-square animate-superman-hover">
        {!canvasReady && (
          <img
            src={SUPERHERO_SRC}
            alt="Ilustrasi 3D superhero profesional melayang"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />
        )}
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Ilustrasi 3D superhero profesional melayang dengan jubah belakang berkibar"
          className={`w-full h-full object-contain ${canvasReady ? 'block' : 'hidden'}`}
        />
      </div>

      {/* Subtle hovering ground shadow beneath feet */}
      <div
        aria-hidden="true"
        className="w-40 sm:w-44 h-4 -mt-4 rounded-full bg-charcoal-olive/20 dark:bg-black/50 blur-[6px] animate-superman-shadow"
      />
    </div>
  );
}
