import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import type { HighlightItem } from '../../types/portfolio';
import { MediaImage } from '../common/MediaImage';

interface HighlightStoryModalProps {
  highlight: HighlightItem | null;
  onClose: () => void;
}

export function HighlightStoryModal({
  highlight,
  onClose,
}: HighlightStoryModalProps) {
  useEffect(() => {
    if (!highlight) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [highlight, onClose]);

  if (!highlight) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="highlight-story-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E4E4E7] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex h-[320px] w-full items-center justify-center overflow-hidden border-b border-[#E4E4E7] bg-[#FAFAFA] sm:h-[400px]">
          <MediaImage
            media={highlight.media}
            className="h-full w-full"
            transform={{ width: 1400, crop: 'limit' }}
            smartOrientation
            priority
          />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close highlight story"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E4E7] bg-white/95 text-[#0A0A0A] shadow-sm transition-colors hover:bg-[#F4F4F5]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#71717A]">
            <span className="font-semibold text-[#0A0A0A]">
              {highlight.category}
            </span>
            {highlight.organization && (
              <>
                <span aria-hidden="true">·</span>
                <span>{highlight.organization}</span>
              </>
            )}
            {highlight.date && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{highlight.date}</span>
              </>
            )}
          </div>

          <h3
            id="highlight-story-title"
            className="mt-3 text-2xl font-bold tracking-tight text-[#0A0A0A]"
          >
            {highlight.title}
          </h3>

          <p className="mt-4 text-base leading-relaxed text-[#52525B]">
            {highlight.fullStory}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4E7] pt-5">
            {highlight.linkUrl ? (
              <a
                href={highlight.linkUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] hover:underline"
              >
                <span>Open Related Post</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : highlight.internalRoute ? (
              <Link
                to={highlight.internalRoute}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] hover:underline"
              >
                <span>Explore Related Page</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#D4D4D8] px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#F4F4F5]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
