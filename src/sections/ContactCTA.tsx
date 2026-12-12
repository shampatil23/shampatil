import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Download, Mail } from 'lucide-react';
import type { ProfileData, SocialLinks } from '../types/portfolio';
import { ContactForm } from '../components/contact/ContactForm';
import { ResumeModal } from '../components/common/ResumeModal';

interface ContactCTAProps {
  profile: ProfileData;
  social: SocialLinks;
}

export function ContactCTA({ profile, social }: ContactCTAProps) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 92%', 'start 38%'],
  });

  // 3D Architectural Split Convergence: left pitch and right form swing inward to lock into focus
  const leftX = useTransform(scrollYProgress, [0, 1], [-36, 0]);
  const leftRotateY = useTransform(scrollYProgress, [0, 1], [10, 0]);
  const leftOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.85, 1]);

  const rightX = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const rightY = useTransform(scrollYProgress, [0, 1], [38, 0]);
  const rightScale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const rightRotateY = useTransform(scrollYProgress, [0, 1], [-10, 0]);
  const rightRotateX = useTransform(scrollYProgress, [0, 1], [6, 0]);
  const rightOpacity = useTransform(scrollYProgress, [0, 0.48, 1], [0.22, 0.85, 1]);

  // Subtle interactive 3D pointer tilt on the contact form monolith
  const formHoverX = useMotionValue(0);
  const formHoverY = useMotionValue(0);
  const smoothFormHoverX = useSpring(formHoverX, { stiffness: 220, damping: 24 });
  const smoothFormHoverY = useSpring(formHoverY, { stiffness: 220, damping: 24 });

  const combinedRightRotateX = useTransform(
    [rightRotateX, smoothFormHoverX],
    ([rx, hx]: number[]) => rx + hx
  );
  const combinedRightRotateY = useTransform(
    [rightRotateY, smoothFormHoverY],
    ([ry, hy]: number[]) => ry + hy
  );

  const handleFormMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    formHoverY.set(nx * 4.5);
    formHoverX.set(-ny * 3.5);
  };

  const handleFormMouseLeave = () => {
    formHoverX.set(0);
    formHoverY.set(0);
  };

  const channels = [
    {
      label: 'Email',
      value: social.email || 'shampatil7275@gmail.com',
      href: social.email ? `mailto:${social.email}` : null,
    },
    ...(social.phone
      ? [
          {
            label: 'Phone',
            value: social.phone,
            href: `tel:${social.phone.replace(/[^+\d]/g, '')}`,
          },
        ]
      : []),
    {
      label: 'LinkedIn',
      value: social.linkedin ? 'sham-patil-450639333' : 'View Profile',
      href: social.linkedin,
    },
    {
      label: 'GitHub',
      value: social.github ? 'github.com/shampatil23' : 'View Repositories',
      href: social.github,
    },
  ];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="contact-cta-heading"
      className="relative overflow-x-clip bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Editorial Pitch & Direct Channels — 3D Perspective Entry */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    transformPerspective: 1200,
                    transformOrigin: 'left center',
                    x: leftX,
                    rotateY: leftRotateY,
                    opacity: leftOpacity,
                  }
            }
            className="flex flex-col justify-between will-change-transform lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#71717A] uppercase">
                Let&apos;s Connect
              </p>
              <h2
                id="contact-cta-heading"
                className="mt-3 text-3xl font-extrabold leading-[1.05] tracking-tight text-[#0A0A0A] uppercase sm:text-4xl lg:text-[2.75rem]"
              >
                LET&apos;S BUILD SOMETHING IMPACTFUL.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#52525B]">
                Have an interesting opportunity, a challenging idea or a project
                in mind? I&apos;d love to connect and explore what we can build
                together.
              </p>

              <dl className="mt-8 divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
                {channels.map((channel, idx) => (
                  <motion.div
                    key={channel.label}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex items-center justify-between gap-4 py-3.5 text-sm transition-transform duration-200 hover:translate-x-1"
                  >
                    <dt className="font-medium text-[#71717A]">
                      {channel.label}
                    </dt>
                    <dd className="text-right font-semibold text-[#0A0A0A]">
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={
                            channel.href.startsWith('mailto:') ||
                            channel.href.startsWith('tel:')
                              ? undefined
                              : '_blank'
                          }
                          rel={
                            channel.href.startsWith('mailto:') ||
                            channel.href.startsWith('tel:')
                              ? undefined
                              : 'noreferrer'
                          }
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          <span>{channel.value}</span>
                          {channel.href.startsWith('mailto:') ? (
                            <Mail className="h-3.5 w-3.5" />
                          ) : (
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          )}
                        </a>
                      ) : (
                        <span className="text-xs font-normal text-[#71717A]">
                          {channel.value}
                        </span>
                      )}
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D4D4D8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#F4F4F5] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>

          {/* Right Contact Form — 3D Perspective Convergence + Interactive Tilt */}
          <motion.div
            onMouseMove={handleFormMouseMove}
            onMouseLeave={handleFormMouseLeave}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    transformPerspective: 1200,
                    transformOrigin: 'right center',
                    x: rightX,
                    y: rightY,
                    scale: rightScale,
                    rotateX: combinedRightRotateX,
                    rotateY: combinedRightRotateY,
                    opacity: rightOpacity,
                  }
            }
            className="will-change-transform lg:col-span-7"
          >
            <ContactForm compact />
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
