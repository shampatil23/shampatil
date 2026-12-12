import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
} from 'lucide-react';
import {
  buildAbsoluteUrl,
  buildBreadcrumbJsonLd,
  usePageMeta,
} from '../hooks/usePageMeta';
import { useBlogDetail } from '../hooks/usePortfolioData';
import { resolveMediaSource } from '../lib/cloudinary';

export default function BlogDetails() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { article, loading } = useBlogDetail(slug);
  const [isPortraitCover, setIsPortraitCover] = useState(
    article?.coverMedia.aspectRatio === '3:4'
  );

  const blogImage = article?.coverMedia.fallbackSrc || '/safewani.png';

  usePageMeta({
    title: article
      ? `${article.title} — Sham Patil`
      : 'Article Not Found — Sham Patil',
    description:
      article?.excerpt ||
      'Technical notes and project breakdowns by Sham Patil.',
    image: blogImage,
    imageAlt: article?.coverMedia.alt || article?.title || 'Sham Patil Blog',
    keywords: article?.techStack?.length
      ? `${article.techStack.join(', ')}, Sham Patil, Engineering Blog`
      : undefined,
    type: 'article',
    noindex: !loading && !article,
    jsonLd: article
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BlogPosting',
              headline: article.title,
              description: article.excerpt,
              url: buildAbsoluteUrl(`/blogs/${article.slug}`),
              mainEntityOfPage: buildAbsoluteUrl(`/blogs/${article.slug}`),
              image: buildAbsoluteUrl(blogImage),
              author: {
                '@type': 'Person',
                '@id': `${buildAbsoluteUrl('/')}#person`,
                name: 'Sham Patil',
              },
              publisher: {
                '@type': 'Person',
                '@id': `${buildAbsoluteUrl('/')}#person`,
                name: 'Sham Patil',
              },
              datePublished: article.publishedDate || '2025-11-01',
              articleSection: article.category,
              ...(article.techStack?.length
                ? { keywords: article.techStack.join(', ') }
                : {}),
            },
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Blogs', path: '/blogs' },
              { name: article.title, path: `/blogs/${article.slug}` },
            ]),
          ],
        }
      : null,
  });

  if (!loading && !article) {
    return (
      <div className="bg-[#FAFAFA] py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-[#0A0A0A]">
            Article Not Found
          </h1>
          <p className="mt-3 text-sm text-[#52525B]">
            This blog route does not match an available article.
          </p>
          <Link
            to="/blogs"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0A0A0A] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Blog</span>
          </Link>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="bg-[#FAFAFA] py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="h-6 w-36 animate-pulse rounded bg-[#E4E4E7]" />
          <div className="mt-4 h-12 w-3/4 animate-pulse rounded bg-[#E4E4E7]" />
        </div>
      </div>
    );
  }

  const resolvedCover = resolveMediaSource(article.coverMedia, {
    width: 1600,
    crop: 'limit',
  });
  const sections = article.sections || [];

  return (
    <div className="bg-[#FAFAFA] pb-24 pt-10 sm:pt-14">
      <article className="mx-auto max-w-[1200px] px-6">
        {/* Top Navigation Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/blogs"
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#52525B] transition-colors hover:text-[#0A0A0A]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Blogs</span>
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#52525B]">
            {article.liveUrl && (
              <a
                href={article.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0A0A0A]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Platform</span>
              </a>
            )}
            {article.githubUrl && (
              <a
                href={article.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0A0A0A]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>

        {/* Orientation-Aware Full-Width Editorial Header + Hero Cover */}
        <header
          className={`mt-8 overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-[0_14px_40px_rgba(0,0,0,0.05)] ${
            isPortraitCover
              ? 'grid grid-cols-1 items-stretch lg:grid-cols-12'
              : 'flex flex-col'
          }`}
        >
          {/* For landscape/horizontal cover: full-width image on top; for portrait/vertical cover: framed image on left */}
          {resolvedCover.src && (
            <div
              className={`relative overflow-hidden bg-[#F4F4F5] ${
                isPortraitCover
                  ? 'h-[340px] border-b border-[#E4E4E7] sm:h-[420px] lg:col-span-5 lg:h-auto lg:border-b-0 lg:border-r'
                  : 'aspect-[16/9] max-h-[520px] w-full border-b border-[#E4E4E7]'
              }`}
            >
              <img
                src={resolvedCover.src}
                srcSet={resolvedCover.srcSet}
                alt={article.coverMedia.alt}
                decoding="async"
                referrerPolicy="no-referrer"
                onLoad={(e) => {
                  const { naturalWidth, naturalHeight } = e.currentTarget;
                  if (naturalWidth > 0 && naturalHeight > 0) {
                    setIsPortraitCover(naturalHeight > naturalWidth);
                  }
                }}
                className={`h-full w-full object-cover ${
                  isPortraitCover ? 'object-[center_45%]' : 'object-top'
                }`}
              />
            </div>
          )}

          {/* Header Content — sits cleanly below landscape cover or to the right of portrait cover */}
          <div
            className={`flex flex-col justify-between p-6 sm:p-10 lg:p-12 ${
              isPortraitCover ? 'lg:col-span-7' : ''
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#71717A]">
                <span className="font-semibold text-[#0A0A0A]">
                  {article.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {article.publishedDate || 'Published'}
                </span>
                {article.readingTime && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {article.readingTime}
                    </span>
                  </>
                )}
              </div>

              <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0A0A0A] sm:text-4xl lg:text-[2.65rem]">
                {article.title}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-[#3F3F46] sm:text-lg">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4E7] pt-6">
              <div>
                <p className="text-sm font-bold text-[#0A0A0A]">Sham Patil</p>
                <p className="text-xs text-[#71717A]">
                  Software Engineer · 13× Hackathon Winner · Founder of Shloki.in
                </p>
              </div>

              {article.techStack && article.techStack.length > 0 && (
                <p className="text-xs font-medium text-[#52525B]">
                  {article.techStack.join(' · ')}
                </p>
              )}
            </div>
          </div>
        </header>

        {/* Full-Width Publication Two-Column Body — Zero Wasted Side Blank Space */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Table of Contents & Article Metadata Rail */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-3">
            {sections.length > 0 && (
              <nav
                aria-label="Article table of contents"
                className="rounded-2xl border border-[#E4E4E7] bg-white p-5"
              >
                <p className="text-xs font-semibold tracking-[0.12em] text-[#71717A] uppercase">
                  On This Page
                </p>
                <ol className="mt-4 space-y-2.5">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block text-xs font-medium leading-snug text-[#52525B] transition-colors hover:text-[#0A0A0A]"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="rounded-2xl border border-[#E4E4E7] bg-white p-5">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#71717A] uppercase">
                Project Snapshot
              </p>
              <dl className="mt-4 space-y-3 text-xs">
                <div className="border-b border-[#F4F4F5] pb-2.5">
                  <dt className="text-[#71717A]">Recognition</dt>
                  <dd className="mt-0.5 font-semibold text-[#0A0A0A]">
                    1st Prize — IIIT Nagpur Hackathon
                  </dd>
                </div>
                <div className="border-b border-[#F4F4F5] pb-2.5">
                  <dt className="text-[#71717A]">Dataset Scale</dt>
                  <dd className="mt-0.5 font-semibold text-[#0A0A0A]">
                    10,000+ Kaggle Voice Samples
                  </dd>
                </div>
                <div>
                  <dt className="text-[#71717A]">Surfaces</dt>
                  <dd className="mt-0.5 font-semibold text-[#0A0A0A]">
                    Java Android · Web Dashboard · ESP32-S3
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-col gap-2 border-t border-[#E4E4E7] pt-4">
                {article.liveUrl && (
                  <a
                    href={article.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27272A]"
                  >
                    <span>Visit Live Platform</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {article.projectSlug && (
                  <Link
                    to={`/projects/${article.projectSlug}`}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#D4D4D8] bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#F4F4F5]"
                  >
                    <span>Full Project Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </aside>

          {/* Right Long-Form Engineering Article Manuscript */}
          <div className="space-y-8 lg:col-span-9">
            <div className="rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-10 lg:p-12">
              {sections.length > 0 ? (
                <div className="divide-y divide-[#E4E4E7]">
                  {sections.map((section, idx) => {
                    const resolvedFigure = section.figure
                      ? resolveMediaSource(section.figure, {
                          width: 1200,
                          crop: 'limit',
                        })
                      : null;
                    const isFigurePortrait =
                      section.figure?.aspectRatio === '3:4';

                    return (
                      <section
                        key={section.id}
                        id={section.id}
                        className={`scroll-mt-24 ${
                          idx === 0 ? 'pb-10' : 'py-10 last:pb-0'
                        }`}
                      >
                        <h2 className="text-xl font-bold tracking-tight text-[#0A0A0A] sm:text-2xl">
                          {section.heading}
                        </h2>

                        <div className="mt-4 space-y-4 text-[15px] leading-[1.85] text-[#27272A] sm:text-base">
                          {section.paragraphs.map((paragraph, pIdx) => (
                            <p key={pIdx}>{paragraph}</p>
                          ))}
                        </div>

                        {section.bullets && section.bullets.length > 0 && (
                          <ul className="mt-6 space-y-2.5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-5">
                            {section.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-3 text-sm leading-relaxed text-[#27272A]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A0A0A]"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {section.figure && resolvedFigure?.src && (
                          <figure
                            className={`mt-7 overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] ${
                              isFigurePortrait
                                ? 'grid grid-cols-1 items-center sm:grid-cols-12'
                                : ''
                            }`}
                          >
                            <div
                              className={
                                isFigurePortrait
                                  ? 'sm:col-span-5'
                                  : 'w-full'
                              }
                            >
                              <img
                                src={resolvedFigure.src}
                                srcSet={resolvedFigure.srcSet}
                                alt={section.figure.alt}
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                className={`block w-full object-cover ${
                                  isFigurePortrait
                                    ? 'max-h-[380px] object-[center_45%]'
                                    : 'aspect-[16/9] object-top'
                                }`}
                              />
                            </div>
                            <figcaption
                              className={`p-5 text-xs leading-relaxed text-[#52525B] ${
                                isFigurePortrait
                                  ? 'sm:col-span-7 sm:p-7'
                                  : 'border-t border-[#E4E4E7]'
                              }`}
                            >
                              <p className="font-semibold text-[#0A0A0A]">
                                {section.figure.caption || section.figure.alt}
                              </p>
                              {isFigurePortrait && (
                                <p className="mt-2 text-sm text-[#52525B]">
                                  Demonstrated end-to-end live on stage at IIIT
                                  Nagpur — combining hands-free voice-emotion
                                  inference, Firebase Cloud Functions + Twilio
                                  SMS alerts, Cloudinary evidence storage, and
                                  the ESP32-S3 hardware pendant.
                                </p>
                              )}
                            </figcaption>
                          </figure>
                        )}
                      </section>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-5 text-base leading-[1.8] text-[#27272A]">
                  {(article.contentParagraphs || []).map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Author & Next Action Bar */}
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] text-[#71717A] uppercase">
                  Written By
                </p>
                <p className="mt-1 text-base font-bold text-[#0A0A0A]">
                  Sham Patil — Software Engineer &amp; App Developer
                </p>
                <p className="mt-1 text-sm text-[#52525B]">
                  Interested in collaborating on Android, AI, or hardware-backed
                  products? Let&apos;s connect.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0A0A0A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#27272A] whitespace-nowrap shrink-0"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
