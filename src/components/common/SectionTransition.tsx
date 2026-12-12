import { useRef, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

interface SectionTransitionProps {
  children: ReactNode;
  /**
   * Set true for sections containing `position: sticky` runways (e.g. AboutPreview, SelectedProjects).
   * Avoids CSS `transform` on the wrapper so browser sticky pinning remains 100% intact.
   */
  stickySafe?: boolean;
  className?: string;
}

/**
 * Lightweight, zero-jank architectural section transition.
 * Uses direct compositor-only scroll mapping (no heavy nested spring layers or full-section GPU scale).
 */
export function SectionTransition({
  children,
  stickySafe = false,
  className = '',
}: SectionTransitionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 96%', 'start 66%'],
  });

  const seamScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.7], [0.55, 1]);
  const sectionY = useTransform(scrollYProgress, [0, 1], [24, 0]);

  if (prefersReducedMotion) {
    return <div className={`relative ${className}`}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Razor-thin architectural seam wipe across the section boundary */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: seamScaleX }}
        className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[1.5px] origin-left bg-[#0A0A0A]/30 will-change-transform"
      />

      {stickySafe ? (
        <motion.div style={{ opacity: sectionOpacity }}>{children}</motion.div>
      ) : (
        <motion.div
          style={{
            y: sectionY,
            opacity: sectionOpacity,
          }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
