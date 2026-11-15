import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  isEditorial?: boolean;
  className?: string;
}

/**
 * SectionHeader Component
 * Paced section intro with mono eyebrow, large title, and constrained 68ch description.
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  isEditorial = false,
  className = '',
}) => {
  const isCentered = align === 'center';

  return (
    <div
      className={`space-y-3 mb-10 md:mb-14 ${
        isCentered ? 'text-center mx-auto' : ''
      } ${className}`}
    >
      {eyebrow && (
        <div className="font-mono text-mono-tag uppercase tracking-widest text-accent font-medium">
          {eyebrow}
        </div>
      )}
      <h2
        className={`text-display-section font-semibold tracking-tight text-content-primary leading-[1.15] ${
          isEditorial ? 'font-serif font-normal italic' : ''
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-body text-content-secondary max-w-prose leading-relaxed ${
            isCentered ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
