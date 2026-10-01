import React from 'react';
import { AlumniStory } from '@/features/alumni/types';
import { MonoTag } from '@/shared/components/ui/MonoTag';
import { DataStatusBadge } from '@/shared/components/ui/DataStatusBadge';
import { Briefcase } from 'lucide-react';

export interface AlumniStoryCardProps {
  story: AlumniStory;
  className?: string;
}

export const AlumniStoryCard: React.FC<AlumniStoryCardProps> = ({
  story,
  className = '',
}) => {
  return (
    <article
      className={`p-6 bg-surface border border-border-hairline rounded-md shadow-subtle hover:border-border-strong transition-all duration-normal ease-apple flex flex-col justify-between ${className}`}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MonoTag variant="accent">{story.batch}</MonoTag>
            {story.isStartupFounder && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-mono-tag font-mono bg-surface-inset text-content-secondary border border-border-hairline">
                <Briefcase className="w-3 h-3" aria-hidden="true" />
                <span>Founder</span>
              </span>
            )}
          </div>
          <DataStatusBadge
            status={story.dataStatus}
            sourceFile={story.sourceFile}
          />
        </div>

        <blockquote className="font-serif italic text-heading-sm text-content-primary leading-snug">
          "{story.featuredQuote}"
        </blockquote>

        <p className="text-body-sm text-content-secondary leading-relaxed">
          {story.narrative}
        </p>
      </div>

      <div className="pt-4 mt-6 border-t border-border-hairline flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-surface-inset border border-border-hairline flex items-center justify-center overflow-hidden shrink-0">
          <img
            src={story.photo.url}
            alt={story.photo.alt}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <div className="font-medium text-body-sm text-content-primary">
            {story.alumniName}
          </div>
          <div className="text-caption text-content-secondary">
            {story.currentTitle} • {story.companyName}
          </div>
        </div>
      </div>
    </article>
  );
};
