import type { ImageAsset } from '../config/site';

interface ResponsiveImageProps {
  asset: ImageAsset;
  sizes?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  priority?: boolean;
}

/**
 * WebP-first responsive image with a JPEG fallback, intrinsic dimensions to
 * prevent layout shift, and descriptive alt text from the central config.
 */
export function ResponsiveImage({
  asset,
  sizes,
  className,
  loading = 'lazy',
  priority = false,
}: ResponsiveImageProps) {
  return (
    <picture>
      <source type="image/webp" srcSet={asset.webpSrcSet} sizes={sizes} />
      <img
        className={className}
        src={asset.fallback}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading={loading}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        draggable={false}
      />
    </picture>
  );
}
