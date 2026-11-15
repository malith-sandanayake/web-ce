import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'text';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

/**
 * Button Component
 * Reusable token-based button component.
 * Respects focus-visible, keyboard navigation, and WCAG AA contrast.
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-sm transition-all duration-normal ease-apple focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeStyles = {
    sm: 'text-caption px-3 py-1.5 gap-1.5',
    md: 'text-body-sm px-4 py-2 gap-2',
    lg: 'text-body px-6 py-3 gap-2.5',
  };

  const variantStyles = {
    primary:
      'bg-accent text-white hover:bg-accent-hover shadow-subtle hover:shadow-card active:scale-[0.99]',
    secondary:
      'bg-surface text-content-primary border border-border-subtle hover:border-border-strong hover:bg-surface-subtle active:scale-[0.99]',
    text:
      'bg-transparent text-content-primary hover:text-accent hover:underline underline-offset-4 px-2 py-1',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
