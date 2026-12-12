import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { HighlightItem } from '../../types/portfolio';
import { MediaImage } from '../common/MediaImage';

interface HighlightCardProps {
  highlight: HighlightItem;
  onSelectStory?: (highlight: HighlightItem) => void;
  className?: string;
}

export function HighlightCard({
  highlight,
  onSelectStory,
  className = '',
}: HighlightCardProps) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white transition-all duration-300 hover:border-[#0A0A0A]/30 ${className}`}
    >
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E4E4E7] bg-[#FAFAFA]">
        <MediaImage
          media={highlight.media}
          className="h-full w-full"
          imgClassName="group-hover:scale-[1.03]"
          transform={{ width: 900, crop: 'limit' }}
          smartOrientation
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#71717A]">
          <span className="font-medium text-[#0A0A0A]">
            {highlight.category}
          </span>
          {highlight.date && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{highlight.date}</span>
            </>
          )}
        </div>

        <h3 className="mt-2.5 text-lg font-bold leading-snug tracking-tight text-[#0A0A0A]">
          {highlight.title}
        </h3>

        {highlight.organization && (
          <p className="mt-1 text-xs font-medium text-[#71717A]">
            {highlight.organization}
          </p>
        )}

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#52525B]">
          {highlight.shortDescription}
        </p>

        <div className="mt-5 border-t border-[#E4E4E7] pt-4">
          {highlight.linkUrl ? (
            <a
              href={highlight.linkUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:text-[#3F3F46]"
            >
              <span>{highlight.actionLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : highlight.internalRoute && highlight.actionLabel === 'View Project' ? (
            <Link
              to={highlight.internalRoute}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:text-[#3F3F46]"
            >
              <span>{highlight.actionLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          ) : onSelectStory ? (
            <button
              type="button"
              onClick={() => onSelectStory(highlight)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:text-[#3F3F46]"
            >
              <span>{highlight.actionLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          ) : (
            <Link
              to={highlight.internalRoute || '/highlights'}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:text-[#3F3F46]"
            >
              <span>{highlight.actionLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
