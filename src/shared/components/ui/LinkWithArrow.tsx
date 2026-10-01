import React from 'react';
import { ArrowRight } from 'lucide-react';

interface LinkWithArrowProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  variant?: 'default' | 'subtle';
  className?: string;
}

/**
 * LinkWithArrow
 * Apple-style call-to-action link featuring a trailing arrow with smooth translation on hover.
 */
export const LinkWithArrow: React.FC<LinkWithArrowProps> = ({
  href,
  children,
  variant = 'default',
  className = '',
  ...props
}) => {
  const isDefault = variant === 'default';

  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-1.5 font-medium transition-colors duration-fast ease-apple focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
        isDefault
          ? 'text-accent hover:text-accent-hover text-body-sm'
          : 'text-content-secondary hover:text-content-primary text-caption'
      } ${className}`}
      {...props}
    >
      <span>{children}</span>
      <ArrowRight
        className="w-4 h-4 transition-transform duration-normal ease-apple group-hover:translate-x-1 stroke-[2]"
        aria-hidden="true"
      />
    </a>
  );
};
