import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  buildAbsoluteUrl,
  buildBreadcrumbJsonLd,
  usePageMeta,
} from '../hooks/usePageMeta';
import { useHighlightsData } from '../hooks/usePortfolioData';
import type { HighlightCategory, HighlightItem } from '../types/portfolio';
import { HighlightCard } from '../components/highlights/HighlightCard';
import { HighlightStoryModal } from '../components/highlights/HighlightStoryModal';
import { Reveal } from '../components/common/Reveal';

const HIGHLIGHT_CATEGORIES: ('All' | HighlightCategory)[] = [
  'All',
  'Hackathons',
  'Awards & Achievements',
  'Events & Conferences',
  'Startup Journey',
  'Project Milestones',
  'Certificates',
];

export default function Highlights() {
  usePageMeta({
    title: 'Highlights & Achievements — Sham Patil',
    description:
      'Hackathon wins, IIT Madras i.Hub Summit Finalist milestone, Shloki.in founder journey, and technical achievements of Sham Patil.',
    image: '/iitnagpurwinner.jpeg',
    imageAlt: 'Sham Patil Hackathon Victory at IIIT Nagpur',
    keywords:
      'Sham Patil Achievements, 13x Hackathon Winner, IIIT Nagpur Winner, IIT Madras i.Hub Summit Finalist, Shloki.in Founder',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          url: buildAbsoluteUrl('/highlights'),
          name: 'Highlights & Achievements — Sham Patil',
          description:
            'Hackathon victories, national summit showcases, product launches, and engineering milestones of Sham Patil.',
        },
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Highlights', path: '/highlights' },
        ]),
      ],
    },
  });

  const { data: highlights, error, retry } = useHighlightsData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | HighlightCategory
  >('All');
  const [activeStory, setActiveStory] = useState<HighlightItem | null>(null);

  const highlightParam = searchParams.get('highlight');

  useEffect(() => {
    if (!highlightParam) return;
    const match = highlights.find((item) => item.id === highlightParam);
    if (match) {
      setActiveStory(match);
    }
  }, [highlightParam, highlights]);

  const handleCloseStory = () => {
    setActiveStory(null);
    if (highlightParam) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('highlight');
      setSearchParams(nextParams, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return highlights;
    return highlights.filter((item) => item.category === selectedCategory);
  }, [highlights, selectedCategory]);

  return (
    <div className="bg-[#FAFAFA] pb-24 pt-12 sm:pt-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <header className="border-b border-[#E4E4E7] pb-10">
          <p className="text-xs font-medium tracking-[0.14em] text-[#71717A] uppercase">
            Milestones &amp; Recognition
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-5xl">
            Highlights
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg">
            Hackathon victories, national summit showcases, product launches,
            and engineering milestones that define my journey so far.
          </p>

          <div
            role="tablist"
            aria-label="Filter highlights by category"
            className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E4E4E7] bg-white p-1"
          >
            {HIGHLIGHT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === category
                    ? 'bg-[#0A0A0A] text-white'
                    : 'text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#0A0A0A]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </header>

        {error && (
          <div className="mt-8 flex items-center justify-between gap-4 rounded-xl border border-[#E4E4E7] bg-white px-5 py-4 text-sm text-[#52525B]">
            <span>Showing local highlights archive ({error})</span>
            <button
              type="button"
              onClick={retry}
              className="text-xs font-semibold text-[#0A0A0A] underline"
            >
              Retry
            </button>
          </div>
        )}

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <HighlightCard
                highlight={item}
                onSelectStory={setActiveStory}
              />
            </Reveal>
          ))}
        </div>
      </div>

      <HighlightStoryModal
        highlight={activeStory}
        onClose={handleCloseStory}
      />
    </div>
  );
}
