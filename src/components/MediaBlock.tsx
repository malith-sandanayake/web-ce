import React, { useState } from 'react';
import { Cpu } from 'lucide-react';

interface MediaBlockProps {
  src?: string;
  alt: string;
  aspectRatio?: '16:9' | '1:1' | '4:3';
  focalPoint?: { x: number; y: number };
  className?: string;
}

/**
 * MediaBlock Component
 * Enforces strict fixed aspect ratios (default 16:9) with graceful neutral SVG fallback.
 */
export const MediaBlock: React.FC<MediaBlockProps> = ({
  src,
  alt,
  aspectRatio = '16:9',
  focalPoint,
  className = '',
}) => {
  const [hasError, setHasError] = useState(!src);

  const ratioClass = {
    '16:9': 'aspect-[16/9]',
    '1:1': 'aspect-square',
    '4:3': 'aspect-[4/3]',
  }[aspectRatio];

  const objectPosition = focalPoint
    ? `${focalPoint.x * 100}% ${focalPoint.y * 100}%`
    : 'center';

  return (
    <div
      className={`relative overflow-hidden bg-surface-inset border border-border-hairline rounded-md ${ratioClass} ${className}`}
    >
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          style={{ objectPosition }}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-transform duration-normal ease-apple group-hover:scale-[1.02]"
          loading="lazy"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-surface-subtle text-content-tertiary">
          <Cpu className="w-8 h-8 mb-2 stroke-[1.5] text-accent/50" aria-hidden="true" />
          <span className="font-mono text-mono-tag uppercase tracking-wide">
            {alt || 'Engineering Asset Placeholder'}
          </span>
        </div>
      )}
    </div>
  );
};
