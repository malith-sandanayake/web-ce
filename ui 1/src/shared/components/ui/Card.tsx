import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverable = false,
  ...props
}) => {
  return (
    <div
      className={`bg-surface border border-border-hairline rounded-md shadow-subtle ${
        hoverable ? 'hover:border-border-strong hover:shadow-card transition-all duration-normal ease-apple' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
