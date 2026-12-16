import { useState } from 'react';

interface HangingLampSwitchProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
}

export function HangingLampSwitch({ theme, onToggle }: HangingLampSwitchProps) {
  const [pullKey, setPullKey] = useState(0);
  const isLightOn = theme === 'light';

  const handlePull = () => {
    setPullKey((prev) => prev + 1);
    onToggle();
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Soft downward light cone when lamp is ON */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[72px] left-1/2 -translate-x-1/2 w-56 h-48 rounded-full blur-2xl transition-opacity duration-500 ${
          isLightOn
            ? 'opacity-100 bg-amber-300/20'
            : 'opacity-0'
        }`}
      />

      <button
        type="button"
        onClick={handlePull}
        aria-pressed={!isLightOn}
        aria-label={
          isLightOn
            ? 'Matikan lampu untuk beralih ke Dark Mode'
            : 'Nyalakan lampu untuk beralih ke Light Mode'
        }
        title={isLightOn ? 'Tarik sakelar ke Dark Mode' : 'Tarik sakelar ke Light Mode'}
        className="group relative flex flex-col items-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-md pb-xs"
      >
        <div
          key={`sway-${pullKey}`}
          className={`flex flex-col items-center ${pullKey > 0 ? 'animate-lamp-sway' : ''}`}
        >
          {/* Ceiling mount + suspension cord */}
          <svg
            width="92"
            height="124"
            viewBox="0 0 92 124"
            fill="none"
            className="overflow-visible"
            aria-hidden="true"
          >
            {/* Top anchor bracket */}
            <rect
              x="38"
              y="0"
              width="16"
              height="4"
              rx="2"
              className="fill-on-surface-variant"
            />

            {/* Main suspension wire */}
            <line
              x1="46"
              y1="4"
              x2="46"
              y2="46"
              strokeWidth="2"
              className="stroke-on-surface-variant"
            />

            {/* Lamp socket neck */}
            <rect
              x="41"
              y="44"
              width="10"
              height="8"
              rx="2"
              className="fill-charcoal-olive dark:fill-outline"
            />

            {/* Warm glow behind bulb when ON */}
            <circle
              cx="46"
              cy="76"
              r="26"
              className={`transition-opacity duration-300 ${
                isLightOn ? 'opacity-100 fill-amber-300/30' : 'opacity-0'
              }`}
            />

            {/* Bulb */}
            <circle
              cx="46"
              cy="75"
              r="9.5"
              className={`transition-colors duration-300 ${
                isLightOn
                  ? 'fill-amber-200 stroke-amber-400'
                  : 'fill-surface-container stroke-outline'
              }`}
              strokeWidth="1.5"
            />

            {/* Filament / subtle standby spark when dark */}
            <path
              d="M43 75.5C44.2 72.5 47.8 72.5 49 75.5"
              strokeWidth="1.4"
              strokeLinecap="round"
              className={`transition-colors duration-300 ${
                isLightOn ? 'stroke-amber-600' : 'stroke-on-surface-variant/60'
              }`}
            />

            {/* Architectural dome pendant shade */}
            <path
              d="M16 74C16 57.4315 29.4315 48 46 48C62.5685 48 76 57.4315 76 74H16Z"
              className="fill-primary stroke-charcoal-olive/20 dark:stroke-outline transition-colors duration-300 group-hover:fill-primary-hover"
              strokeWidth="1.5"
            />

            {/* Inner shade rim highlight */}
            <ellipse
              cx="46"
              cy="74"
              rx="29.5"
              ry="3.2"
              className={`transition-colors duration-300 ${
                isLightOn
                  ? 'fill-amber-100/90'
                  : 'fill-charcoal-olive/70 dark:fill-surface'
              }`}
            />

            {/* Pull-cord switch chain + knob */}
            <g
              key={`pull-${pullKey}`}
              className={pullKey > 0 ? 'animate-lamp-pull' : ''}
            >
              <line
                x1="62"
                y1="74"
                x2="62"
                y2="108"
                strokeWidth="1.5"
                strokeDasharray="2 2.5"
                className="stroke-on-surface-variant group-hover:stroke-primary-text transition-colors duration-200"
              />
              <circle
                cx="62"
                cy="112"
                r="4.5"
                className={`transition-all duration-200 group-hover:scale-110 ${
                  isLightOn
                    ? 'fill-primary stroke-surface'
                    : 'fill-amber-300/90 stroke-surface'
                }`}
                strokeWidth="1.5"
              />
            </g>
          </svg>
        </div>

        {/* Quiet status label on hover / focus */}
        <span className="mt-xs px-sm py-0.5 rounded-sm bg-surface-container/90 border border-outline-variant font-label text-label-sm text-on-surface-variant opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 whitespace-nowrap">
          {isLightOn ? 'Mode Terang' : 'Mode Gelap'}
        </span>
      </button>
    </div>
  );
}
