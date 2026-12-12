import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type PanInfo,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Code2,
  Rocket,
  Trophy,
} from 'lucide-react';
import type { ProfileData, StatItem } from '../types/portfolio';

interface AboutPreviewProps {
  profile: ProfileData;
  stats: StatItem[];
}

function getStatIcon(stat: StatItem) {
  const key = `${stat.id} ${stat.label}`.toLowerCase();
  if (key.includes('hackathon') || key.includes('win')) return Trophy;
  if (key.includes('leetcode') || key.includes('code')) return Code2;
  if (key.includes('user') || key.includes('shloki')) return Rocket;
  return Award;
}

/**
 * Maps each card index to a circular relative slot in [-1, 0, 1, 2]:
 * -1 = left flank, 0 = front prominent, 1 = right-near, 2 = far-right.
 */
function getRelativeSlot(index: number, activeIndex: number, length: number) {
  if (length <= 1) return 0;
  let diff = (index - activeIndex) % length;
  if (diff < 0) diff += length;
  if (diff === length - 1) return -1;
  return diff;
}

function getSlotTransform(slot: number, isCompact: boolean) {
  if (isCompact) {
    if (slot === -1) {
      return { x: -118, y: 10, rotateY: 18, scale: 0.84, opacity: 0.92, zIndex: 20 };
    }
    if (slot === 0) {
      return { x: -12, y: -8, rotateY: 8, scale: 1, opacity: 1, zIndex: 40 };
    }
    if (slot === 1) {
      return { x: 102, y: 6, rotateY: -12, scale: 0.88, opacity: 0.95, zIndex: 30 };
    }
    return { x: 175, y: 16, rotateY: -22, scale: 0.78, opacity: 0.85, zIndex: 10 };
  }

  if (slot === -1) {
    return { x: -196, y: 10, rotateY: 20, scale: 0.86, opacity: 0.94, zIndex: 20 };
  }
  if (slot === 0) {
    return { x: -18, y: -10, rotateY: 8, scale: 1.04, opacity: 1, zIndex: 40 };
  }
  if (slot === 1) {
    return { x: 166, y: 4, rotateY: -14, scale: 0.92, opacity: 0.96, zIndex: 30 };
  }
  return { x: 296, y: 16, rotateY: -22, scale: 0.82, opacity: 0.88, zIndex: 10 };
}

const ORBIT_CX = 310;
const ORBIT_CY = 88;
const ORBIT_RX = 276;
const ORBIT_RY = 56;

