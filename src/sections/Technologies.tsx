import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { TechnologyCategory } from '../types/portfolio';
import { TechIcon } from '../components/common/TechIcon';

interface TechnologiesProps {
  categories: TechnologyCategory[];
}

interface OrbitPlanet {
  key: string;
  name: string;
  symbol: string;
  ringIndex: number;
  basePhase: number;
}

const RING_RATIOS = [0.38, 0.7, 1.0] as const;
const RING_SPEEDS = [0.42, -0.26, 0.17] as const;
const RING_SCROLL_FACTORS = [2.4, -1.65, 1.15] as const;

export function Technologies({ categories }: TechnologiesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const prefersReducedMotion = Boolean(useReducedMotion());

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const planetRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isHoveredRef = useRef(false);
  const [stageSize, setStageSize] = useState({ width: 920, height: 520 });

  const categoryTabs = useMemo(
    () => ['All', ...categories.map((group) => group.category)],
    [categories]
  );

  // Deduplicate technologies when showing "All" so every planet icon is distinct
  const visibleItems = useMemo(() => {
    const raw = categories.flatMap((group) =>
      selectedCategory === 'All' || selectedCategory === group.category
        ? group.items
        : []
    );
    const seen = new Set<string>();
    const unique: { name: string; symbol: string }[] = [];
    for (const item of raw) {
      const normalized = item.name.toLowerCase();
      if (!seen.has(normalized)) {
        seen.add(normalized);
        unique.push(item);
      }
    }
    return unique;
  }, [categories, selectedCategory]);

  // Assign icons across 1, 2, or 3 concentric orbital rings depending on count
  const { planets, activeRingIndices } = useMemo(() => {
    const count = visibleItems.length;
    const assigned: OrbitPlanet[] = [];

    if (count <= 7) {
      visibleItems.forEach((item, idx) => {
        assigned.push({
          key: `${selectedCategory}-${item.name}`,
          name: item.name,
          symbol: item.symbol,
          ringIndex: 1,
          basePhase: (idx / Math.max(count, 1)) * Math.PI * 2,
        });
      });
      return { planets: assigned, activeRingIndices: [1] };
    }

    if (count <= 14) {
      const innerCount = Math.floor(count * 0.42);
      const middleCount = count - innerCount;
      visibleItems.forEach((item, idx) => {
        const isInner = idx < innerCount;
        const ringIndex = isInner ? 0 : 1;
        const ringIdx = isInner ? idx : idx - innerCount;
        const ringTotal = isInner ? innerCount : middleCount;
        assigned.push({
          key: `${selectedCategory}-${item.name}`,
          name: item.name,
          symbol: item.symbol,
          ringIndex,
          basePhase:
            (ringIdx / Math.max(ringTotal, 1)) * Math.PI * 2 +
            (isInner ? 0.25 : 0),
        });
      });
      return { planets: assigned, activeRingIndices: [0, 1] };
    }

    const innerCount = Math.min(8, Math.round(count * 0.22));
    const middleCount = Math.min(13, Math.round(count * 0.36));
    const outerCount = count - innerCount - middleCount;

    visibleItems.forEach((item, idx) => {
      let ringIndex = 2;
      let ringIdx = idx - innerCount - middleCount;
      let ringTotal = outerCount;

      if (idx < innerCount) {
        ringIndex = 0;
        ringIdx = idx;
        ringTotal = innerCount;
      } else if (idx < innerCount + middleCount) {
        ringIndex = 1;
        ringIdx = idx - innerCount;
        ringTotal = middleCount;
      }

      assigned.push({
        key: `${selectedCategory}-${item.name}`,
        name: item.name,
        symbol: item.symbol,
        ringIndex,
        basePhase:
          (ringIdx / Math.max(ringTotal, 1)) * Math.PI * 2 +
          ringIndex * 0.45,
      });
    });

    return { planets: assigned, activeRingIndices: [0, 1, 2] };
  }, [visibleItems, selectedCategory]);

  // Keep ellipse dimensions proportional to viewport width/height without overflow
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateSize = () => {
      const rect = stage.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const maxRx = Math.max(120, Math.min(stageSize.width * 0.43, 420));
  const maxRy = Math.max(66, Math.min(stageSize.height * 0.35, 175));

  // 60/120fps GPU-only planetary orbit loop — automatically paused when off-screen (zero CPU/layout cost while scrolling other sections)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let rafId = 0;
    let isRunning = false;
    let isVisible = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let smoothedScrollProgress = 0;
    let smoothedReveal = prefersReducedMotion ? 1 : 0.45;
    let cachedVh = window.innerHeight || 800;

    const onResize = () => {
      cachedVh = window.innerHeight || 800;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const getSectionScrollState = () => {
      const rect = section.getBoundingClientRect();
      const totalTravel = cachedVh + rect.height;
      const rawProgress = totalTravel > 0 ? (cachedVh - rect.top) / totalTravel : 0;
      const progress = Math.max(0, Math.min(1, rawProgress));
      const reveal = Math.max(0.28, Math.min(1, (cachedVh - rect.top + 80) / (cachedVh * 0.65)));
      return { progress, reveal };
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const { progress, reveal } = getSectionScrollState();
      smoothedScrollProgress += (progress - smoothedScrollProgress) * 0.12;
      smoothedReveal += (reveal - smoothedReveal) * 0.12;

      if (!prefersReducedMotion) {
        const speedMultiplier = isHoveredRef.current ? 0.3 : 1;
        elapsed += dt * speedMultiplier;
      }

      const expand = prefersReducedMotion ? 1 : smoothedReveal;

      for (let i = 0; i < planets.length; i++) {
        const el = planetRefs.current[i];
        if (!el) continue;

        const planet = planets[i];
        const ringRatio = RING_RATIOS[planet.ringIndex] ?? 1;
        const speed = RING_SPEEDS[planet.ringIndex] ?? 0.2;
        const scrollFactor = RING_SCROLL_FACTORS[planet.ringIndex] ?? 1.4;

        const rx = maxRx * ringRatio * expand;
        const ry = maxRy * ringRatio * expand;

        const angle =
          planet.basePhase +
          elapsed * speed +
          smoothedScrollProgress * Math.PI * scrollFactor;

        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);

        const x = cosA * rx;
        const y = sinA * ry;

        // Depth cue: sinA = -1 is far behind Sun, sinA = +1 is closest in front of Sun
        const depthNorm = (sinA + 1) * 0.5;
        const depthScale = (0.76 + depthNorm * 0.34) * (0.85 + expand * 0.15);
        const depthOpacity = (0.48 + depthNorm * 0.52) * Math.min(1, expand * 1.15);
        const zIndex = sinA >= 0 ? 30 + Math.round(depthNorm * 10) : 10 + Math.round(depthNorm * 8);

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${depthScale.toFixed(3)})`;
        el.style.opacity = depthOpacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }

      if (!prefersReducedMotion && isVisible) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        isRunning = false;
      }
    };

    const startLoop = () => {
      if (isRunning) return;
      isRunning = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      isRunning = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    // Position icons once immediately so there is never an unpositioned flash
    renderFrame(performance.now());

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !prefersReducedMotion) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: '240px 0px' }
    );

    visibilityObserver.observe(section);

    return () => {
      stopLoop();
      visibilityObserver.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [planets, maxRx, maxRy, prefersReducedMotion]);

  const cx = stageSize.width / 2;
  const cy = stageSize.height / 2;

  return (
    <section
      ref={sectionRef}
      aria-label="Technology Orbit"
      className="relative overflow-hidden border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-8 flex flex-col gap-5">
          <h2 className="text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl">
            Technologies I Work With
          </h2>

          {/* Clean Monochrome Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter orbiting technologies by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E4E4E7] bg-white p-1"
          >
            {categoryTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={selectedCategory === tab}
                onClick={() => setSelectedCategory(tab)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === tab
                    ? 'bg-[#0A0A0A] text-white'
                    : 'text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#0A0A0A]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Sun & Orbiting Planets Technology Stage — Pure Icons Only */}
        <motion.div
          ref={stageRef}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          className="relative mx-auto mt-6 flex h-[380px] w-full max-w-[1000px] items-center justify-center sm:h-[480px] lg:h-[540px]"
        >
          {/* Subtle Ambient Radial Ground Glow under the Solar System */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,10,0.06)_0%,transparent_62%)]"
          />

          {/* 3D Tilted Elliptical Orbital Tracks */}
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${Math.max(stageSize.width, 1)} ${Math.max(stageSize.height, 1)}`}
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            fill="none"
          >
            {RING_RATIOS.map((ratio, idx) => {
              const isActiveRing = activeRingIndices.includes(idx);
              return (
                <ellipse
                  key={ratio}
                  cx={cx}
                  cy={cy}
                  rx={maxRx * ratio}
                  ry={maxRy * ratio}
                  stroke="#0A0A0A"
                  strokeOpacity={isActiveRing ? 0.16 : 0.06}
                  strokeWidth={idx === 1 ? '1.35' : '1.1'}
                  strokeDasharray={idx === 2 ? '5 6' : undefined}
                />
              );
            })}
          </svg>

          {/* Central 3D Monochrome Sun Core (z-20 so back planets pass behind and front planets sweep in front) */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-20 flex items-center justify-center"
          >
            {/* Outer Corona Ring */}
            <div className="absolute h-28 w-28 rounded-full border border-[#0A0A0A]/12 sm:h-36 sm:w-36" />
            <div className="absolute h-22 w-22 rounded-full border border-[#0A0A0A]/20 sm:h-28 sm:w-28" />

            {/* Sculpted 3D Obsidian Sphere Core */}
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[radial-gradient(circle_at_32%_28%,#71717A_0%,#18181B_42%,#0A0A0A_100%)] text-white shadow-[0_18px_45px_rgba(0,0,0,0.28),inset_0_2px_6px_rgba(255,255,255,0.28)] sm:h-20 sm:w-20">
              <svg
                viewBox="0 0 24 24"
                className="h-7 w-7 text-white sm:h-8 sm:w-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="8 7 3.5 12 8 17" />
                <polyline points="16 7 20.5 12 16 17" />
                <line x1="14" y1="5.5" x2="10" y2="18.5" />
              </svg>
            </div>
          </div>

          {/* Orbiting Technology Planet Icons (Icons Only — Zero Text Inside Orbit) */}
          {planets.map((planet, idx) => (
            <div
              key={planet.key}
              ref={(node) => {
                planetRefs.current[idx] = node;
              }}
              title={planet.name}
              aria-label={planet.name}
              className="group absolute left-1/2 top-1/2 -ml-6 -mt-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4D4D8] bg-white text-[#0A0A0A] shadow-[0_8px_22px_rgba(0,0,0,0.09)] transition-colors duration-200 will-change-transform hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white sm:-ml-7 sm:-mt-7 sm:h-14 sm:w-14"
            >
              <TechIcon
                name={planet.name}
                symbol={planet.symbol}
                className="h-5 w-5 sm:h-6 sm:w-6"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
