import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import {
  buildAbsoluteUrl,
  buildBreadcrumbJsonLd,
  usePageMeta,
} from '../hooks/usePageMeta';
import {
  useEducationData,
  useExperienceData,
  useProfileData,
  useStatsData,
  useTechnologiesData,
} from '../hooks/usePortfolioData';
import { Reveal } from '../components/common/Reveal';
import { ResumeModal } from '../components/common/ResumeModal';
import { TechIcon } from '../components/common/TechIcon';

export default function About() {
  usePageMeta({
    title: 'About — Sham Patil | Software Engineer & AI/Android Developer',
    description:
      'Learn about Sham Patil — Computer Engineering student at SKNCOE Pune, software developer, AI enthusiast, 13× hackathon winner, and founder of Shloki.in.',
    image: '/shamimg.png',
    imageAlt: 'Portrait photograph of Sham Patil, Software Engineer and App Developer',
    keywords:
      'About Sham Patil, SKNCOE Pune, R. C. Patel Polytechnic, Shloki.in Founder, Android Developer Pune, AI Engineer India',
    type: 'profile',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          url: buildAbsoluteUrl('/about'),
          name: 'About Sham Patil',
          description:
            'Academic background, engineering philosophy, experience, and technical toolkit of Sham Patil.',
          mainEntity: { '@id': `${buildAbsoluteUrl('/')}#person` },
        },
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]),
      ],
    },
  });

  const { data: profile } = useProfileData();
  const { data: stats } = useStatsData();
  const { data: experience } = useExperienceData();
  const { data: education } = useEducationData();
  const { data: technologies } = useTechnologiesData();
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="bg-[#FAFAFA] pb-24 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Intro Split */}
        <header className="grid items-start gap-10 border-b border-[#E4E4E7] pb-16 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#71717A] uppercase">
                About Sham Patil
              </p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-5xl">
                Engineering Software with Clarity &amp; Intent
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#52525B]">
                {profile.aboutSummary}
              </p>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#52525B]">
                {profile.aboutStory.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0A0A0A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#27272A] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </button>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D4D4D8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] whitespace-nowrap shrink-0"
              >
                <span>Get In Touch</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#71717A] uppercase">
                Profile Summary
              </p>
              <dl className="mt-4 divide-y divide-[#E4E4E7] border-t border-[#E4E4E7]">
                {profile.aboutHighlights.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-baseline gap-4 py-3.5 text-sm"
                  >
                    <dt className="font-mono text-xs text-[#71717A] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </dt>
                    <dd className="font-medium text-[#0A0A0A]">{item}</dd>
                  </div>
                ))}
                <div className="flex items-baseline gap-4 py-3.5 text-sm last:pb-0">
                  <dt className="font-mono text-xs text-[#71717A] tabular-nums">
                    {String(profile.aboutHighlights.length + 1).padStart(2, '0')}
                  </dt>
                  <dd className="font-medium text-[#0A0A0A]">
                    Based in {profile.location}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        {/* Achievements Strip */}
        <Reveal className="border-b border-[#E4E4E7] py-14">
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-6">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col items-center justify-center rounded-2xl border border-[#E4E4E7] bg-white px-6 py-8 text-center shadow-[0_6px_24px_rgba(0,0,0,0.03)]"
              >
                <p className="font-mono text-3xl font-bold text-[#0A0A0A] tabular-nums sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2.5 text-sm font-medium text-[#52525B]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Product-Building Philosophy */}
        <Reveal className="border-b border-[#E4E4E7] py-16">
          <p className="text-xs font-medium tracking-[0.14em] text-[#71717A] uppercase">
            Product-Building Philosophy
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0A0A]">
            How I Approach Engineering
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {profile.philosophy.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E4E4E7] bg-white p-6"
              >
                <p className="font-mono text-xs text-[#71717A] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 text-lg font-bold tracking-tight text-[#0A0A0A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Experience & Education */}
        <Reveal className="grid gap-10 border-b border-[#E4E4E7] py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-[#0A0A0A]">
              Experience &amp; Practical Exposure
            </h2>
            <ol className="mt-6 divide-y divide-[#E4E4E7] border-t border-[#E4E4E7]">
              {experience.map((item) => (
                <li key={item.id} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#0A0A0A]">
                      {item.role}
                    </h3>
                    {item.period && (
                      <span className="font-mono text-xs text-[#71717A] tabular-nums">
                        {item.period}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#52525B]">
                    {item.organization}
                    {item.location ? ` · ${item.location}` : ''}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#52525B]">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>— {bullet}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-tight text-[#0A0A0A]">
              Academic Background
            </h2>
            <div className="mt-6 space-y-5">
              {education.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-2xl border border-[#E4E4E7] bg-white p-6"
                >
                  <p className="font-mono text-xs font-medium text-[#0A0A0A] tabular-nums">
                    {edu.credential}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-[#0A0A0A]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#52525B]">
                    {edu.institution}
                    {edu.affiliation ? ` · ${edu.affiliation}` : ''}
                  </p>
                  {edu.details && (
                    <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                      {edu.details}
                    </p>
                  )}
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-[#E4E4E7] bg-white p-6">
              <h3 className="text-sm font-bold tracking-tight text-[#0A0A0A]">
                Areas of Interest
              </h3>
              <ul className="mt-4 divide-y divide-[#E4E4E7] text-sm text-[#52525B]">
                {profile.interests.map((interest) => (
                  <li key={interest} className="py-2.5 first:pt-0 last:pb-0">
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Technical Expertise */}
        <Reveal className="pt-16">
          <p className="text-xs font-medium tracking-[0.14em] text-[#71717A] uppercase">
            Technical Toolkit
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0A0A]">
            Technologies &amp; Tools
          </h2>
          <div className="mt-8 space-y-10">
            {technologies.map((group) => (
              <div key={group.id}>
                <div className="flex items-baseline justify-between border-b border-[#E4E4E7] pb-2.5">
                  <h3 className="text-sm font-bold tracking-tight text-[#0A0A0A]">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs text-[#71717A] tabular-nums">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="group flex flex-col items-center justify-center rounded-2xl border border-[#E4E4E7] bg-white px-3 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A0A0A]"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] text-[#0A0A0A] transition-colors duration-200 group-hover:border-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-white">
                        <TechIcon
                          name={tech.name}
                          symbol={tech.symbol}
                          className="h-6 w-6"
                        />
                      </div>
                      <span className="mt-3 text-xs font-semibold text-[#0A0A0A]">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        resumeUrl={profile.resumeUrl}
      />
    </div>
  );
}
