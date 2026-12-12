import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { BlogArticle } from '../types/portfolio';
import { SectionHeader } from '../components/common/SectionHeader';
import { FeaturedBlogCard } from '../components/blogs/FeaturedBlogCard';

interface LatestBlogsProps {
  articles: BlogArticle[];
}

export function LatestBlogs({ articles }: LatestBlogsProps) {
  const featuredBlog =
    articles.find((a) => a.id === 'building-surakshavaani-ai-safety') ||
    articles[0] ||
    null;
  const prefersReducedMotion = Boolean(useReducedMotion());

  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 92%', 'start 35%'],
  });

  const headerY = useTransform(scrollYProgress, [0, 0.65], [24, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.55], [0.3, 1]);

  // Smooth 3D architectural window card unfold locked 1:1 to scroll
  const cardY = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [0.955, 1]);
  const cardRotateX = useTransform(scrollYProgress, [0, 1], [7, 0]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.28, 0.86, 1]);

  // Subtle interactive 3D pointer tilt on the full-width editorial card
  const hoverX = useMotionValue(0);
  const hoverY = useMotionValue(0);
  const smoothHoverX = useSpring(hoverX, { stiffness: 220, damping: 24 });
  const smoothHoverY = useSpring(hoverY, { stiffness: 220, damping: 24 });

  const combinedRotateX = useTransform(
    [cardRotateX, smoothHoverX],
    ([sx, hx]: number[]) => sx + hx
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    hoverY.set(nx * 3.5);
    hoverX.set(-ny * 2.5);
  };

  const handleMouseLeave = () => {
    hoverX.set(0);
    hoverY.set(0);
  };

  if (!featuredBlog) return null;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="latest-blogs-heading"
      className="relative overflow-x-clip border-b border-[#E4E4E7] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: headerY, opacity: headerOpacity }
          }
          className="will-change-transform"
        >
          <SectionHeader
            label="Latest Blog"
            heading="Thinking · Building · Sharing"
            description="In-depth architecture breakdown of SurakshaVaani — our 1st Prize IIIT Nagpur Hackathon winning AI safety platform."
            action={
              <Link
                to="/blogs"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D4D4D8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#F4F4F5] whitespace-nowrap shrink-0"
              >
                <span>Open Blog</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
        </motion.div>

        {/* Compact Orientation-Aware Editorial Card */}
        <motion.article
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  transformPerspective: 1300,
                  y: cardY,
                  scale: cardScale,
                  rotateX: combinedRotateX,
                  rotateY: smoothHoverY,
                  opacity: cardOpacity,
                }
          }
          className="group mt-8 max-w-[780px] overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-[0_14px_38px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow] duration-300 hover:border-[#0A0A0A]/45 hover:shadow-[0_20px_48px_rgba(0,0,0,0.09)] will-change-transform"
        >
          <FeaturedBlogCard article={featuredBlog} />
        </motion.article>
      </div>
    </section>
  );
}
