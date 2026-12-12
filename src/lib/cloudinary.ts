import type { MediaAsset } from '../types/portfolio';

const CLOUDINARY_CLOUD_NAME =
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim() || '';
const CLOUDINARY_FOLDER =
  import.meta.env.VITE_CLOUDINARY_FOLDER?.trim() || 'sham-patil-portfolio';
const CLOUDINARY_UPLOAD_PRESET =
  import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET?.trim() || '';

export const isCloudinaryConfigured = Boolean(CLOUDINARY_CLOUD_NAME);
export const isCloudinaryUploadConfigured = Boolean(
  CLOUDINARY_CLOUD_NAME && CLOUDINARY_UPLOAD_PRESET
);

export interface UploadedImageResult {
  cloudinaryPublicId: string;
  fallbackSrc: string;
  mode: 'cloudinary' | 'local';
}

function readAndOptimizeLocally(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Selected file is not a valid image.'));
      img.onload = () => {
        const maxWidth = 1400;
        const maxHeight = 1400;
        let { width, height } = img;
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Uploads an image via Cloudinary unsigned upload preset when configured,
 * or creates a canvas-optimized local preview asset so the Admin uploader
 * works seamlessly before Cloudinary credentials are connected.
 */
export async function uploadPortfolioImage(
  file: File
): Promise<UploadedImageResult> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose an image file (JPEG, PNG, or WebP).');
  }

  if (isCloudinaryUploadConfigured) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    formData.append('folder', CLOUDINARY_FOLDER);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error('Cloudinary upload failed. Check your upload preset and cloud name.');
    }

    const payload = (await response.json()) as {
      public_id: string;
      secure_url: string;
    };

    return {
      cloudinaryPublicId: payload.public_id,
      fallbackSrc: payload.secure_url,
      mode: 'cloudinary',
    };
  }

  const optimizedDataUrl = await readAndOptimizeLocally(file);
  return {
    cloudinaryPublicId: '',
    fallbackSrc: optimizedDataUrl,
    mode: 'local',
  };
}

export interface CloudinaryTransformOptions {
  width?: number;
  height?: number;
  crop?: 'fill' | 'fit' | 'scale' | 'limit';
  gravity?: 'auto' | 'face' | 'center';
  quality?: 'auto' | 'auto:good' | 'auto:best';
  format?: 'auto' | 'webp' | 'avif';
  grayscale?: boolean;
}

/**
 * Builds an optimized Cloudinary delivery URL from a configured publicId.
 * Returns null if Cloudinary is not configured or no publicId is provided.
 */
export function buildCloudinaryUrl(
  publicId?: string,
  options: CloudinaryTransformOptions = {}
): string | null {
  if (!isCloudinaryConfigured || !publicId) {
    return null;
  }

  const normalizedId = publicId.includes('/')
    ? publicId.replace(/^\/+/, '')
    : `${CLOUDINARY_FOLDER}/${publicId}`;

  const transforms: string[] = [
    `f_${options.format ?? 'auto'}`,
    `q_${options.quality ?? 'auto'}`,
  ];

  if (options.width) transforms.push(`w_${options.width}`);
  if (options.height) transforms.push(`h_${options.height}`);
  if (options.crop) transforms.push(`c_${options.crop}`);
  if (options.gravity) transforms.push(`g_${options.gravity}`);
  if (options.grayscale) transforms.push('e_grayscale');

  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transforms.join(',')}/${normalizedId}`;
}

/**
 * Generates responsive srcset widths for Cloudinary-hosted assets.
 */
export function buildCloudinarySrcSet(
  publicId?: string,
  widths: number[] = [480, 800, 1200, 1600],
  options: Omit<CloudinaryTransformOptions, 'width'> = {}
): string | undefined {
  if (!isCloudinaryConfigured || !publicId) {
    return undefined;
  }
  return widths
    .map((width) => {
      const url = buildCloudinaryUrl(publicId, { ...options, width });
      return url ? `${url} ${width}w` : '';
    })
    .filter(Boolean)
    .join(', ');
}

/**
 * Resolves the final image source for any MediaAsset:
 * 1. Cloudinary URL (if VITE_CLOUDINARY_CLOUD_NAME + cloudinaryPublicId are set)
 * 2. Local fallback image path (if provided)
 * 3. null (component renders a clean monochrome editorial visual plate)
 */
export function resolveMediaSource(
  media: MediaAsset,
  options: CloudinaryTransformOptions = {}
): {
  src: string | null;
  srcSet?: string;
  isCloudinary: boolean;
} {
  const cloudUrl = buildCloudinaryUrl(media.cloudinaryPublicId, options);
  if (cloudUrl) {
    return {
      src: cloudUrl,
      srcSet: buildCloudinarySrcSet(media.cloudinaryPublicId, undefined, options),
      isCloudinary: true,
    };
  }

  if (media.fallbackSrc) {
    return {
      src: media.fallbackSrc,
      isCloudinary: false,
    };
  }

  return {
    src: null,
    isCloudinary: false,
  };
}
