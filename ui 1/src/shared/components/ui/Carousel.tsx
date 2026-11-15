import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselProps {
  children: React.ReactNode[];
  ariaLabel: string;
  className?: string;
}

/**
 * Accessible Carousel Component
 * Strict accessibility rules:
 * - NO auto-rotation
 * - Clear previous/next keyboard triggers
 * - ARIA live regions indicating active slide index
 */
export const Carousel: React.FC<CarouselProps> = ({
  children,
  ariaLabel,
  className = '',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const total = children.length;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      className={`space-y-4 ${className}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="text-caption font-mono text-content-tertiary">
          <span>Item {currentIndex + 1} of {total}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            aria-label="Previous item"
            className="p-2 rounded-full bg-surface border border-border-subtle hover:border-border-strong text-content-primary hover:text-accent transition-colors duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2]" aria-hidden="true" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next item"
            className="p-2 rounded-full bg-surface border border-border-subtle hover:border-border-strong text-content-primary hover:text-accent transition-colors duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
          >
            <ChevronRight className="w-4 h-4 stroke-[2]" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        aria-live="polite"
        className="relative overflow-hidden rounded-md"
      >
        <div
          className="flex transition-transform duration-normal ease-apple"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {children.map((child, idx) => (
            <div
              key={idx}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${total}`}
              className="w-full shrink-0"
            >
              {child}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
