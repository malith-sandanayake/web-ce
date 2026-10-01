import React, { useMemo } from 'react';
import { Project } from '@/features/projects/types';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { MediaBlock } from '@/shared/components/ui/MediaBlock';
import { MonoTag } from '@/shared/components/ui/MonoTag';
import { DataStatusBadge } from '@/shared/components/ui/DataStatusBadge';
import { Button } from '@/shared/components/ui/Button';
import { EngineeringGridBackground } from '@/shared/components/ui/EngineeringAccents';
import { ArrowLeft, Github, ExternalLink, Calendar, BookOpen, Layers } from 'lucide-react';

export interface ProjectDetailViewProps {
  project: Project;
  allProjects: Project[];
  onBack: () => void;
  onSelectProjectSlug: (slug: string | null) => void;
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  allProjects,
  onBack,
  onSelectProjectSlug,
}) => {
  const relatedProjects = useMemo(() => {
    return allProjects
      .filter((p) => p.id !== project.id)
      .map((p) => {
        const sharedCount = p.tags.filter((t) => project.tags.includes(t)).length;
        return { project: p, score: sharedCount };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map((item) => item.project);
  }, [allProjects, project]);

  return (
    <div className="relative min-h-screen py-10 transition-colors">
      <EngineeringGridBackground />

      <div className="max-w-default mx-auto px-4 sm:px-6">
        <div className="mb-8 flex items-center justify-between">
          <Button variant="secondary" size="sm" onClick={onBack} className="gap-2">
            <ArrowLeft className="w-4 h-4 stroke-[2]" />
            <span>Back to Projects Hub</span>
          </Button>

          <DataStatusBadge
            status={project.dataStatus}
            sourceUrl={project.sourceUrl}
            sourceFile={project.sourceFile}
          />
        </div>

        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            <MonoTag variant="accent">{project.batch}</MonoTag>
            {project.courseCode && <MonoTag variant="default">{project.courseCode}</MonoTag>}
            <span className="font-mono text-mono-tag uppercase text-content-tertiary px-2">
              Published {project.publishedAt}
            </span>
          </div>

          <h1 className="text-display-section font-semibold tracking-tight text-content-primary">
            {project.title}
          </h1>

          <p className="text-body-lead text-content-secondary max-w-prose leading-relaxed">
            {project.tagline}
          </p>
        </div>

        <div className="mb-12">
          <MediaBlock
            src={project.thumbnail.url}
            alt={project.thumbnail.alt}
            focalPoint={project.thumbnail.focalPoint}
            aspectRatio="16:9"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <section className="p-8 bg-surface border border-border-hairline rounded-md shadow-subtle space-y-4">
              <h2 className="text-heading-sm font-semibold text-content-primary">
                Project Overview & Problem Statement
              </h2>
              <p className="text-body text-content-secondary leading-relaxed">
                {project.description}
              </p>
            </section>

            <section className="p-8 bg-surface border border-border-hairline rounded-md shadow-subtle space-y-4">
              <h2 className="text-heading-sm font-semibold text-content-primary">
                Technical Architecture & Stack
              </h2>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <MonoTag key={tag} variant="accent">
                    {tag}
                  </MonoTag>
                ))}
              </div>
              <p className="text-body-sm text-content-secondary leading-relaxed pt-2">
                Synthesized and evaluated using departmental laboratory testbenches and automated Continuous Integration workflows.
              </p>
            </section>

            {relatedProjects.length > 0 && (
              <section className="space-y-4 pt-6">
                <div>
                  <div className="font-mono text-mono-tag uppercase tracking-wider text-accent">
                    Recommendation System
                  </div>
                  <h3 className="text-heading-sm font-semibold text-content-primary">
                    Related Projects (Shared Taxonomy)
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {relatedProjects.map((p) => (
                    <ProjectCard
                      key={p.id}
                      project={p}
                      onSelect={(proj) => onSelectProjectSlug(proj.slug)}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 bg-surface border border-border-hairline rounded-md shadow-subtle space-y-5">
              <h3 className="text-caption font-mono uppercase tracking-wider text-content-primary border-b border-border-hairline pb-2">
                Project Metadata
              </h3>

              <div className="space-y-3 text-body-sm">
                <div className="flex items-center gap-2 text-content-secondary">
                  <Calendar className="w-4 h-4 text-content-tertiary" />
                  <span>Academic Year {project.academicYear}</span>
                </div>
                {project.courseCode && (
                  <div className="flex items-center gap-2 text-content-secondary">
                    <BookOpen className="w-4 h-4 text-content-tertiary" />
                    <span className="font-mono">{project.courseCode} Curriculum</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-content-secondary">
                  <Layers className="w-4 h-4 text-content-tertiary" />
                  <span className="capitalize">{project.category.replace('_', ' ')}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border-hairline space-y-2">
                <div className="text-caption font-mono text-content-tertiary">Supervisors:</div>
                <div className="font-medium text-body-sm text-content-primary">
                  {project.supervisors.join(', ')}
                </div>
              </div>

              <div className="pt-4 border-t border-border-hairline space-y-2">
                <div className="text-caption font-mono text-content-tertiary">Student Contributors:</div>
                <ul className="space-y-1 text-body-sm text-content-secondary">
                  {project.teamMembers.map((member, i) => (
                    <li key={i}>{member.name}</li>
                  ))}
                </ul>
              </div>

              {(project.githubUrl || project.demoUrl) && (
                <div className="pt-4 border-t border-border-hairline space-y-2">
                  <div className="text-caption font-mono text-content-tertiary">Repository & Demo:</div>
                  <div className="flex flex-col gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-body-sm text-accent hover:underline font-mono"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-body-sm text-accent hover:underline font-mono"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Interactive Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
