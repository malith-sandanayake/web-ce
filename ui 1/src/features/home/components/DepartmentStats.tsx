import React from 'react';
import { StatItem } from '@/features/home/types';

export interface DepartmentStatsProps {
  stats: StatItem[];
}

export const DepartmentStats: React.FC<DepartmentStatsProps> = ({ stats }) => {
  return (
    <section
      aria-label="Department Key Metrics"
      className="max-w-default mx-auto px-4 sm:px-6 mb-20"
    >
      <div className="border-y border-border-hairline py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.id} className="space-y-1">
              <div className="font-mono text-display-section font-semibold text-content-primary tracking-tight">
                {stat.value}
              </div>
              <div className="font-medium text-body-sm text-content-primary">
                {stat.label}
              </div>
              <p className="text-caption text-content-secondary leading-snug">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
