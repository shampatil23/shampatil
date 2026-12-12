import { useState } from 'react';
import { ArrowUpRight, Download, Mail } from 'lucide-react';
import {
  buildAbsoluteUrl,
  buildBreadcrumbJsonLd,
  usePageMeta,
} from '../hooks/usePageMeta';
import { useProfileData, useSocialLinksData } from '../hooks/usePortfolioData';
import { ContactForm } from '../components/contact/ContactForm';
import { ResumeModal } from '../components/common/ResumeModal';
import { Reveal } from '../components/common/Reveal';

export default function Contact() {
  usePageMeta({
    title: 'Contact — Sham Patil | Software Engineer & AI/Android Developer',
    description:
      'Connect with Sham Patil for software engineering internships, AI projects, freelance builds, or technical collaborations.',
    image: '/shamimg.png',
    imageAlt: 'Contact Sham Patil — Software Engineer & App Developer',
    keywords:
      'Contact Sham Patil, Hire Android Developer, Hire AI Engineer, Software Engineering Intern Pune, Freelance Developer',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          url: buildAbsoluteUrl('/contact'),
          name: 'Contact — Sham Patil',
          description:
            'Connect with Sham Patil for software engineering internships, AI projects, and collaborations.',
          mainEntity: { '@id': `${buildAbsoluteUrl('/')}#person` },
        },
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]),
      ],
    },
  });

  const { data: profile } = useProfileData();
  const { data: social } = useSocialLinksData();
  const [resumeOpen, setResumeOpen] = useState(false);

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
      value: social.linkedin
        ? 'linkedin.com/in/sham-patil-450639333'
        : 'Connect on LinkedIn',
      href: social.linkedin,
    },
    {
      label: 'GitHub',
      value: social.github ? 'github.com/shampatil23' : 'Explore GitHub Profile',
      href: social.github,
    },
    ...(social.website
      ? [
          {
            label: 'Portfolio Site',
            value: 'shampatil23.github.io',
            href: social.website,
          },
        ]
      : []),
  ];

  return (
    <div className="bg-[#FAFAFA] pb-24 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <header className="border-b border-[#E4E4E7] pb-10">
          <p className="text-xs font-medium tracking-[0.14em] text-[#71717A] uppercase">
            Contact
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0A0A0A] uppercase sm:text-5xl">
            LET&apos;S BUILD SOMETHING IMPACTFUL.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg">
            Whether you&apos;re hiring for software engineering or AI
            internships, exploring a freelance product build, or want to discuss
            an idea — feel free to send a message below.
          </p>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-8 lg:col-span-5">
            <div className="rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-8">
              <h2 className="text-sm font-bold tracking-tight text-[#0A0A0A]">
                Direct Channels
              </h2>
              <dl className="mt-5 divide-y divide-[#E4E4E7]">
                {channels.map((channel) => (
                  <div
                    key={channel.label}
                    className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0"
                  >
                    <dt className="text-xs font-semibold tracking-[0.08em] text-[#71717A] uppercase">
                      {channel.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#0A0A0A]">
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={
                            channel.href.startsWith('mailto:')
                              ? undefined
                              : '_blank'
                          }
                          rel={
                            channel.href.startsWith('mailto:')
                              ? undefined
                              : 'noreferrer'
                          }
                          className="inline-flex items-center gap-1.5 hover:underline"
                        >
                          <span>{channel.value}</span>
                          {channel.href.startsWith('mailto:') ? (
                            <Mail className="h-3.5 w-3.5" />
                          ) : (
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          )}
                        </a>
                      ) : (
                        <span className="text-xs text-[#71717A]">
                          {channel.value}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border-t border-[#E4E4E7] pt-6">
                <p className="text-xs text-[#71717A]">Location</p>
                <p className="mt-1 text-sm font-semibold text-[#0A0A0A]">
                  {profile.location}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#D4D4D8] bg-white px-5 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#F4F4F5]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </button>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        resumeUrl={profile.resumeUrl}
      />
    </div>
  );
}
