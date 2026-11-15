import React from 'react';

interface MonoTagProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'outline';
  className?: string;
}

/**
 * MonoTag Component
 * Engineering accent: JetBrains Mono uppercase badge for course codes, batch numbers, and tech stacks.
 * Never used for general body text.
 */
export const MonoTag: React.FC<MonoTagProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  const variantStyles = {
    default: 'bg-surface-inset text-content-secondary border border-border-hairline',
    accent: 'bg-accent-subtle text-accent border border-accent/20 font-medium',
    outline: 'bg-transparent text-content-tertiary border border-border-strong',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full font-mono text-mono-tag tracking-wide uppercase ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
