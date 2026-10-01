import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Achievement } from '@/features/achievements/types';

export interface RecentHonorsProps {
  achievements: Achievement[];
}

export const RecentHonors: React.FC<RecentHonorsProps> = ({ achievements }) => {
  const formatDDMMYYYY = (isoDate: string) => {
    const parts = isoDate.split('-');
    if (parts.length === 3) {
      return `${parts[2]}.${parts[1]}.${parts[0]}`;
    }
    return isoDate;
  };

  return (
    <section
      aria-label="Recent Competition Victories and Honors"
      className="max-w-default mx-auto px-4 sm:px-6 mb-24"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-6 pb-4 border-b border-border-hairline">
        <div>
          <h2 className="text-display-section font-semibold tracking-tight text-content-primary">
            Recent Competition Honors & Victories
          </h2>
          <p className="text-body-sm text-content-secondary mt-1">
            Verified national contest results, robotics hackathons, and algorithmic competitions.
          </p>
        </div>
        <span className="font-mono text-caption text-content-tertiary">
          Chronological Archive • Strict DD.MM.YYYY
        </span>
      </div>

      <div className="divide-y divide-border-hairline border-t border-b border-border-hairline">
        {achievements.map((ach) => (
          <div
            key={ach.id}
            className="py-5 flex flex-col md:flex-row md:items-baseline justify-between gap-4 hover:bg-surface-subtle transition-colors px-2 rounded-xs"
          >
            <div className="md:w-48 shrink-0 flex items-center gap-3">
              <time
                dateTime={ach.dateAwarded}
                className="font-mono text-body-sm font-medium text-content-tertiary"
              >
                {formatDDMMYYYY(ach.dateAwarded)}
              </time>
              <span className="px-2 py-0.5 rounded-full text-mono-tag font-mono uppercase bg-accent-subtle text-accent border border-accent/20">
                {ach.positionTier}
              </span>
            </div>

            <div className="flex-1 space-y-1">
              <div className="font-semibold text-body-lg text-content-primary">
                {ach.competitionName}
              </div>
              <div className="text-body-sm text-content-secondary">
                <strong>{ach.teamName}</strong> — {ach.projectTitle}
              </div>
              <p className="text-caption text-content-tertiary leading-relaxed max-w-prose">
                {ach.summary}
              </p>
            </div>

            <div className="md:w-36 shrink-0 flex md:justify-end items-center">
              {ach.sourceUrl && (
                <a
                  href={ach.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-caption font-mono text-content-secondary hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
                >
                  <span>News Record</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
