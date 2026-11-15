import React from 'react';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';
import { AlumniStoryCard } from '@/features/alumni/components/AlumniStoryCard';
import { AlumniStartupList } from '@/features/alumni/components/AlumniStartupList';
import { AlumniBatchDirectory } from '@/features/alumni/components/AlumniBatchDirectory';
import { Button } from '@/shared/components/ui/Button';
import { DataStatusBadge } from '@/shared/components/ui/DataStatusBadge';
import { EngineeringGridBackground, SignalWaveformDivider } from '@/shared/components/ui/EngineeringAccents';
import { ALUMNI_STORIES } from '@/features/alumni/data/alumni';
import { MessageSquare } from 'lucide-react';

export const AlumniPage: React.FC = () => {
  return (
    <div className="relative min-h-screen py-10 transition-colors">
      <EngineeringGridBackground />

      <div className="max-w-default mx-auto px-4 sm:px-6">
        <div className="py-6 md:py-12 border-b border-border-hairline mb-12">
          <SectionHeader
            eyebrow="Global Impact • Alumni Network"
            title="Alumni Hub & Startup Showcase"
            description="Celebrating the engineering leaders, startup founders, and research scholars who graduated from the Department of Computer Engineering and shape computing globally."
          />

          <div className="p-4 bg-signal-placeholder-bg border border-signal-placeholder/25 rounded-md flex items-start gap-3 text-caption text-content-secondary">
            <DataStatusBadge status="placeholder" sourceFile="docs/DATA_SOURCES.md" />
            <p className="leading-relaxed">
              <strong>Notice under Project Data Integrity Rule 4:</strong> All individual alumni names, startup ventures, and quotes below are strictly marked placeholders pending authentic alumni submissions and written consent.
            </p>
          </div>
        </div>

        <AlumniStartupList />

        <SignalWaveformDivider />

        <section aria-label="Alumni Milestone Stories" className="my-20">
          <div className="mb-8">
            <div className="font-mono text-mono-tag uppercase tracking-widest text-accent font-medium mb-2">
              Career Reflections
            </div>
            <h2 className="text-display-section font-semibold tracking-tight text-content-primary">
              Milestone Stories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ALUMNI_STORIES.map((story) => (
              <AlumniStoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>

        <SignalWaveformDivider />

        <AlumniBatchDirectory />

        <section className="my-16 p-8 md:p-12 bg-surface-subtle border border-border-hairline rounded-md text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-accent-subtle text-accent flex items-center justify-center mx-auto">
            <MessageSquare className="w-6 h-6 stroke-[1.75]" />
          </div>
          <h2 className="text-heading-md font-semibold text-content-primary">
            Are You a Computer Engineering Alumnus?
          </h2>
          <p className="text-body text-content-secondary max-w-prose mx-auto leading-relaxed">
            Help inspire the next generation of engineers. Submit your startup venture, career milestone, or doctoral achievement to be included in our public showcase.
          </p>
          <div className="pt-2">
            <Button
              variant="primary"
              size="md"
              onClick={() => alert('Alumni intake form submission pipeline pending HOD confirmation.')}
            >
              Submit Your Story / Startup
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};
