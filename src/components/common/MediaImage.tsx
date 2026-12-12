import { useState } from 'react';
import {
  resolveMediaSource,
  type CloudinaryTransformOptions,
} from '../../lib/cloudinary';
import type { MediaAsset } from '../../types/portfolio';

interface MediaImageProps {
  media: MediaAsset;
  className?: string;
  imgClassName?: string;
  transform?: CloudinaryTransformOptions;
  priority?: boolean;
  showCaptionBadge?: boolean;
  sizes?: string;
  smartOrientation?: boolean;
}

function EditorialVisualPlate({
  variant = 'architecture',
  title,
}: {
  variant?: MediaAsset['plateVariant'];
  title: string;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F4F4F5] p-6 text-[#0A0A0A]">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
      >
        {variant === 'blueprint' && (
          <g stroke="#0A0A0A" strokeWidth="0.9" fill="none">
            <rect x="36" y="36" width="328" height="228" />
            <rect x="36" y="36" width="164" height="128" />
            <rect x="200" y="36" width="164" height="84" />
            <rect x="200" y="120" width="90" height="144" />
            <line x1="36" y1="200" x2="200" y2="200" strokeDasharray="4 4" />
            <circle cx="118" cy="100" r="32" />
            <path d="M 290 120 A 74 74 0 0 1 364 194" />
          </g>
        )}
        {variant === 'monolith' && (
          <g stroke="#0A0A0A" strokeWidth="1" fill="none">
            <rect x="52" y="48" width="54" height="204" fill="#0A0A0A" fillOpacity="0.18" />
            <rect x="132" y="28" width="72" height="244" fill="#0A0A0A" fillOpacity="0.28" />
            <rect x="228" y="68" width="58" height="184" fill="#0A0A0A" fillOpacity="0.14" />
            <rect x="308" y="96" width="44" height="156" />
            <line x1="20" y1="252" x2="380" y2="252" />
          </g>
        )}
        {variant === 'grid' && (
          <g stroke="#0A0A0A" strokeWidth="0.8" fill="none">
            {[40, 100, 160, 220, 280, 340].map((x) => (
              <line key={`v-${x}`} x1={x} y1="20" x2={x} y2="280" />
            ))}
            {[40, 90, 140, 190, 240].map((y) => (
              <line key={`h-${y}`} x1="20" y1={y} x2="380" y2={y} />
            ))}
            <rect x="100" y="90" width="120" height="100" fill="#0A0A0A" fillOpacity="0.16" />
          </g>
        )}
        {variant === 'certificate' && (
          <g stroke="#0A0A0A" strokeWidth="0.9" fill="none">
            <rect x="34" y="34" width="332" height="232" />
            <rect x="46" y="46" width="308" height="208" strokeDasharray="3 3" />
            <circle cx="300" cy="196" r="28" />
            <circle cx="300" cy="196" r="18" />
            <line x1="72" y1="104" x2="230" y2="104" />
            <line x1="72" y1="128" x2="280" y2="128" />
            <line x1="72" y1="152" x2="210" y2="152" />
          </g>
        )}
        {(variant === 'architecture' || variant === 'editorial') && (
          <g stroke="#0A0A0A" strokeWidth="0.9" fill="none">
            <line x1="0" y1="240" x2="400" y2="60" />
            <line x1="0" y1="180" x2="320" y2="0" />
            <rect x="48" y="48" width="180" height="204" />
            <rect x="228" y="96" width="124" height="156" fill="#0A0A0A" fillOpacity="0.12" />
            <circle cx="138" cy="150" r="56" />
          </g>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#71717A]">
        <span>Cloudinary Asset Slot</span>
        <span>Configurable</span>
      </div>

      <div className="relative z-10 mt-auto max-w-[85%]">
        <p className="text-sm font-semibold tracking-tight text-[#0A0A0A] line-clamp-2">
          {title}
        </p>
      </div>
    </div>
  );
}

export function MediaImage({
  media,
  className = '',
  imgClassName = '',
  transform,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  smartOrientation = false,
}: MediaImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);
  const resolved = resolveMediaSource(media, transform);

  if (!resolved.src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#F4F4F5] ${className}`}
        role="img"
        aria-label={media.alt}
      >
        <EditorialVisualPlate
          variant={media.plateVariant}
          title={media.caption || media.alt}
        />
      </div>
    );
  }

  const fitClass = smartOrientation && isPortrait ? 'object-contain' : 'object-cover';
  const bgClass = smartOrientation && isPortrait ? 'bg-[#FAFAFA]' : 'bg-[#F4F4F5]';

  return (
    <div className={`relative overflow-hidden ${bgClass} ${className}`}>
      <img
        src={resolved.src}
        srcSet={resolved.srcSet}
        sizes={resolved.srcSet ? sizes : undefined}
        alt={media.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onLoad={(e) => {
          if (smartOrientation) {
            setIsPortrait(
              e.currentTarget.naturalHeight > e.currentTarget.naturalWidth
            );
          }
        }}
        onError={() => setHasError(true)}
        className={`h-full w-full ${fitClass} transition-transform duration-500 ease-out ${imgClassName}`}
      />
    </div>
  );
}
