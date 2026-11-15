import React from 'react';
import { Rocket, Briefcase } from 'lucide-react';
import { MonoTag } from '@/shared/components/ui/MonoTag';
import { DataStatusBadge } from '@/shared/components/ui/DataStatusBadge';

export interface StartupVenture {
  title: string;
  founder: string;
  batch: string;
  category: string;
  description: string;
  dataStatus: 'verified' | 'placeholder';
  sourceFile: string;
}

export const SAMPLE_STARTUPS: StartupVenture[] = [
  {
    title: 'Sample Systems Inc.',
    founder: 'Sample Alumnus A',
    batch: 'E14 Batch',
    category: 'Cloud Infrastructure & Automation',
    description: 'Enterprise automation suite for high-availability distributed systems. Founded by Peradeniya alumni.',
    dataStatus: 'placeholder',
    sourceFile: 'docs/DATA_SOURCES.md (Rule 4 Placeholder)',
  },
  {
    title: 'EdgePulse Telemetry',
    founder: 'Sample Alumna B',
    batch: 'E16 Batch',
    category: 'Edge AI & Embedded Sensing',
    description: 'Ultra-low-power industrial vibration and thermal telemetry sensors for manufacturing predictive maintenance.',
    dataStatus: 'placeholder',
    sourceFile: 'docs/DATA_SOURCES.md (Rule 4 Placeholder)',
  },
];

export const AlumniStartupList: React.FC = () => {
  return (
    <section aria-label="Alumni Startups" className="mb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="font-mono text-mono-tag uppercase tracking-widest text-accent font-medium mb-2">
            Entrepreneurship Showcase
          </div>
          <h2 className="text-display-section font-semibold tracking-tight text-content-primary">
            Alumni-Founded Ventures
          </h2>
        </div>
        <span className="font-mono text-caption text-content-tertiary">
          Phase 1 Public Showcase
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SAMPLE_STARTUPS.map((venture, i) => (
          <div
            key={i}
            className="p-8 bg-surface border border-border-hairline rounded-md shadow-subtle hover:border-border-strong hover:shadow-card transition-all duration-normal flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-sm bg-accent-subtle text-accent flex items-center justify-center">
                    <Rocket className="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <MonoTag variant="accent">{venture.batch}</MonoTag>
                </div>
                <DataStatusBadge
                  status={venture.dataStatus}
                  sourceFile={venture.sourceFile}
                />
              </div>

              <div>
                <h3 className="text-heading-sm font-semibold text-content-primary">
                  {venture.title}
                </h3>
                <div className="text-caption font-mono text-accent mt-0.5">
                  {venture.category}
                </div>
              </div>

              <p className="text-body-sm text-content-secondary leading-relaxed">
                {venture.description}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-border-hairline flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-content-tertiary" />
                <span className="text-caption text-content-primary font-medium">
                  Founder: {venture.founder}
                </span>
              </div>
              <span className="text-caption text-content-tertiary font-mono">
                [Placeholder Demo]
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
