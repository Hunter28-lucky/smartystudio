import type { CSSProperties } from 'react';
import { resolveMedia } from '../lib/media';

interface OptimizedImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  pictureClassName?: string;
  style?: CSSProperties;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  thumbOnly?: boolean;
}

export function OptimizedImage({
  src,
  alt,
  sizes,
  className,
  pictureClassName,
  style,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  thumbOnly = false,
}: OptimizedImageProps) {
  const media = resolveMedia(src);

  if (thumbOnly || !media.avifSrcSet) {
    return (
      <picture className={pictureClassName}>
        {media.smallAvif !== media.smallWebp && (
          <source type="image/avif" srcSet={media.smallAvif} />
        )}
        <img
          src={media.smallWebp}
          alt={alt}
          width={media.width}
          height={media.height}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          className={className}
          style={style}
        />
      </picture>
    );
  }

  return (
    <picture className={pictureClassName}>
      <source type="image/avif" srcSet={media.avifSrcSet} sizes={sizes} />
      <img
        src={media.fallbackSrc}
        srcSet={media.webpSrcSet}
        sizes={sizes}
        alt={alt}
        width={media.width}
        height={media.height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        className={className}
        style={style}
      />
    </picture>
  );
}
