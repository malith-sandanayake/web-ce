import React from 'react';
import { Project } from '@/features/projects/types';
import { MediaBlock } from '@/shared/components/ui/MediaBlock';
import { MonoTag } from '@/shared/components/ui/MonoTag';
import { DataStatusBadge } from '@/shared/components/ui/DataStatusBadge';
import { LinkWithArrow } from '@/shared/components/ui/LinkWithArrow';

export interface ProjectCardProps {
  project: Project;
  onSelect?: (project: Project) => void;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  className = '',
}) => {
  return (
    <article
      onClick={() => onSelect?.(project)}
      className={`group flex flex-col bg-surface border border-border-hairline rounded-md overflow-hidden shadow-subtle hover:shadow-card hover:border-border-strong transition-all duration-normal ease-apple cursor-pointer ${className}`}
    >
      <div className="relative">
        <MediaBlock
          src={project.thumbnail.url}
          alt={project.thumbnail.alt}
          focalPoint={project.thumbnail.focalPoint}
          aspectRatio="16:9"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <MonoTag variant="accent">{project.batch}</MonoTag>
          {project.courseCode && <MonoTag variant="default">{project.courseCode}</MonoTag>}
        </div>
        <div className="absolute top-3 right-3 z-10">
          <DataStatusBadge
            status={project.dataStatus}
            sourceUrl={project.sourceUrl}
            sourceFile={project.sourceFile}
          />
        </div>
      </div>

      <div className="flex-1 p-6 flex flex-col justify-between">
        <div className="space-y-2">
          <h3 className="text-heading-sm font-semibold tracking-tight text-content-primary group-hover:text-accent transition-colors duration-fast">
            {project.title}
          </h3>
          <p className="text-body-sm text-content-secondary line-clamp-2 leading-relaxed">
            {project.tagline}
          </p>
        </div>

        <div className="pt-4 mt-4 border-t border-border-hairline space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <MonoTag key={tag} variant="default">
                {tag}
              </MonoTag>
            ))}
            {project.tags.length > 3 && (
              <span className="font-mono text-mono-tag text-content-tertiary">
                +{project.tags.length - 3}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-caption text-content-tertiary font-mono">
              {project.supervisors[0] || 'Dept Project'}
            </span>
            <LinkWithArrow href={`#project-${project.slug}`} variant="subtle">
              View Details
            </LinkWithArrow>
          </div>
        </div>
      </div>
    </article>
  );
};
