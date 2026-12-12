import {
  buildAbsoluteUrl,
  buildBreadcrumbJsonLd,
  usePageMeta,
} from '../hooks/usePageMeta';
import { useBlogsData } from '../hooks/usePortfolioData';
import { FeaturedBlogCard } from '../components/blogs/FeaturedBlogCard';
import { Reveal } from '../components/common/Reveal';

export default function Blogs() {
  usePageMeta({
    title: 'Blog — Building SurakshaVaani | Sham Patil',
    description:
      'In-depth engineering blog on Building SurakshaVaani: Voice-Emotion AI trained on 10,000+ Kaggle samples, Firebase Cloud Functions, Twilio SMS, and ESP32-S3 hardware.',
    image: '/safewani.png',
    imageAlt: 'Building SurakshaVaani engineering blog cover',
    keywords:
      'Sham Patil Blog, SurakshaVaani Engineering Blog, Voice Emotion AI, ESP32-S3 SOS, Firebase Cloud Functions, Twilio SMS Alert',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Blog',
          url: buildAbsoluteUrl('/blogs'),
          name: 'Blog & Engineering Notes — Sham Patil',
          description:
            'Technical write-ups on AI, Android, RAG, and IoT systems by Sham Patil.',
          author: {
            '@type': 'Person',
            '@id': `${buildAbsoluteUrl('/')}#person`,
            name: 'Sham Patil',
          },
        },
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blogs', path: '/blogs' },
        ]),
      ],
    },
  });

  const { data: articles, error, retry } = useBlogsData();
  const featuredArticle =
    articles.find((a) => a.id === 'building-surakshavaani-ai-safety') ||
    articles[0] ||
    null;

  return (
    <div className="bg-[#FAFAFA] pb-24 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <header className="border-b border-[#E4E4E7] pb-10">
          <p className="text-xs font-medium tracking-[0.14em] text-[#71717A] uppercase">
            Thinking · Building · Sharing
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-5xl">
            Blog &amp; Engineering Notes
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg">
            Deep technical write-up of SurakshaVaani — our 1st Prize IIIT Nagpur
            Hackathon winning AI women safety platform.
          </p>
        </header>

        {error && (
          <div className="mt-8 flex items-center justify-between gap-4 rounded-xl border border-[#E4E4E7] bg-white px-5 py-4 text-sm text-[#52525B]">
            <span>Showing local blog archive ({error})</span>
            <button
              type="button"
              onClick={retry}
              className="text-xs font-semibold text-[#0A0A0A] underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Compact Orientation-Aware Feature Card */}
        {featuredArticle && (
          <Reveal className="mt-8">
            <article className="group max-w-[780px] overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-[0_14px_38px_rgba(0,0,0,0.06)] transition-[border-color,box-shadow] duration-300 hover:border-[#0A0A0A]/40">
              <FeaturedBlogCard article={featuredArticle} priority />
            </article>
          </Reveal>
        )}
      </div>
    </div>
  );
}
