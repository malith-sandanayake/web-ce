import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Project } from '@/features/projects/types';
import { ImageSlot } from '@/shared/components/ui/ImageSlot';

export interface FeaturedResearchProps {
  projects: Project[];
  onNavigate: (path: string) => void;
  onSelectProject: (project: Project) => void;
}

export const FeaturedResearch: React.FC<FeaturedResearchProps> = ({
  projects,
  onNavigate,
  onSelectProject,
}) => {
  const peraSwarm = projects.find((p) => p.slug === 'pera-swarm') || projects[0];
  const neuromorphic = projects.find((p) => p.slug === 'neuromorphic-noc') || projects[1];
  const greenhouse = projects.find((p) => p.slug === 'smart-greenhouse') || projects[2];

  if (!peraSwarm || !neuromorphic || !greenhouse) return null;

  return (
    <section
      aria-label="Featured Systems and Engineering Builds"
      className="max-w-default mx-auto px-4 sm:px-6 mb-24"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-8 pb-4 border-b border-border-hairline">
        <div>
          <h2 className="text-display-section font-semibold tracking-tight text-content-primary">
            Featured Systems & Engineering Builds
          </h2>
          <p className="text-body-sm text-content-secondary mt-1">
            Curated undergraduate research, capstone engineering projects, and laboratory initiatives.
          </p>
        </div>
        <button
          onClick={() => onNavigate('/projects')}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-body-sm font-medium text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus self-start sm:self-auto"
        >
          <span>View all {projects.length} verified projects</span>
          <ArrowRight className="w-4 h-4 stroke-[2]" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <ImageSlot
              src={peraSwarm.thumbnail.url}
              alt={peraSwarm.thumbnail.alt}
              aspectRatio="16/9"
              isIllustrative={true}
              caption="Illustrative diagram: Decentralized agent telemetry and coordination mesh."
              credit="Pera Swarm Laboratory (projects.ce.pdn.ac.lk)"
            />

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-mono-tag uppercase text-accent font-semibold">
                  Flagship Laboratory Platform
                </span>
                <span className="text-content-tertiary font-mono text-caption">•</span>
                <span className="font-mono text-mono-tag text-content-tertiary">
                  {peraSwarm.batch}
                </span>
              </div>

              <h3 className="text-heading-lg font-semibold text-content-primary tracking-tight">
                {peraSwarm.title}
              </h3>

              <p className="text-body text-content-secondary leading-relaxed">
                {peraSwarm.tagline}
              </p>

              <p className="text-body-sm text-content-secondary leading-relaxed">
                {peraSwarm.description}
              </p>

              {peraSwarm.supervisors && (
                <div className="text-caption text-content-tertiary font-mono pt-1">
                  Supervisors: {peraSwarm.supervisors.join(' & ')}
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-border-hairline flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-content-secondary">
              {peraSwarm.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-xs bg-surface-inset border border-border-hairline"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              onClick={() => onSelectProject(peraSwarm)}
              className="min-h-[44px] px-4 py-2 rounded-sm bg-surface-inset hover:bg-surface border border-border-hairline text-content-primary font-medium text-body-sm transition-colors flex items-center gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
            >
              <span>Read Project Details</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-border-hairline">
          <div className="pb-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-tag uppercase text-accent font-semibold">
                Hardware Architecture • {neuromorphic.batch}
              </span>
              <span className="font-mono text-caption text-content-tertiary">
                {neuromorphic.courseCode}
              </span>
            </div>

            <h4 className="text-heading-md font-semibold text-content-primary tracking-tight">
              {neuromorphic.title}
            </h4>

            <p className="text-body-sm text-content-secondary leading-relaxed">
              {neuromorphic.tagline}
            </p>

            <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-content-secondary pt-1">
              {neuromorphic.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-xs bg-surface-inset border border-border-hairline"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              onClick={() => onSelectProject(neuromorphic)}
              className="min-h-[44px] inline-flex items-center gap-1 text-body-sm text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
            >
              <span>Examine Architecture Brief</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="pt-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-tag uppercase text-accent font-semibold">
                Embedded Systems & IoT
              </span>
              <span className="font-mono text-caption text-content-tertiary">
                {greenhouse.batch}
              </span>
            </div>

            <h4 className="text-heading-md font-semibold text-content-primary tracking-tight">
              {greenhouse.title}
            </h4>

            <p className="text-body-sm text-content-secondary leading-relaxed">
              {greenhouse.tagline}
            </p>

            <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-content-secondary pt-1">
              {greenhouse.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-xs bg-surface-inset border border-border-hairline"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              onClick={() => onSelectProject(greenhouse)}
              className="min-h-[44px] inline-flex items-center gap-1 text-body-sm text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
            >
              <span>Examine Telemetry Brief</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
