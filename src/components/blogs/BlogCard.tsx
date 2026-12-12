import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { BlogArticle } from '../../types/portfolio';
import { MediaImage } from '../common/MediaImage';

interface BlogCardProps {
  article: BlogArticle;
}

export function BlogCard({ article }: BlogCardProps) {
  const isPublished = article.status === 'published';

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white transition-all duration-300 hover:border-[#0A0A0A]/30 hover:shadow-[0_12px_28px_rgba(0,0,0,0.05)]">
      <Link
        to={`/blogs/${article.slug}`}
        className="block aspect-[4/3] w-full overflow-hidden border-b border-[#E4E4E7]"
      >
        <MediaImage
          media={article.coverMedia}
          className="h-full w-full"
          imgClassName="group-hover:scale-[1.03]"
          transform={{ width: 800, height: 600, crop: 'fill' }}
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#71717A]">
          <span className="font-medium text-[#0A0A0A]">{article.category}</span>
          <span aria-hidden="true">·</span>
          {isPublished ? (
            <>
              <span className="tabular-nums">
                {article.publishedDate || 'Published'}
              </span>
              {article.readingTime && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{article.readingTime}</span>
                </>
              )}
            </>
          ) : (
            <span>Upcoming Draft · Topic Outline</span>
          )}
        </div>

        <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-[#0A0A0A]">
          <Link
            to={`/blogs/${article.slug}`}
            className="transition-colors hover:text-[#3F3F46]"
          >
            {article.title}
          </Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#52525B]">
          {article.excerpt}
        </p>

        <div className="mt-5 border-t border-[#E4E4E7] pt-4">
          <Link
            to={`/blogs/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] transition-colors group-hover:text-[#3F3F46]"
          >
            <span>{isPublished ? 'Read Article' : 'View Topic Outline'}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
