import React from 'react';
import { StatItem } from '@/features/home/types';
import { DataStatusBadge } from './DataStatusBadge';

interface StatBlockProps {
  stat: StatItem;
  className?: string;
}

/**
 * StatBlock Component
 * Inspired by CMU SCS "By the Numbers".
 * Displays high-contrast metric with data status badge.
 */
export const StatBlock: React.FC<StatBlockProps> = ({ stat, className = '' }) => {
  return (
    <div
      className={`p-6 bg-surface border border-border-hairline rounded-md shadow-subtle hover:border-border-strong transition-all duration-normal ease-apple ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="font-mono text-mono-tag uppercase tracking-wide text-content-tertiary">
          Metric
        </span>
        <DataStatusBadge
          status={stat.dataStatus}
          sourceUrl={stat.sourceUrl}
          sourceFile={stat.sourceFile}
        />
      </div>
      <div className="text-display-section font-semibold tracking-tight text-content-primary mb-1">
        {stat.value}
      </div>
      <div className="font-medium text-body text-content-primary mb-1">{stat.label}</div>
      {stat.description && (
        <div className="text-caption text-content-secondary leading-normal">
          {stat.description}
        </div>
      )}
    </div>
  );
};
