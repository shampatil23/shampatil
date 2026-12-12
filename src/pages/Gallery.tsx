import { useMemo, useState } from 'react';
import {
  buildAbsoluteUrl,
  buildBreadcrumbJsonLd,
  usePageMeta,
} from '../hooks/usePageMeta';
import { useGalleryData } from '../hooks/usePortfolioData';
import { GalleryLightbox } from '../components/gallery/GalleryLightbox';
import { resolveMediaSource } from '../lib/cloudinary';

export default function Gallery() {
  usePageMeta({
    title: 'Gallery — Sham Patil | Hackathons, Awards & Projects',
    description:
      'Visual gallery of Sham Patil — 13× Hackathon Winner moments, IIT Madras i.Hub Summit, SKN IEEE TECHMYST, JSPM RSCOE, and production app showcases.',
    image: '/iitnagpurwinner.jpeg',
    imageAlt: 'Sham Patil Hackathon Awards & Product Visual Gallery',
    keywords:
      'Sham Patil Gallery, Hackathon Photos, IIT Madras i.Hub Summit, IIIT Nagpur Hackathon, SurakshaVaani Showcase',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ImageGallery',
          url: buildAbsoluteUrl('/gallery'),
          name: 'Sham Patil Visual Gallery',
          description:
            'Hackathon wins, engineering events, and product showcase photographs by Sham Patil.',
          author: {
            '@type': 'Person',
            '@id': `${buildAbsoluteUrl('/')}#person`,
            name: 'Sham Patil',
          },
        },
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ]),
      ],
    },
  });

  const { data: items } = useGalleryData();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Only show entries that have a real image source (no placeholder text cards)
  const imageItems = useMemo(
    () =>
      items.filter((item) => {
        if (item.media.isPlaceholder) return false;
        const resolved = resolveMediaSource(item.media);
        return Boolean(resolved.src);
      }),
    [items]
  );

  return (
    <div className="bg-[#FAFAFA] py-10 sm:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        {/* Semantic H1 preserved for SEO & screen readers while keeping visual layout 100% image-only */}
        <h1 className="sr-only">Sham Patil — Photography &amp; Project Gallery</h1>

        {/* Pure Image-Only Masonry Wall — Zero Visible Text */}
        <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
          {imageItems.map((item, idx) => {
            const resolved = resolveMediaSource(item.media, {
              width: 1200,
              crop: 'limit',
            });
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={item.media.alt || item.title}
                className="group block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:border-[#0A0A0A]/40 hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
              >
                <img
                  src={resolved.src || undefined}
                  srcSet={resolved.srcSet}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  alt={item.media.alt || item.title}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="block h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>
            );
          })}
        </div>
      </div>

      <GalleryLightbox
        items={imageItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
