import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
} from 'lucide-react';
import type { HighlightItem, ProfileData, SocialLinks } from '../types/portfolio';
import { resolveMediaSource } from '../lib/cloudinary';
import { ResumeModal } from '../components/common/ResumeModal';

interface HeroProps {
  profile: ProfileData;
  social: SocialLinks;
  highlights: HighlightItem[];
}

export function Hero({ profile, social, highlights }: HeroProps) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [orientations, setOrientations] = useState<
    Record<string, 'portrait' | 'landscape'>
  >({});
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroTextY = useTransform(heroScrollProgress, [0, 1], [0, -40]);
  const heroTextOpacity = useTransform(heroScrollProgress, [0, 0.85], [1, 0.25]);
  const heroTextScale = useTransform(heroScrollProgress, [0, 1], [1, 0.975]);

  // Keep the typewriter role animation from the previous Hero structure
  const roles = useMemo(
    () => (profile.roles.length > 0 ? profile.roles : ['Software Developer']),
    [profile.roles]
  );
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedRole(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex % roles.length];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedRole === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayedRole === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const nextText = isDeleting
        ? currentRole.slice(0, Math.max(0, displayedRole.length - 1))
        : currentRole.slice(0, displayedRole.length + 1);
      timer = setTimeout(() => setDisplayedRole(nextText), isDeleting ? 40 : 75);
    }

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex, roles, prefersReducedMotion]);

  // Highlights enabled for the clickable Hero background slideshow (defaults to the 3 winner photos + Admin uploads)
  const highlightSlides = useMemo(() => {
    const heroOnly = highlights.filter((item) => item.heroBackground);
    if (heroOnly.length > 0) return heroOnly;
    const featured = highlights.filter((item) => item.featuredOnHome);
    return featured.length > 0 ? featured : highlights;
  }, [highlights]);

  const activeSlideIndex =
    highlightSlides.length > 0 ? slideIndex % highlightSlides.length : 0;
  const activeHighlight = highlightSlides[activeSlideIndex] ?? null;

  useEffect(() => {
    if (prefersReducedMotion || highlightSlides.length <= 1) return;
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % highlightSlides.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [prefersReducedMotion, highlightSlides.length]);

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const getHighlightTarget = (item: HighlightItem) => {
    if (item.internalRoute && item.internalRoute !== '/highlights') {
      return item.internalRoute;
    }
    return `/highlights?highlight=${encodeURIComponent(item.id)}`;
  };

  const handleOpenActiveHighlight = () => {
    if (!activeHighlight) return;
    if (activeHighlight.linkUrl) {
      window.location.href = activeHighlight.linkUrl;
      return;
    }
    navigate(getHighlightTarget(activeHighlight));
  };

  const socialButtons = [
    { label: 'GitHub', href: social.github, icon: Github },
    { label: 'LinkedIn', href: social.linkedin, icon: Linkedin },
    {
      label: 'Email',
      href: social.email ? `mailto:${social.email}` : null,
      icon: Mail,
    },
    { label: 'Website', href: social.website ?? null, icon: Globe },
  ];

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-20 lg:min-h-[640px] lg:py-24"
    >
      {/* Clickable Full-Bleed Overlapping Highlights Background Slideshow */}
      {activeHighlight && (
        <div
          role="button"
          tabIndex={0}
          onClick={handleOpenActiveHighlight}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpenActiveHighlight();
            }
          }}
          aria-label={`View highlight: ${activeHighlight.title}`}
          className="group absolute inset-y-0 right-0 z-0 w-full cursor-pointer overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_28%,black_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_28%,black_100%)] lg:w-[56%]"
        >
          {highlightSlides.map((slide, idx) => {
            const isActive = idx === activeSlideIndex;
            const resolved = resolveMediaSource(slide.media, {
              width: 1400,
              crop: 'limit',
              grayscale: true,
            });
            if (!resolved.src) return null;

            const isLandscape = orientations[slide.id] === 'landscape';
            const objectPositionClass = isLandscape
              ? 'object-center'
              : 'object-[center_58%]';

            return (
              <img
                key={slide.id}
                src={resolved.src}
                srcSet={resolved.srcSet}
                alt={slide.media.alt}
                aria-hidden={!isActive}
                loading="eager"
                decoding="sync"
                referrerPolicy="no-referrer"
                onLoad={(e) => {
                  const orientation =
                    e.currentTarget.naturalHeight > e.currentTarget.naturalWidth
                      ? 'portrait'
                      : 'landscape';
                  setOrientations((prev) =>
                    prev[slide.id] === orientation
                      ? prev
                      : { ...prev, [slide.id]: orientation }
                  );
                }}
                className={`absolute inset-0 h-full w-full object-cover ${objectPositionClass} grayscale contrast-[1.06] transition-opacity duration-700 ease-in-out ${
                  isActive
                    ? 'opacity-20 sm:opacity-30 lg:opacity-90'
                    : 'pointer-events-none opacity-0'
                }`}
              />
            );
          })}

          {/* Mobile readability wash only — desktop alpha mask dissolves seamlessly into #FAFAFA with zero seam */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FAFAFA]/90 via-[#FAFAFA]/65 to-transparent lg:hidden" />
        </div>
      )}

      {/* Foreground Content — Preserves the exact old Hero structure (No profile image, with typewriter text) */}
      <div className="pointer-events-none relative z-10 mx-auto max-w-[1200px] px-6">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          {/* Left Hero Column with smooth scroll-out depth transition */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    y: heroTextY,
                    opacity: heroTextOpacity,
                    scale: heroTextScale,
                    transformOrigin: 'left center',
                  }
            }
            className="pointer-events-auto will-change-transform lg:col-span-7"
          >
            <h1 className="hero-stagger text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0A0A0A] sm:text-5xl lg:text-[3.75rem]">
              Hi, I&rsquo;m{' '}
              <span className="underline decoration-[#0A0A0A] decoration-[3px] underline-offset-[8px]">
                {profile.name}
              </span>
            </h1>

            <p
              aria-live="polite"
              className="hero-stagger mt-5 min-h-[2.25rem] font-mono text-xl font-semibold tracking-tight text-[#27272A] sm:text-2xl"
            >
              <span>{displayedRole}</span>
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[2px] bg-[#0A0A0A]"
              />
            </p>

            <p className="hero-stagger mt-7 max-w-xl text-base leading-[1.75] text-[#3F3F46] sm:text-[1.05rem]">
              {profile.heroDescription}
            </p>

            {/* Clean Monochrome Circular Social Icons */}
            <div
              aria-label="Social links"
              className="hero-stagger mt-7 flex items-center gap-3"
            >
              {socialButtons.map(({ label, href, icon: Icon }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
                    aria-label={label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#0A0A0A] shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    key={label}
                    to="/contact"
                    aria-label={`${label} — connect via Contact page`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#0A0A0A] shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                )
              )}
            </div>

            {/* Primary & Secondary Actions */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0A0A0A] px-7 py-2.5 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#27272A] whitespace-nowrap shrink-0"
              >
                <span>Get In Touch</span>
              </Link>

              <Link
                to="/projects"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#D4D4D8] bg-white/95 px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] backdrop-blur-xs transition-colors hover:border-[#0A0A0A] hover:bg-[#F4F4F5] whitespace-nowrap shrink-0"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#D4D4D8] bg-white/95 px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] backdrop-blur-xs transition-colors hover:border-[#0A0A0A] hover:bg-[#F4F4F5] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" />
                <span>Resume</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        resumeUrl={profile.resumeUrl}
      />
    </section>
  );
}
