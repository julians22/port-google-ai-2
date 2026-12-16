import { ReactNode, useState } from 'react';

interface TechItem {
  id: string;
  name: string;
  category: string;
  floatVariant: 'a' | 'b' | 'c';
  delay: string;
  desktopPos: string;
  icon: ReactNode;
}

const TECH_ITEMS: TechItem[] = [
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Type-Safe Application Layer',
    floatVariant: 'a',
    delay: '0s',
    desktopPos: 'top-[13%] left-[9%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M7 10.5H12.5M9.75 10.5V17.5M14.25 16.5C14.8 17.1 15.6 17.5 16.5 17.5C17.6 17.5 18.25 16.9 18.25 16C18.25 15.1 17.6 14.7 16.25 14.25C14.9 13.8 14.3 13.3 14.3 12.35C14.3 11.3 15.1 10.5 16.35 10.5C17.2 10.5 17.85 10.8 18.25 11.25"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'react',
    name: 'React',
    category: 'Component UI Architecture',
    floatVariant: 'b',
    delay: '-1.4s',
    desktopPos: 'top-[10%] left-[28%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Full-Stack Web Platform',
    floatVariant: 'c',
    delay: '-2.6s',
    desktopPos: 'top-[12%] left-[49%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M8.75 16V8.5L16.75 18.2M15.25 8.5V13.25"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Event-Driven Runtime',
    floatVariant: 'a',
    delay: '-3.8s',
    desktopPos: 'top-[10%] left-[70%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M12 2.75L20 7.35V16.65L12 21.25L4 16.65V7.35L12 2.75Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 15V9.5L14.5 14.5V9"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'golang',
    name: 'Go',
    category: 'High-Concurrency Services',
    floatVariant: 'b',
    delay: '-0.8s',
    desktopPos: 'top-[14%] left-[90%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M3.5 9.5H6.5M2.5 12H5.5M3.5 14.5H6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M12.5 9.25C10.5 9.25 9 10.6 9 12.25C9 13.9 10.4 15.25 12.25 15.25C13.6 15.25 14.5 14.45 14.65 13.25H12.25"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18.25" cy="12.25" r="2.75" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Automation & Data Pipelines',
    floatVariant: 'c',
    delay: '-1.9s',
    desktopPos: 'top-[45%] left-[7%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M12 3.5C9.5 3.5 8.5 4.7 8.5 6.5V8.5H13.5V9.5H6.5C4.7 9.5 3.5 10.7 3.5 13C3.5 15.3 4.7 16.5 6.5 16.5H8V14.2C8 12.6 9.3 11.5 11 11.5H14.5C15.9 11.5 17 10.4 17 9V6.5C17 4.7 15.6 3.5 12 3.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M12 20.5C14.5 20.5 15.5 19.3 15.5 17.5V15.5H10.5V14.5H17.5C19.3 14.5 20.5 13.3 20.5 11C20.5 8.7 19.3 7.5 17.5 7.5H16V9.8C16 11.4 14.7 12.5 13 12.5H9.5C8.1 12.5 7 13.6 7 15V17.5C7 19.3 8.4 20.5 12 20.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="10.25" cy="6" r="0.85" fill="currentColor" />
        <circle cx="13.75" cy="18" r="0.85" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'rust',
    name: 'Rust',
    category: 'Systems & Low-Latency Core',
    floatVariant: 'a',
    delay: '-4.2s',
    desktopPos: 'top-[52%] left-[21%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="7.25" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 2.75V4.75M12 19.25V21.25M2.75 12H4.75M19.25 12H21.25M5.45 5.45L6.85 6.85M17.15 17.15L18.55 18.55M18.55 5.45L17.15 6.85M6.85 17.15L5.45 18.55"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M9.25 15.25V8.75H12.75C14 8.75 14.75 9.45 14.75 10.5C14.75 11.55 14 12.25 12.75 12.25H9.25M12.5 12.25L15 15.25"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'ACID Relational Storage',
    floatVariant: 'b',
    delay: '-2.1s',
    desktopPos: 'top-[49%] left-[78%]',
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
    id: 'redis',
    name: 'Redis',
    category: 'In-Memory Caching & Streams',
    floatVariant: 'c',
    delay: '-3.1s',
    desktopPos: 'top-[44%] left-[92%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M12 4L20 7.75L12 11.5L4 7.75L12 4Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d="M4 12L12 15.75L20 12M4 16.25L12 20L20 16.25"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'kafka',
    name: 'Apache Kafka',
    category: 'Distributed Event Streaming',
    floatVariant: 'a',
    delay: '-1.1s',
    desktopPos: 'top-[84%] left-[10%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <circle cx="9.5" cy="12" r="2.75" stroke="currentColor" strokeWidth="1.65" />
        <circle cx="9.5" cy="4.75" r="1.75" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="9.5" cy="19.25" r="1.75" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.25" cy="7.75" r="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.25" cy="16.25" r="2" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M9.5 6.5V9.25M9.5 14.75V17.5M12 10.6L15.45 8.75M12 13.4L15.45 15.25"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'Containerized Workloads',
    floatVariant: 'b',
    delay: '-3.5s',
    desktopPos: 'top-[87%] left-[29%]',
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
    id: 'kubernetes',
    name: 'Kubernetes',
    category: 'Container Orchestration',
    floatVariant: 'c',
    delay: '-0.5s',
    desktopPos: 'top-[85%] left-[50%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M12 3L19.5 6.8L21 15L15.5 21H8.5L3 15L4.5 6.8L12 3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="2.75" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M12 6V9.25M12 14.75V18M6.8 9L9.6 10.6M14.4 13.4L17.2 15M17.2 9L14.4 10.6M9.6 13.4L6.8 15"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'terraform',
    name: 'Terraform',
    category: 'Infrastructure as Code',
    floatVariant: 'a',
    delay: '-2.8s',
    desktopPos: 'top-[88%] left-[71%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M4 5.5L9.5 8.65V14.75L4 11.6V5.5ZM10.75 9.35L16.25 12.5V18.6L10.75 15.45V9.35ZM10.75 3.25L16.25 6.4V11.25L10.75 8.1V3.25ZM17.5 8.65L20 7.2V13.3L17.5 14.75V8.65Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'graphql',
    name: 'GraphQL',
    category: 'Federated API Gateway',
    floatVariant: 'b',
    delay: '-4.7s',
    desktopPos: 'top-[83%] left-[90%]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <path
          d="M12 3.75L19.15 7.88V16.12L12 20.25L4.85 16.12V7.88L12 3.75Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M12 3.75L19.15 16.12H4.85L12 3.75Z"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="3.75" r="1.25" fill="currentColor" />
        <circle cx="19.15" cy="7.88" r="1.25" fill="currentColor" />
        <circle cx="19.15" cy="16.12" r="1.25" fill="currentColor" />
        <circle cx="12" cy="20.25" r="1.25" fill="currentColor" />
        <circle cx="4.85" cy="16.12" r="1.25" fill="currentColor" />
        <circle cx="4.85" cy="7.88" r="1.25" fill="currentColor" />
      </svg>
    ),
  },
];

