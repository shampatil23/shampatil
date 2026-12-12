import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  buildAbsoluteUrl,
  buildBreadcrumbJsonLd,
  usePageMeta,
} from '../hooks/usePageMeta';
import { useProjectDetail, useProjectsData } from '../hooks/usePortfolioData';
import { MediaImage } from '../components/common/MediaImage';
import { Reveal } from '../components/common/Reveal';

export default function ProjectDetails() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { data: project, loading } = useProjectDetail(slug);
  const { data: allProjects } = useProjectsData();

  const coverImage =
    project?.coverMedia.fallbackSrc || '/safewani.png';

  usePageMeta({
    title: project
      ? `${project.name} — Case Study · Sham Patil`
      : 'Project Not Found — Sham Patil',
    description:
      project?.shortDescription ||
      'Software engineering project case study by Sham Patil.',
    image: coverImage,
    imageAlt: project?.coverMedia.alt || `${project?.name || 'Project'} preview`,
    keywords: project
      ? `${project.name}, ${project.category}, ${project.techStack.join(', ')}, Sham Patil`
      : undefined,
    noindex: !loading && !project,
    jsonLd: project
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'SoftwareApplication',
              name: project.name,
              description: project.shortDescription,
              applicationCategory: project.category,
              operatingSystem: 'Android, Web',
              url: buildAbsoluteUrl(`/projects/${project.slug}`),
              image: buildAbsoluteUrl(coverImage),
              ...(project.liveDemoUrl ? { sameAs: project.liveDemoUrl } : {}),
              ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
              keywords: project.techStack.join(', '),
              author: {
                '@type': 'Person',
                '@id': `${buildAbsoluteUrl('/')}#person`,
                name: 'Sham Patil',
              },
            },
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Projects', path: '/projects' },
              { name: project.name, path: `/projects/${project.slug}` },
            ]),
          ],
        }
      : null,
  });

  if (!loading && !project) {
    return (
      <div className="bg-[#FAFAFA] py-24">
        <div className="mx-auto max-w-[900px] px-6 text-center">
          <p className="text-xs font-medium tracking-[0.14em] text-[#71717A] uppercase">
            Case Study Unavailable
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0A0A]">
            Project Not Found
          </h1>
          <p className="mt-3 text-sm text-[#52525B]">
            The requested project route does not match an entry in the archive.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0A0A0A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#27272A]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="bg-[#FAFAFA] py-24">
        <div className="mx-auto max-w-[1000px] px-6">
          <div className="h-8 w-48 animate-pulse rounded bg-[#E4E4E7]" />
          <div className="mt-4 h-14 w-96 animate-pulse rounded bg-[#E4E4E7]" />
        </div>
      </div>
    );
  }

  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    allProjects.length > 1
      ? allProjects[(currentIdx + 1) % allProjects.length]
      : null;

  return (
    <article className="bg-[#FAFAFA] pb-24 pt-10 sm:pt-14">
      <div className="mx-auto max-w-[1040px] px-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#52525B] transition-colors hover:text-[#0A0A0A]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All Projects</span>
        </Link>

        {/* Case Study Header */}
        <header className="mt-8 border-b border-[#E4E4E7] pb-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#71717A]">
            <span className="font-semibold text-[#0A0A0A]">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>Case Study</span>
          </div>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-5xl">
            {project.name}
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#52525B]">
            {project.shortDescription}
          </p>

          {/* 10. GitHub & Live Demo Links when available */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0A0A0A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#27272A] whitespace-nowrap shrink-0"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <span className="text-xs text-[#71717A]">
                Live demo URL configurable via Firebase RTDB
              </span>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D4D4D8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] whitespace-nowrap shrink-0"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <span className="text-xs text-[#71717A]">
                · Repository link available upon request / Firebase config
              </span>
            )}
          </div>
        </header>

        {/* Primary Cover Visual */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white">
          <MediaImage
            media={project.coverMedia}
            className="aspect-[16/9] w-full"
            transform={{ width: 1600, height: 900, crop: 'fill' }}
            priority
          />
        </div>

        {/* 1. Overview & 5. Technology Stack */}
        <Reveal className="mt-14 grid gap-10 border-b border-[#E4E4E7] pb-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#71717A] uppercase">
              01. Project Overview
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#27272A] sm:text-lg">
              {project.overview}
            </p>
          </div>
          <aside className="rounded-2xl border border-[#E4E4E7] bg-white p-6 lg:col-span-4">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#71717A] uppercase">
              Technology Stack
            </h2>
            <ul className="mt-4 divide-y divide-[#E4E4E7] text-sm">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="py-2 font-medium text-[#0A0A0A] first:pt-0 last:pb-0"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>

        {/* 2. Problem Statement & 3. Proposed Solution */}
        <Reveal className="mt-14 grid gap-8 border-b border-[#E4E4E7] pb-14 md:grid-cols-2">
          <section className="rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-8">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#71717A] uppercase">
              02. Problem Statement
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52525B]">
              {project.problemStatement}
            </p>
          </section>

          <section className="rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-8">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#71717A] uppercase">
              03. Proposed Solution
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52525B]">
              {project.proposedSolution}
            </p>
          </section>
        </Reveal>

        {/* 4. Key Features */}
        <Reveal className="mt-14 border-b border-[#E4E4E7] pb-14">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-[#71717A] uppercase">
            04. Key Features
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {project.keyFeatures.map((feature, idx) => (
              <li
                key={feature}
                className="flex items-start gap-4 rounded-2xl border border-[#E4E4E7] bg-white p-5"
              >
                <span className="font-mono text-xs font-medium text-[#71717A] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-sm leading-relaxed text-[#27272A]">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* 6. Architecture & Workflow */}
        <Reveal className="mt-14 border-b border-[#E4E4E7] pb-14">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-[#71717A] uppercase">
            05. Architecture &amp; Workflow
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {project.architectureSteps.map((node) => (
              <div
                key={node.step}
                className="rounded-2xl border border-[#E4E4E7] bg-white p-5"
              >
                <p className="font-mono text-xs text-[#71717A] tabular-nums">
                  {node.step}
                </p>
                <h3 className="mt-2 text-sm font-bold text-[#0A0A0A]">
                  {node.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* 7. Screenshots */}
        <Reveal className="mt-14 border-b border-[#E4E4E7] pb-14">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-[#71717A] uppercase">
            06. Project Visuals &amp; Screenshots
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {project.screenshots.map((shot, idx) => (
              <figure
                key={`${project.id}-shot-${idx}`}
                className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white"
              >
                <MediaImage
                  media={shot}
                  className="aspect-[16/10] w-full"
                  transform={{ width: 1200, height: 750, crop: 'fill' }}
                />
                {shot.caption && (
                  <figcaption className="border-t border-[#E4E4E7] px-5 py-3 text-xs text-[#71717A]">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </Reveal>

        {/* 8. Challenges & 9. Results / Impact */}
        <Reveal className="mt-14 grid gap-8 border-b border-[#E4E4E7] pb-14 md:grid-cols-2">
          <section>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#71717A] uppercase">
              07. Engineering Challenges
            </h2>
            <ul className="mt-4 space-y-3">
              {project.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="rounded-xl border border-[#E4E4E7] bg-white p-4 text-sm leading-relaxed text-[#52525B]"
                >
                  {challenge}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#71717A] uppercase">
              08. Results &amp; Impact
            </h2>
            <div className="mt-4 rounded-xl border border-[#E4E4E7] bg-white p-5">
              {project.verifiedResults && project.verifiedResults.length > 0 ? (
                <ul className="space-y-2.5 text-sm text-[#27272A]">
                  {project.verifiedResults.map((result) => (
                    <li key={result}>{result}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm leading-relaxed text-[#52525B]">
                  {project.resultsNote}
                </p>
              )}
            </div>
          </section>
        </Reveal>

        {/* Next Project Navigation */}
        {nextProject && (
          <div className="mt-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <Link
              to="/projects"
              className="text-sm font-medium text-[#52525B] hover:text-[#0A0A0A]"
            >
              ← Back to All Projects
            </Link>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] hover:underline"
            >
              <span>Next Case Study: {nextProject.name}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
