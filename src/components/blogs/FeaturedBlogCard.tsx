import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { BlogArticle } from '../../types/portfolio';
import { resolveMediaSource } from '../../lib/cloudinary';

interface FeaturedBlogCardProps {
  article: BlogArticle;
  priority?: boolean;
}

/**
 * Compact orientation-aware editorial blog card:
 * - Landscape / Horizontal thumbnail: crisp compact image on TOP, concise editorial content BELOW.
 * - Portrait / Vertical thumbnail: crisp framed image on LEFT, concise editorial content RIGHT.
 */
export function FeaturedBlogCard({
  article,
  priority = false,
}: FeaturedBlogCardProps) {
  const [isPortrait, setIsPortrait] = useState(
    article.coverMedia.aspectRatio === '3:4'
  );

  const resolved = resolveMediaSource(article.coverMedia, {
    width: 1200,
    crop: 'limit',
  });
  const isPublished = article.status === 'published';

  const mediaBlock = (
    <Link
      to={`/blogs/${article.slug}`}
      aria-label={`Read ${article.title}`}
      className={`relative block w-full overflow-hidden bg-[#F4F4F5] ${
        isPortrait
          ? 'h-[240px] border-b border-[#E4E4E7] sm:h-[280px] lg:col-span-4 lg:h-full lg:min-h-[290px] lg:border-b-0 lg:border-r'
          : 'h-[200px] border-b border-[#E4E4E7] sm:h-[250px]'
      }`}
    >
      {resolved.src && (
        <img
          src={resolved.src}
          srcSet={resolved.srcSet}
          sizes="(max-width: 1024px) 100vw, 820px"
          alt={article.coverMedia.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={(e) => {
            const { naturalWidth, naturalHeight } = e.currentTarget;
            if (naturalWidth > 0 && naturalHeight > 0) {
              setIsPortrait(naturalHeight > naturalWidth);
            }
          }}
          className={`h-full w-full object-cover ${
            isPortrait ? 'object-[center_45%]' : 'object-top'
          } transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
        />
      )}
    </Link>
  );

  const contentBlock = (
    <div
      className={`flex flex-col justify-between p-5 sm:p-6 ${
        isPortrait ? 'lg:col-span-8' : ''
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#71717A]">
          <span className="font-semibold text-[#0A0A0A]">
            {article.category}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {isPublished
              ? article.publishedDate || 'Published'
              : 'Featured Engineering Note'}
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

        <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-[#0A0A0A] sm:text-2xl">
          <Link
            to={`/blogs/${article.slug}`}
            className="transition-colors hover:text-[#3F3F46]"
          >
            {article.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#3F3F46] line-clamp-2">
          {article.excerpt}
        </p>

        {article.techStack && article.techStack.length > 0 && (
          <p className="mt-3.5 truncate text-xs font-medium text-[#71717A]">
            {article.techStack.slice(0, 6).join(' · ')}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E7] pt-4">
        <Link
          to={`/blogs/${article.slug}`}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27272A] whitespace-nowrap shrink-0 sm:text-sm"
        >
          <span>Read Full Article</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        {article.projectSlug && (
          <Link
            to={`/projects/${article.projectSlug}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#52525B] transition-colors hover:text-[#0A0A0A] whitespace-nowrap shrink-0"
          >
            <span>Explore SurakshaVaani Project</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div
      className={
        isPortrait
          ? 'grid grid-cols-1 items-stretch lg:grid-cols-12'
          : 'flex flex-col'
      }
    >
      {mediaBlock}
      {contentBlock}
    </div>
  );
}
