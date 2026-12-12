import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { HighlightItem } from '../types/portfolio';
import { SectionHeader } from '../components/common/SectionHeader';
import { Reveal } from '../components/common/Reveal';
import { HighlightCard } from '../components/highlights/HighlightCard';
import { HighlightStoryModal } from '../components/highlights/HighlightStoryModal';

interface HighlightsCarouselProps {
  highlights: HighlightItem[];
}

export function HighlightsCarousel({ highlights }: HighlightsCarouselProps) {
  const featured = highlights.filter((item) => item.featuredOnHome);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedStory, setSelectedStory] = useState<HighlightItem | null>(null);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0 });

  const updateActiveSlide = useCallback(() => {
    const el = trackRef.current;
    if (!el || featured.length === 0) return;
    const firstCard = el.querySelector<HTMLElement>('[data-slide-card]');
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 24; // card width + gap-6
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.max(0, Math.min(featured.length - 1, idx)));
  }, [featured.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateActiveSlide, { passive: true });
    return () => el.removeEventListener('scroll', updateActiveSlide);
  }, [updateActiveSlide]);

  const scrollToSlide = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(featured.length - 1, index));
    const firstCard = el.querySelector<HTMLElement>('[data-slide-card]');
    const step = firstCard ? firstCard.offsetWidth + 24 : 360;
    el.scrollTo({ left: clamped * step, behavior: 'smooth' });
    setActiveIndex(clamped);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.25;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const endDrag = () => {
    dragState.current.isDown = false;
  };

  return (
    <section
      aria-labelledby="highlights-carousel-heading"
      className="border-b border-[#E4E4E7] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal>
          <SectionHeader
            label="Featured"
            heading="Moments That Define My Journey"
            description="Key achievements, events and experiences from my journey."
            action={
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToSlide(activeIndex - 1)}
                    disabled={activeIndex === 0}
                    aria-label="Previous highlight"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4D4D8] bg-white text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSlide(activeIndex + 1)}
                    disabled={activeIndex >= featured.length - 1}
                    aria-label="Next highlight"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4D4D8] bg-white text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <Link
                  to="/highlights"
                  className="hidden min-h-[44px] items-center gap-2 rounded-xl border border-[#D4D4D8] bg-white px-4 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] sm:inline-flex whitespace-nowrap shrink-0"
                >
                  <span>All Highlights</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            }
          />
        </Reveal>

        {/* Horizontal Swipe/Drag Track — No Autoplay */}
        <div
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          className="no-scrollbar mt-10 flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto pb-4 active:cursor-grabbing"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured highlights carousel"
        >
          {featured.map((item) => (
            <div
              key={item.id}
              data-slide-card
              className="w-[84vw] max-w-[360px] shrink-0 snap-start sm:w-[350px]"
            >
              <HighlightCard
                highlight={item}
                onSelectStory={setSelectedStory}
              />
            </div>
          ))}
        </div>

        {/* Slide Indicators & Mobile CTA */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Highlight slide indicators"
          >
            {featured.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                aria-label={`Go to slide ${idx + 1}: ${item.title}`}
                onClick={() => scrollToSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  activeIndex === idx
                    ? 'w-8 bg-[#0A0A0A]'
                    : 'w-2.5 bg-[#D4D4D8] hover:bg-[#A1A1AA]'
                }`}
              />
            ))}
          </div>

          <Link
            to="/highlights"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] sm:hidden"
          >
            <span>View All Highlights</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <HighlightStoryModal
        highlight={selectedStory}
        onClose={() => setSelectedStory(null)}
      />
    </section>
  );
}
