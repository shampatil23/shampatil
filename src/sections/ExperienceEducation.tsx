import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Briefcase, GraduationCap } from 'lucide-react';
import type { EducationItem, ExperienceItem } from '../types/portfolio';
import { SectionHeader } from '../components/common/SectionHeader';

interface ExperienceEducationProps {
  experience: ExperienceItem[];
  education: EducationItem[];
}

interface UnifiedMilestone {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  status?: 'Present' | 'Completed';
  summary: string;
  highlights: string[];
  footerMeta: string[];
  linkUrl?: string;
  linkLabel?: string;
}

interface MilestoneNodeRowProps {
  item: UnifiedMilestone;
  index: number;
  total: number;
  prefersReducedMotion: boolean;
  setMarkerRef: (el: HTMLDivElement | null) => void;
}

function MilestoneNodeRow({
  item,
  index,
  total,
  prefersReducedMotion,
  setMarkerRef,
}: MilestoneNodeRowProps) {
  const rowRef = useRef<HTMLLIElement | null>(null);
  const isLeft = index % 2 === 0;
  const indexLabel = String(index + 1).padStart(2, '0');

  // Per-station scroll progress: loads & swings this stage out of 3D depth directly locked to scroll (zero spring lag)
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 92%', 'start 54%'],
  });

  const cardY = useTransform(scrollYProgress, [0, 1], [38, 0]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [0.93, 1]);
  const cardRotateX = useTransform(scrollYProgress, [0, 1], [9, 0]);
  const cardRotateY = useTransform(
    scrollYProgress,
    [0, 1],
    [isLeft ? 12 : -12, 0]
  );
  const cardOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.2, 0.82, 1]);

  // Station node illuminates (solid black core scales in) as scroll arrives at this stage
  const nodeFillOpacity = useTransform(scrollYProgress, [0.25, 0.75], [0, 1]);
  const nodeScale = useTransform(scrollYProgress, [0.2, 0.75, 1], [0.84, 1.06, 1]);
  const stemScaleX = useTransform(scrollYProgress, [0.3, 0.85], [0, 1]);

  return (
    <li
      ref={rowRef}
      className="relative grid grid-cols-[2.75rem_1fr] items-start gap-4 lg:grid-cols-[1fr_7.5rem_1fr] lg:items-center lg:gap-0"
    >
      {/* Left Desktop Card Slot (even indices) */}
      <div
        className={`hidden lg:block ${
          isLeft ? 'pr-4' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!isLeft}
      >
        {isLeft && (
          <motion.article
            style={
              prefersReducedMotion
                ? undefined
                : {
                    transformPerspective: 1150,
                    transformOrigin: 'right center',
                    y: cardY,
                    scale: cardScale,
                    rotateX: cardRotateX,
                    rotateY: cardRotateY,
                    opacity: cardOpacity,
                  }
            }
            className="group relative rounded-2xl border border-[#E4E4E7] bg-white p-6 shadow-[0_14px_38px_rgba(0,0,0,0.05)] transition-[border-color,box-shadow] duration-300 hover:border-[#0A0A0A]/45 hover:shadow-[0_20px_48px_rgba(0,0,0,0.09)] will-change-transform"
          >
            <MilestoneCardBody item={item} indexLabel={indexLabel} total={total} />
          </motion.article>
        )}
      </div>

      {/* Center / Mobile-Left Waypoint Node on the 3D Winding Path */}
      <div className="relative z-20 flex flex-col items-center justify-center pt-5 lg:pt-0">
        {/* Horizontal connector stem linking node to the active card on desktop */}
        <motion.span
          aria-hidden="true"
          style={
            prefersReducedMotion
              ? undefined
              : {
                  scaleX: stemScaleX,
                  transformOrigin: isLeft ? 'right center' : 'left center',
                }
          }
          className={`pointer-events-none hidden lg:block absolute top-1/2 h-px w-10 -translate-y-1/2 bg-[#0A0A0A]/35 ${
            isLeft ? 'right-[calc(50%+1.35rem)]' : 'left-[calc(50%+1.35rem)]'
          }`}
        />

        {/* Measured Waypoint Station Anchor */}
        <motion.div
          ref={setMarkerRef}
          style={prefersReducedMotion ? undefined : { scale: nodeScale }}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#D4D4D8] bg-white shadow-[0_6px_18px_rgba(0,0,0,0.08)]"
        >
          {/* Hollow state index */}
          <span className="font-mono text-xs font-bold tabular-nums text-[#71717A]">
            {indexLabel}
          </span>

          {/* Illuminated 3D obsidian state as path reaches this station */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: nodeFillOpacity }
            }
            className="absolute inset-0 flex items-center justify-center rounded-full bg-[radial-gradient(circle_at_32%_28%,#52525B_0%,#18181B_45%,#0A0A0A_100%)] text-white shadow-[0_8px_22px_rgba(0,0,0,0.26),inset_0_1px_3px_rgba(255,255,255,0.28)]"
          >
            <span className="font-mono text-xs font-bold tabular-nums text-white">
              {indexLabel}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Right Desktop Card Slot (odd indices) + Mobile Card Slot (all indices) */}
      <div className={`${isLeft ? 'lg:hidden' : 'lg:block lg:pl-4'}`}>
        <motion.article
          style={
            prefersReducedMotion
              ? undefined
              : {
                  transformPerspective: 1150,
                  transformOrigin: 'left center',
                  y: cardY,
                  scale: cardScale,
                  rotateX: cardRotateX,
                  rotateY: isLeft ? 0 : cardRotateY,
                  opacity: cardOpacity,
                }
          }
          className="group relative rounded-2xl border border-[#E4E4E7] bg-white p-5 shadow-[0_14px_38px_rgba(0,0,0,0.05)] transition-[border-color,box-shadow] duration-300 hover:border-[#0A0A0A]/45 hover:shadow-[0_20px_48px_rgba(0,0,0,0.09)] will-change-transform sm:p-6"
        >
          <MilestoneCardBody item={item} indexLabel={indexLabel} total={total} />
        </motion.article>
      </div>
    </li>
  );
}

function MilestoneCardBody({
  item,
  indexLabel,
  total,
}: {
  item: UnifiedMilestone;
  indexLabel: string;
  total: number;
}) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-2.5">
          <span className="font-mono text-[11px] font-semibold tabular-nums text-[#71717A]">
            {indexLabel} / {String(total).padStart(2, '0')}
          </span>
          {item.status === 'Present' && (
            <>
              <span aria-hidden="true" className="text-[#D4D4D8]">
                ·
              </span>
              <span className="text-[11px] font-semibold text-[#0A0A0A]">
                Current
              </span>
            </>
          )}
        </div>

        <span className="font-mono text-xs tabular-nums text-[#71717A] whitespace-nowrap shrink-0">
          {item.period}
        </span>
      </div>

      <h3 className="mt-2 text-lg font-bold tracking-tight text-[#0A0A0A] sm:text-xl">
        {item.title}
      </h3>

      <p className="mt-1 text-xs font-medium text-[#52525B] sm:text-sm">
        {item.subtitle}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-[#3F3F46]">
        {item.summary}
      </p>

      {item.highlights.length > 0 && (
        <ul className="mt-3 space-y-1.5 border-t border-[#F4F4F5] pt-3">
          {item.highlights.slice(0, 2).map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-xs leading-relaxed text-[#52525B]"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#0A0A0A]"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}

      {(item.footerMeta.length > 0 || item.linkUrl) && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E7] pt-3.5">
          {item.footerMeta.length > 0 && (
            <p className="text-xs font-medium text-[#71717A]">
              {item.footerMeta.join(' · ')}
            </p>
          )}

          {item.linkUrl && (
            <a
              href={item.linkUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A0A0A] transition-colors hover:text-[#3F3F46] whitespace-nowrap shrink-0"
            >
              <span>{item.linkLabel || 'Visit'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </>
  );
}

function WindingPathTimeline({
  items,
  prefersReducedMotion,
}: {
  items: UnifiedMilestone[];
  prefersReducedMotion: boolean;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const markerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activePathRef = useRef<SVGPathElement | null>(null);
  const beaconRef = useRef<HTMLDivElement | null>(null);
  const totalLengthRef = useRef<number>(0);
  const lastBeaconProgressRef = useRef<number>(-1);

  const [svgGeometry, setSvgGeometry] = useState<{
    width: number;
    height: number;
    d: string;
  }>({ width: 1000, height: 600, d: '' });

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 72%', 'end 62%'],
  });

  const smoothPathProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.3,
  });

  // Measure real station node positions to generate a pixel-accurate 3D S-curve winding path
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const computePath = () => {
      const trackRect = track.getBoundingClientRect();
      if (trackRect.width <= 0 || trackRect.height <= 0) return;

      const points: { x: number; y: number }[] = [];
      for (let i = 0; i < items.length; i++) {
        const node = markerRefs.current[i];
        if (!node) continue;
        const r = node.getBoundingClientRect();
        points.push({
          x: r.left - trackRect.left + r.width / 2,
          y: r.top - trackRect.top + r.height / 2,
        });
      }

      if (points.length === 0) return;

      const isDesktop = trackRect.width >= 960;
      const sway = isDesktop ? 34 : 0;

      // Start slightly above first station and end cleanly below last station
      const first = points[0];
      const last = points[points.length - 1];
      let d = `M ${first.x.toFixed(1)} ${Math.max(0, first.y - 28).toFixed(1)} L ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;

      for (let i = 0; i < points.length - 1; i++) {
        const p1 = points[i];
        const p2 = points[i + 1];
        const dy = p2.y - p1.y;
        const dir = i % 2 === 0 ? 1 : -1;
        const cx1 = p1.x + dir * sway;
        const cy1 = p1.y + dy * 0.36;
        const cx2 = p2.x - dir * sway;
        const cy2 = p2.y - dy * 0.36;
        d += ` C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
      }

      d += ` L ${last.x.toFixed(1)} ${Math.min(trackRect.height, last.y + 32).toFixed(1)}`;

      setSvgGeometry({
        width: trackRect.width,
        height: trackRect.height,
        d,
      });
    };

    computePath();
    const raf = requestAnimationFrame(computePath);
    const observer = new ResizeObserver(computePath);
    observer.observe(track);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [items]);

  // Glide the 3D obsidian beacon orb along the cached SVG path tip (pure DOM transform, zero per-frame getTotalLength())
  useMotionValueEvent(smoothPathProgress, 'change', (latest) => {
    const pathEl = activePathRef.current;
    const beaconEl = beaconRef.current;
    const totalLength = totalLengthRef.current;
    if (!pathEl || !beaconEl || !totalLength) return;
    const clamped = Math.max(0, Math.min(1, latest));
    if (Math.abs(clamped - lastBeaconProgressRef.current) < 0.001) return;
    lastBeaconProgressRef.current = clamped;
    const pt = pathEl.getPointAtLength(clamped * totalLength);
    beaconEl.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0)`;
    beaconEl.style.opacity = clamped > 0.01 ? '1' : '0';
  });

  // Cache SVG path total length once per geometry update and sync initial beacon position
  useEffect(() => {
    const pathEl = activePathRef.current;
    const beaconEl = beaconRef.current;
    if (!pathEl || !beaconEl || !svgGeometry.d) return;
    const totalLength = pathEl.getTotalLength();
    totalLengthRef.current = Number.isFinite(totalLength) ? totalLength : 0;
    if (!totalLengthRef.current) return;
    const current = prefersReducedMotion ? 1 : smoothPathProgress.get();
    const clamped = Math.max(0, Math.min(1, current));
    lastBeaconProgressRef.current = clamped;
    const pt = pathEl.getPointAtLength(clamped * totalLengthRef.current);
    beaconEl.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0)`;
    beaconEl.style.opacity = prefersReducedMotion || clamped > 0.01 ? '1' : '0';
  }, [svgGeometry, prefersReducedMotion, smoothPathProgress]);

  return (
    <div ref={trackRef} className="relative mt-10 py-4 sm:mt-12">
      {/* Winding SVG Career Path (Blueprint Ghost Track + Scroll-Drawn Obsidian Ink Path) */}
      {svgGeometry.d && (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${Math.max(svgGeometry.width, 1)} ${Math.max(svgGeometry.height, 1)}`}
          className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
          fill="none"
        >
          {/* Upcoming Dashed Blueprint Path */}
          <path
            d={svgGeometry.d}
            stroke="#D4D4D8"
            strokeWidth="2"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />

          {/* Soft Depth Halo underneath active path */}
          <motion.path
            d={svgGeometry.d}
            stroke="#0A0A0A"
            strokeOpacity="0.1"
            strokeWidth="8"
            strokeLinecap="round"
            style={
              prefersReducedMotion
                ? undefined
                : { pathLength: smoothPathProgress }
            }
          />

          {/* Live Scroll-Drawn Obsidian Path */}
          <motion.path
            ref={activePathRef}
            d={svgGeometry.d}
            stroke="#0A0A0A"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={
              prefersReducedMotion
                ? undefined
                : { pathLength: smoothPathProgress }
            }
          />
        </svg>
      )}

      {/* Gliding 3D Obsidian Path Beacon (rides right at the leading edge of the drawn path) */}
      {!prefersReducedMotion && svgGeometry.d && (
        <div
          ref={beaconRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-30 -ml-2.5 -mt-2.5 h-5 w-5 rounded-full border-2 border-white bg-[radial-gradient(circle_at_35%_30%,#71717A_0%,#0A0A0A_78%)] opacity-0 shadow-[0_6px_18px_rgba(0,0,0,0.38)] will-change-transform"
        />
      )}

      {/* Alternating 3D Milestone Stations */}
      <ol className="relative z-20 space-y-8 sm:space-y-12 lg:space-y-14">
        {items.map((item, idx) => (
          <MilestoneNodeRow
            key={item.id}
            item={item}
            index={idx}
            total={items.length}
            prefersReducedMotion={prefersReducedMotion}
            setMarkerRef={(el) => {
              markerRefs.current[idx] = el;
            }}
          />
        ))}
      </ol>
    </div>
  );
}

export function ExperienceEducation({
  experience,
  education,
}: ExperienceEducationProps) {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>(
    'experience'
  );
  const prefersReducedMotion = Boolean(useReducedMotion());

  const experienceMilestones = useMemo<UnifiedMilestone[]>(
    () =>
      experience.map((item) => ({
        id: item.id,
        title: item.role,
        subtitle: [item.organization, item.employmentType, item.location]
          .filter(Boolean)
          .join(' · '),
        period: item.period || '',
        status: item.status,
        summary: item.summary,
        highlights: item.highlights,
        footerMeta: item.skills || [],
        linkUrl: item.linkUrl,
        linkLabel: item.linkLabel,
      })),
    [experience]
  );

  const educationMilestones = useMemo<UnifiedMilestone[]>(
    () =>
      education.map((edu) => ({
        id: edu.id,
        title: edu.degree,
        subtitle: [edu.institution, edu.affiliation].filter(Boolean).join(' · '),
        period: edu.credential,
        summary: edu.details || '',
        highlights: [],
        footerMeta: [],
      })),
    [education]
  );

  const visibleMilestones =
    activeTab === 'experience' ? experienceMilestones : educationMilestones;

  return (
    <section
      aria-labelledby="experience-education-heading"
      className="relative border-b border-[#E4E4E7] bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <SectionHeader
          label="Career & Academic Path"
          heading={
            activeTab === 'experience'
              ? 'Experience Timeline'
              : 'Education Timeline'
          }
          description={
            activeTab === 'experience'
              ? 'Scroll along the path to trace each stage — from internship foundations to freelance delivery, campus engineering leadership, and founding Shloki.in.'
              : 'Formal computer engineering education and technical foundations across degree and diploma programs.'
          }
          action={
            /* Segmented Monochrome Tab Switcher (Experience default | Education) */
            <div
              role="tablist"
              aria-label="Switch between Experience and Education timeline"
              className="inline-flex items-center gap-1 rounded-xl border border-[#E4E4E7] bg-white p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'experience'}
                onClick={() => setActiveTab('experience')}
                className={`relative inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                  activeTab === 'experience'
                    ? 'bg-[#0A0A0A] text-white'
                    : 'text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#0A0A0A]'
                }`}
              >
                <Briefcase className="h-3.5 w-3.5" />
                <span>Experience</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    activeTab === 'experience'
                      ? 'text-white/75'
                      : 'text-[#71717A]'
                  }`}
                >
                  {String(experience.length).padStart(2, '0')}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'education'}
                onClick={() => setActiveTab('education')}
                className={`relative inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                  activeTab === 'education'
                    ? 'bg-[#0A0A0A] text-white'
                    : 'text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#0A0A0A]'
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Education</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    activeTab === 'education'
                      ? 'text-white/75'
                      : 'text-[#71717A]'
                  }`}
                >
                  {String(education.length).padStart(2, '0')}
                </span>
              </button>
            </div>
          }
        />

        {/* Animated 3D Path Timeline (re-mounts cleanly on tab switch to recalculate path geometry) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <WindingPathTimeline
              items={visibleMilestones}
              prefersReducedMotion={prefersReducedMotion}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
