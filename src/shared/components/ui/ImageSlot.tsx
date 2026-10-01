import React, { useState } from 'react';
import { Camera } from 'lucide-react';

export interface ImageSlotProps {
  src?: string;
  alt: string;
  aspectRatio?: '16/9' | '4/3' | '1/1' | '3/2';
  caption?: string;
  credit?: string;
  isIllustrative?: boolean;
  slotLabel?: string;
  className?: string;
  debug?: boolean;
}

/**
 * ImageSlot Component
 * - Fixed aspect ratio frame preventing Cumulative Layout Shift (CLS)
 * - Semantic figure / figcaption structure
 * - Explicit labeling for illustrative diagrams vs. real department media
 * - Clean neutral fallback slot for missing assets awaiting official photos
 */
export const ImageSlot: React.FC<ImageSlotProps> = ({
  src,
  alt,
  aspectRatio = '16/9',
  caption,
  credit,
  isIllustrative = false,
  slotLabel,
  className = '',
  debug = false,
}) => {
  const [loadError, setLoadError] = useState(false);

  const aspectClassMap = {
    '16/9': 'aspect-[16/9]',
    '4/3': 'aspect-[4/3]',
    '1/1': 'aspect-square',
    '3/2': 'aspect-[3/2]',
  };

  const hasImage = Boolean(src && !loadError);

  return (
    <figure className={`flex flex-col space-y-2 ${className}`}>
      <div
        className={`relative w-full ${aspectClassMap[aspectRatio]} overflow-hidden rounded-sm bg-surface-inset border border-border-hairline flex items-center justify-center`}
      >
        {hasImage ? (
          <img
            src={src}
            alt={alt}
            onError={() => setLoadError(true)}
            className="w-full h-full object-cover object-center transition-opacity duration-normal"
            loading="lazy"
          />
        ) : (
          <div className="p-6 text-center flex flex-col items-center justify-center space-y-2 select-none">
            <div className="w-10 h-10 rounded-sm bg-surface flex items-center justify-center border border-border-hairline text-content-tertiary">
              <Camera className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
            </div>
            {slotLabel && (
              <span className="font-mono text-mono-tag uppercase tracking-wider text-content-secondary">
                {slotLabel}
              </span>
            )}
            <span className="text-caption text-content-tertiary max-w-[280px]">
              {alt}
            </span>
            {debug && (
              <span className="font-mono text-[10px] text-accent border border-dashed border-accent/40 px-2 py-0.5 rounded-xs">
                Asset Pending: Drop photo into image slot
              </span>
            )}
          </div>
        )}

        {/* Clear Illustrative Diagram Badge if diagram */}
        {isIllustrative && (
          <div className="absolute top-2.5 right-2.5 bg-surface/90 backdrop-blur-xs border border-border-hairline px-2 py-0.5 rounded-xs font-mono text-[11px] text-content-secondary uppercase tracking-wider">
            Illustrative diagram
          </div>
        )}
      </div>

      {(caption || credit || isIllustrative) && (
        <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-caption text-content-tertiary px-0.5">
          <span className="leading-tight">
            {caption || (isIllustrative ? 'Illustrative architectural diagram' : '')}
          </span>
          {credit && (
            <span className="font-mono text-[11px] text-content-tertiary shrink-0">
              Source: {credit}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
};