export function AboutPreview({ profile, stats }: AboutPreviewProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isCompact, setIsCompact] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const onChange = () => setIsCompact(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Order stats so LeetCode flanks left, 13× Hackathon Wins leads front-center, Shloki Users & Prize Pools fan right
  const orderedStats = useMemo(() => {
    const byId = new Map(stats.map((s) => [s.id, s]));
    const preferredOrder = ['leetcode', 'hackathons', 'users', 'prizes'];
    const ordered: StatItem[] = [];
    for (const id of preferredOrder) {
      const found = byId.get(id);
      if (found) ordered.push(found);
    }
    for (const item of stats) {
      if (!ordered.some((o) => o.id === item.id)) {
        ordered.push(item);
      }
    }
    return ordered;
  }, [stats]);

  const cardCount = orderedStats.length;
  const startIndex = cardCount > 1 ? 1 : 0;

  // Discrete integer step (0..3) — only triggers a React update 3 times across the entire runway!
  const [currentStep, setCurrentStep] = useState(0);
  const activeIndex =
    cardCount > 0 ? (startIndex + currentStep) % cardCount : 0;

  // Direct GPU-bound scroll progress with zero per-frame React state updates
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0.25, 1]);

  // Sphere travels smoothly along the front lower arc (172° -> 8° in SVG space) completely below all card text
  const sphereX = useTransform(scrollYProgress, (p) => {
    const clamped = Math.max(0, Math.min(1, p));
    const rad = ((172 - clamped * 164) * Math.PI) / 180;
    return ORBIT_CX + ORBIT_RX * Math.cos(rad);
  });

  const sphereY = useTransform(scrollYProgress, (p) => {
    const clamped = Math.max(0, Math.min(1, p));
    const rad = ((172 - clamped * 164) * Math.PI) / 180;
    return ORBIT_CY + ORBIT_RY * Math.sin(rad);
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReducedMotion || cardCount <= 1) return;
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextStep = Math.floor(clamped * cardCount);
    setCurrentStep((prev) => (prev === nextStep ? prev : nextStep));
  });

  // Smoothly scroll the sticky runway to the exact step bucket when clicking cards/arrows/dragging
  const scrollToStep = (targetStep: number) => {
    if (cardCount <= 1) return;
    const normalizedStep = ((targetStep % cardCount) + cardCount) % cardCount;

    if (prefersReducedMotion || !sectionRef.current) {
      setCurrentStep(normalizedStep);
      return;
    }

    const section = sectionRef.current;
    const rect = section.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(
      1,
      section.offsetHeight - window.innerHeight
    );

    const targetFraction =
      normalizedStep === 0
        ? 0.04
        : normalizedStep === cardCount - 1
          ? 0.96
          : (normalizedStep + 0.5) / cardCount;

    setCurrentStep(normalizedStep);
    window.scrollTo({
      top: Math.round(sectionTop + targetFraction * scrollableDistance),
      behavior: 'smooth',
    });
  };

  const stepCard = (delta: number) => {
    scrollToStep(currentStep + delta);
  };

  const selectCardByIndex = (cardIdx: number) => {
    const stepForCard = (cardIdx - startIndex + cardCount) % cardCount;
    scrollToStep(stepForCard);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -32) {
      stepCard(1);
    } else if (info.offset.x > 32) {
      stepCard(-1);
    }
  };

  const primaryParagraphs = [
    profile.aboutSummary,
    ...profile.aboutStory.slice(0, 1),
  ];

  const isPinnedRunway = !prefersReducedMotion && cardCount > 1;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-preview-heading"
      className={`relative border-b border-[#E4E4E7] bg-white ${
        isPinnedRunway ? 'h-[235vh]' : 'py-20 sm:py-24'
      }`}
    >
      {/* Sticky Viewport Frame — stays pinned smoothly until all 4 cards finish scrolling */}
      <div
        className={
          isPinnedRunway
            ? 'sticky top-16 flex min-h-[calc(100vh-4rem)] w-full items-center overflow-x-clip py-10 sm:py-12'
            : 'w-full overflow-x-clip'
        }
      >
        <div className="mx-auto w-full max-w-[1200px] px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: High-Contrast Bio + Monochrome Brush Underline + CTA */}
            <div className="lg:col-span-5">
              <div className="inline-block">
                <h2
                  id="about-preview-heading"
                  className="text-4xl font-extrabold tracking-[-0.03em] text-[#0A0A0A] sm:text-[2.75rem]"
                >
                  {profile.aboutHeading}
                </h2>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 14"
                  className="ml-auto mt-1 h-3 w-28 text-[#0A0A0A] sm:w-32"
                  fill="none"
                >
                  <path
                    d="M4 10.5C44 5.5 112 3.5 176 6.5"
                    stroke="currentColor"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="mt-6 space-y-4 text-base font-normal leading-[1.78] text-[#18181B] sm:text-[1.05rem]">
                {primaryParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to="/about"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,0,0,0.12)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#27272A] whitespace-nowrap shrink-0"
                >
                  <span>Read My Story</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                {cardCount > 1 && (
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#0A0A0A] tabular-nums">
                      0{currentStep + 1} / 0{cardCount}
                    </span>
                    <div className="h-[3px] w-24 overflow-hidden rounded-full bg-[#E4E4E7]">
                      <motion.div
                        style={
                          prefersReducedMotion
                            ? undefined
                            : { scaleX: progressScaleX }
                        }
                        className="h-full w-full origin-left bg-[#0A0A0A] will-change-transform"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Silky GPU-Accelerated 3D Orbital Card Carousel */}
            <div className="lg:col-span-7">
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.1}
                onDragEnd={handleDragEnd}
                tabIndex={0}
                role="region"
                aria-label="Scroll-pinned 3D achievement statistics carousel"
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    stepCard(1);
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    stepCard(-1);
                  }
                }}
                className="relative mx-auto flex h-[340px] w-full max-w-[680px] cursor-grab select-none items-center justify-center active:cursor-grabbing [perspective:1100px] focus:outline-none sm:h-[385px]"
              >
                {/* Lightweight CSS Radial Ground Shadow (no expensive blur-2xl filter) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-12 left-1/2 h-24 w-80 -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(10,10,10,0.09)_0%,transparent_72%)]"
                />

                {/* Elliptical Orbital Track positioned cleanly BELOW & BEHIND the cards so it never crosses card text */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 620 175"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-0 mx-auto w-full max-w-[620px] overflow-visible"
                  fill="none"
                >
                  <defs>
                    <linearGradient
                      id="monoOrbitStroke"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#0A0A0A" stopOpacity="0.14" />
                      <stop offset="50%" stopColor="#0A0A0A" stopOpacity="0.45" />
                      <stop
                        offset="100%"
                        stopColor="#0A0A0A"
                        stopOpacity="0.14"
                      />
                    </linearGradient>
                    <radialGradient id="monoSphere" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="35%" stopColor="#52525B" />
                      <stop offset="100%" stopColor="#0A0A0A" />
                    </radialGradient>
                  </defs>

                  <ellipse
                    cx={ORBIT_CX}
                    cy={ORBIT_CY}
                    rx={ORBIT_RX}
                    ry={ORBIT_RY}
                    stroke="url(#monoOrbitStroke)"
                    strokeWidth="1.5"
                  />

                  <motion.circle
                    cx={sphereX}
                    cy={sphereY}
                    r="8.5"
                    fill="url(#monoSphere)"
                  />
                </svg>

                {/* Single 4-Card GPU-Composited Deck (zero duplicate DOM, razor-sharp readable labels) */}
                {orderedStats.map((stat, idx) => {
                  const Icon = getStatIcon(stat);
                  const slot = getRelativeSlot(idx, activeIndex, cardCount);
                  const isActive = slot === 0;
                  const pos = getSlotTransform(slot, isCompact);

                  return (
                    <motion.button
                      key={stat.id}
                      type="button"
                      onClick={() => selectCardByIndex(idx)}
                      aria-pressed={isActive}
                      aria-label={`${stat.value} ${stat.label}`}
                      animate={
                        prefersReducedMotion
                          ? {
                              x: pos.x,
                              y: pos.y,
                              scale: pos.scale,
                              opacity: pos.opacity,
                            }
                          : {
                              x: pos.x,
                              y: pos.y,
                              rotateY: pos.rotateY,
                              scale: pos.scale,
                              opacity: pos.opacity,
                            }
                      }
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 28,
                        mass: 0.65,
                      }}
                      style={{ zIndex: pos.zIndex }}
                      className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-[58%] flex-col items-center justify-center rounded-[24px] px-4 py-6 text-center will-change-transform [backface-visibility:hidden] ${
                        isCompact
                          ? 'h-[206px] w-[162px]'
                          : 'h-[244px] w-[204px] px-5'
                      } ${
                        isActive
                          ? 'border-2 border-[#0A0A0A] bg-white shadow-[0_22px_44px_rgba(0,0,0,0.13),0_5px_0_0_#0A0A0A]'
                          : 'border border-[#D4D4D8] bg-white shadow-[0_12px_26px_rgba(0,0,0,0.06),0_4px_0_0_#D4D4D8] hover:border-[#0A0A0A]/50'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`inline-flex items-center justify-center rounded-xl transition-colors ${
                          isCompact ? 'h-10 w-10' : 'h-12 w-12'
                        } ${
                          isActive
                            ? 'bg-[#0A0A0A] text-white'
                            : 'bg-[#F4F4F5] text-[#0A0A0A]'
                        }`}
                      >
                        <Icon
                          className={isCompact ? 'h-4 w-4' : 'h-5 w-5'}
                          strokeWidth={2}
                        />
                      </span>

                      <p
                        className={`mt-4 font-mono font-extrabold tracking-tight text-[#0A0A0A] tabular-nums ${
                          isActive
                            ? isCompact
                              ? 'text-4xl'
                              : 'text-5xl'
                            : isCompact
                              ? 'text-3xl'
                              : 'text-4xl'
                        }`}
                      >
                        {stat.value}
                      </p>

                      <p
                        className={`mt-2.5 leading-snug ${
                          isActive
                            ? 'text-sm font-bold text-[#0A0A0A]'
                            : 'text-xs font-semibold text-[#27272A] sm:text-[13px]'
                        }`}
                      >
                        {stat.label}
                      </p>
                    </motion.button>
                  );
                })}
              </motion.div>

              {/* Interactive "← Scroll to explore →" Control Bar */}
              <div className="mt-3 flex items-center justify-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D8] bg-white px-3 py-1.5 shadow-[0_6px_18px_rgba(0,0,0,0.06)]">
                  <button
                    type="button"
                    onClick={() => stepCard(-1)}
                    aria-label="Previous achievement card"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#0A0A0A] transition-colors hover:bg-[#F4F4F5]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-2 text-xs font-semibold tracking-tight text-[#0A0A0A]">
                    Scroll to explore
                  </span>
                  <button
                    type="button"
                    onClick={() => stepCard(1)}
                    aria-label="Next achievement card"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#0A0A0A] transition-colors hover:bg-[#F4F4F5]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