function TechNodeButton({
  item,
  isActive,
  onSelect,
}: {
  item: TechItem;
  isActive: boolean;
  onSelect: (item: TechItem | null) => void;
}) {
  const floatClass =
    item.floatVariant === 'a'
      ? 'animate-float-a'
      : item.floatVariant === 'b'
        ? 'animate-float-b'
        : 'animate-float-c';

  return (
    <div className={floatClass} style={{ animationDelay: item.delay }}>
      <button
        type="button"
        onClick={() => onSelect(isActive ? null : item)}
        onMouseEnter={() => onSelect(item)}
        onFocus={() => onSelect(item)}
        aria-label={`${item.name} — ${item.category}`}
        title={item.name}
        className={`group flex flex-col items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-md border transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
          isActive
            ? 'bg-primary text-on-primary border-primary shadow-sm'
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

  const mobileTopItems = TECH_ITEMS.slice(0, 7);
  const mobileBottomItems = TECH_ITEMS.slice(7);

  return (
    <section
      id="tech-stack"
      className="max-w-6xl mx-auto px-lg md:px-2xl py-2xl md:py-3xl border-t border-outline-variant"
    >
      <div
        onMouseLeave={() => setActiveTech(null)}
        className="relative overflow-hidden rounded-md bg-surface-container border border-outline min-h-[420px] md:min-h-[480px] flex flex-col items-center justify-center p-lg md:p-2xl gap-lg md:gap-0"
      >
        {/* Mobile floating icons (top cluster) */}
        <div className="md:hidden flex flex-wrap items-center justify-center gap-md">
          {mobileTopItems.map((item) => (
            <TechNodeButton
              key={item.id}
              item={item}
              isActive={activeTech?.id === item.id}
              onSelect={setActiveTech}
            />
          ))}
        </div>

        {/* Desktop floating icons constellation */}
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          {TECH_ITEMS.map((item) => (
            <div
              key={item.id}
              className={`absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto ${item.desktopPos}`}
            >
              <TechNodeButton
                item={item}
                isActive={activeTech?.id === item.id}
                onSelect={setActiveTech}
              />
            </div>
          ))}
        </div>

        {/* Centered Title */}
        <div className="relative z-10 flex flex-col items-center text-center gap-xs px-xl py-md rounded-md bg-surface-container/90 backdrop-blur-[2px]">
          <h2 className="font-headline text-headline-lg text-on-surface">
            Tech Stack
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant min-h-[20px]">
            {activeTech
              ? `${activeTech.name} · ${activeTech.category}`
              : 'Ekosistem teknologi inti untuk arsitektur enterprise dan cloud-native.'}
          </p>
        </div>

        {/* Mobile floating icons (bottom cluster) */}
        <div className="md:hidden flex flex-wrap items-center justify-center gap-md">
          {mobileBottomItems.map((item) => (
            <TechNodeButton
              key={item.id}
              item={item}
              isActive={activeTech?.id === item.id}
              onSelect={setActiveTech}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
