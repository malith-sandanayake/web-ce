import React from 'react';
import { Achievement } from '@/features/achievements/types';
import { DataStatusBadge } from '@/shared/components/ui/DataStatusBadge';
import { Award } from 'lucide-react';

export interface AchievementCardProps {
  achievement: Achievement;
  className?: string;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({
  achievement,
  className = '',
}) => {
  return (
    <article
      className={`group p-6 bg-surface border border-border-hairline rounded-md shadow-subtle hover:border-border-strong hover:shadow-card transition-all duration-normal ease-apple flex flex-col justify-between ${className}`}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-mono-tag font-mono uppercase bg-accent-subtle text-accent border border-accent/20">
            <Award className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
            <span>{achievement.positionTier}</span>
          </div>
          <DataStatusBadge
            status={achievement.dataStatus}
            sourceUrl={achievement.sourceUrl}
            sourceFile={achievement.sourceFile}
          />
        </div>

        <h3 className="text-heading-sm font-semibold tracking-tight text-content-primary">
          {achievement.title}
        </h3>

        <p className="text-body-sm text-content-secondary leading-relaxed">
          {achievement.summary}
        </p>
      </div>

      <div className="pt-4 mt-4 border-t border-border-hairline flex items-center justify-between text-caption text-content-tertiary font-mono">
        <span>{achievement.dateAwarded}</span>
        <span>{achievement.teamName}</span>
      </div>
    </article>
  );
};
