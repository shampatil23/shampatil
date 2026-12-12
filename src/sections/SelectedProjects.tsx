import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { MediaImage } from '../components/common/MediaImage';

interface SelectedProjectsProps {
  projects: ProjectItem[];
}

interface CoverflowCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  stageWidth: number;
  activeIndex: number;
  prefersReducedMotion: boolean;
  onFocusCard: (index: number) => void;
}

function CoverflowProjectCard({
  project,
  index,
  total,
  scrollYProgress,
  stageWidth,
  activeIndex,
  prefersReducedMotion,
  onFocusCard,
}: CoverflowCardProps) {
  const isActive = activeIndex === index;
  // Build smooth coverflow keyframes for every discrete stop k = 0..total-1
  const count = Math.max(total, 2);
  const stops = Array.from({ length: count }, (_, k) => k / (count - 1));

  const baseSpread = Math.max(205, Math.min(stageWidth * 0.31, 350));

  const xValues = stops.map((_, k) => {
    const d = index - k;
    if (d === 0) return 0;
    const sign = Math.sign(d);
    const abs = Math.abs(d);
    if (abs === 1) return sign * baseSpread;
    if (abs === 2) return sign * (baseSpread * 1.68);
    return sign * (baseSpread * 2.15);
  });

  const yValues = stops.map((_, k) => {
    const abs = Math.abs(index - k);
    if (abs === 0) return 0;
    if (abs === 1) return 18;
    if (abs === 2) return 34;
    return 48;
  });

  const rotateYValues = stops.map((_, k) => {
    const d = index - k;
    if (d === 0) return 0;
    const sign = Math.sign(d);
    const abs = Math.abs(d);
    if (abs === 1) return -sign * 34;
    if (abs === 2) return -sign * 46;
    return -sign * 54;
  });

  const scaleValues = stops.map((_, k) => {
    const abs = Math.abs(index - k);
    if (abs === 0) return 1;
    if (abs === 1) return 0.83;
    if (abs === 2) return 0.67;
    return 0.54;
  });

  const opacityValues = stops.map((_, k) => {
    const abs = Math.abs(index - k);
    if (abs === 0) return 1;
    if (abs === 1) return 0.74;
    if (abs === 2) return 0.32;
    return 0.08;
  });

  const x = useTransform(scrollYProgress, stops, xValues);
  const y = useTransform(scrollYProgress, stops, yValues);
  const baseRotateY = useTransform(scrollYProgress, stops, rotateYValues);
  const scale = useTransform(scrollYProgress, stops, scaleValues);
  const opacity = useTransform(scrollYProgress, stops, opacityValues);

  // Subtle interactive 3D pointer tilt on the active spotlight card (GPU only, zero React setState)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothTiltX = useSpring(pointerX, { stiffness: 260, damping: 24 });
  const smoothTiltY = useSpring(pointerY, { stiffness: 260, damping: 24 });

  const combinedRotateY = useTransform(
    [baseRotateY, smoothTiltY],
    ([ry, tilt]: number[]) => ry + (isActive ? tilt : 0)
  );
  const activeRotateX = useTransform(smoothTiltX, (tilt) =>
    isActive ? tilt : 0
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isActive || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerY.set(nx * 9);
    pointerX.set(-ny * 7);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const zIndex = isActive ? 30 : 20 - Math.abs(index - activeIndex);
  const indexLabel = String(index + 1).padStart(2, '0');
  const totalLabel = String(total).padStart(2, '0');
  const shortTitle = project.name.split('–')[0].trim();

  return (
    <motion.article
      style={
        prefersReducedMotion
          ? { zIndex }
          : {
              transformPerspective: 1200,
              x,
              y,
              scale,
              rotateY: combinedRotateY,
              rotateX: activeRotateX,
              opacity,
              zIndex,
            }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`absolute left-1/2 top-1/2 -ml-[148px] -mt-[205px] flex h-[410px] w-[296px] flex-col overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300 will-change-transform sm:-ml-[180px] sm:-mt-[210px] sm:h-[420px] sm:w-[360px] lg:-ml-[202px] lg:-mt-[212px] lg:h-[424px] lg:w-[404px] ${
        isActive
          ? 'border-[#0A0A0A] shadow-[0_26px_65px_rgba(0,0,0,0.16)]'
          : 'border-[#D4D4D8] shadow-[0_14px_34px_rgba(0,0,0,0.08)] hover:border-[#71717A]'
      }`}
    >
      {/* Clickable focus overlay on side cards so clicking a neighboring card smoothly glides it to center */}
      {!isActive && (
        <button
          type="button"
          onClick={() => onFocusCard(index)}
          aria-label={`Focus project ${project.name}`}
          className="absolute inset-0 z-40 cursor-pointer bg-white/10 transition-colors hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
        />
      )}

      {/* Fixed-Height Framed Project Thumbnail (never stretched by vertical photos) */}
      <Link
        to={`/projects/${project.slug}`}
        tabIndex={isActive ? 0 : -1}
        className="group relative block h-[176px] w-full shrink-0 overflow-hidden border-b border-[#E4E4E7] bg-[#F4F4F5] sm:h-[190px]"
      >
        <MediaImage
          media={project.coverMedia}
          className="h-full w-full"
          imgClassName={`object-cover object-top ${
            isActive
              ? 'group-hover:scale-[1.03]'
              : 'grayscale-[30%] opacity-90'
          } transition-all duration-500`}
          transform={{ width: 960, height: 540, crop: 'fill' }}
        />

        {/* Crisp corner folio index */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-white/95 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#0A0A0A] shadow-sm">
          {indexLabel} / {totalLabel}
        </span>
      </Link>

      {/* Compact Editorial Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#71717A]">
            <span className="truncate">{project.category}</span>
            {project.period && (
              <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
                {project.period.split('–')[0].trim()}
              </span>
            )}
          </div>

          <h3 className="mt-1.5 text-[17px] font-bold tracking-tight text-[#0A0A0A] line-clamp-1 sm:text-lg">
            <Link
              to={`/projects/${project.slug}`}
              tabIndex={isActive ? 0 : -1}
              className="transition-colors hover:text-[#3F3F46]"
            >
              {shortTitle}
            </Link>
          </h3>

          <p className="mt-1.5 text-xs leading-relaxed text-[#3F3F46] line-clamp-2 sm:text-[13px]">
            {project.shortDescription}
          </p>

          {project.techStack.length > 0 && (
            <p className="mt-2.5 truncate border-t border-[#F4F4F5] pt-2.5 text-[11px] font-medium text-[#71717A]">
              {project.techStack.slice(0, 4).join(' · ')}
            </p>
          )}
        </div>

        {/* Crisp Footer Controls */}
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#E4E4E7] pt-3">
          <Link
            to={`/projects/${project.slug}`}
            tabIndex={isActive ? 0 : -1}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#27272A] whitespace-nowrap shrink-0"
          >
            <span>Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <div className="flex items-center gap-3 text-xs font-semibold text-[#52525B]">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                tabIndex={isActive ? 0 : -1}
                className="inline-flex min-h-[36px] items-center gap-1 transition-colors hover:text-[#0A0A0A] whitespace-nowrap shrink-0"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                tabIndex={isActive ? 0 : -1}
                className="inline-flex min-h-[36px] items-center gap-1 transition-colors hover:text-[#0A0A0A] whitespace-nowrap shrink-0"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function SelectedProjects({ projects }: SelectedProjectsProps) {
  const featured = projects.filter((project) => project.featured).slice(0, 4);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const runwayRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageWidth, setStageWidth] = useState(1120);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  // Update activeIndex ONLY when the rounded discrete project changes (max 3 updates total)
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (featured.length <= 1) return;
    const next = Math.max(
      0,
      Math.min(featured.length - 1, Math.round(latest * (featured.length - 1)))
    );
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const update = () => {
      const w = stage.getBoundingClientRect().width;
      if (w > 0) setStageWidth(w);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const scrollToProject = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(featured.length - 1, targetIndex));
    if (prefersReducedMotion) {
      setActiveIndex(clamped);
      return;
    }
    const section = runwayRef.current;
    if (!section || featured.length <= 1) return;
    const rect = section.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const targetY = sectionTop + (clamped / (featured.length - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  if (featured.length === 0) return null;

  return (
    <section
      ref={runwayRef}
      aria-labelledby="selected-projects-heading"
      className={`relative border-b border-[#E4E4E7] bg-white ${
        prefersReducedMotion ? 'py-20' : 'h-[245vh]'
      }`}
    >
      <div
        className={`${
          prefersReducedMotion
            ? ''
            : 'sticky top-16 flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-x-clip py-8 sm:py-10'
        }`}
      >
        <div className="mx-auto w-full max-w-[1200px] px-6">
          {/* Compact Editorial Header Row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#71717A] uppercase">
                Selected Projects
              </p>
              <h2
                id="selected-projects-heading"
                className="mt-1.5 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl"
              >
                Things I&apos;ve Built
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-xl border border-[#D4D4D8] bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#F4F4F5] whitespace-nowrap shrink-0 sm:self-auto sm:text-sm"
            >
              <span>Explore All Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Compact 3D Coverflow Stage — Multiple Angled Cards Visible in Depth */}
          {prefersReducedMotion ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((project, index) => (
                <div
                  key={project.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white"
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    className="block h-44 w-full overflow-hidden border-b border-[#E4E4E7]"
                  >
                    <MediaImage
                      media={project.coverMedia}
                      className="h-full w-full"
                      imgClassName="object-cover object-top"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="font-mono text-[11px] font-semibold text-[#71717A]">
                      {String(index + 1).padStart(2, '0')} · {project.category}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#0A0A0A]">
                      {project.name.split('–')[0].trim()}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs text-[#52525B] line-clamp-2">
                      {project.shortDescription}
                    </p>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0A0A0A]"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div
                ref={stageRef}
                className="relative mx-auto mt-6 h-[440px] w-full sm:mt-8 sm:h-[455px]"
              >
                {/* Subtle studio floor horizon & shadow anchor */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-1/2 h-px w-[78%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#D4D4D8] to-transparent"
                />

                {featured.map((project, index) => (
                  <CoverflowProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    total={featured.length}
                    scrollYProgress={scrollYProgress}
                    stageWidth={stageWidth}
                    activeIndex={activeIndex}
                    prefersReducedMotion={prefersReducedMotion}
                    onFocusCard={scrollToProject}
                  />
                ))}
              </div>

              {/* Interactive Monochrome Project Dock & Scroll Scrubber */}
              <div className="mt-2 flex flex-col items-center gap-3">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToProject(activeIndex - 1)}
                    disabled={activeIndex === 0}
                    aria-label="Previous project"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>

                  <div className="flex flex-wrap items-center justify-center gap-1 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-1">
                    {featured.map((project, index) => {
                      const active = activeIndex === index;
                      return (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => scrollToProject(index)}
                          className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#0A0A0A] text-white'
                              : 'text-[#52525B] hover:bg-white hover:text-[#0A0A0A]'
                          }`}
                        >
                          <span className="font-mono tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="hidden sm:inline">
                            {project.name.split('–')[0].trim()}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToProject(activeIndex + 1)}
                    disabled={activeIndex === featured.length - 1}
                    aria-label="Next project"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Continuous GPU Progress Track */}
                <div className="h-[2px] w-48 overflow-hidden rounded-full bg-[#E4E4E7]">
                  <motion.div
                    style={{ scaleX: scrollYProgress }}
                    className="h-full w-full origin-left bg-[#0A0A0A]"
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
