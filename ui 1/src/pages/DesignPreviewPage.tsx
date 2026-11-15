import React, { useState } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { LinkWithArrow } from '@/shared/components/ui/LinkWithArrow';
import { MonoTag } from '@/shared/components/ui/MonoTag';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { PersonCard } from '@/features/people/components/PersonCard';
import { EngineeringGridBackground } from '@/shared/components/ui/EngineeringAccents';
import { PROJECTS } from '@/features/projects/data/projects';
import { FACULTY } from '@/features/people/data/people';
import { Smartphone, Monitor } from 'lucide-react';

export const DesignPreviewPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tokens' | 'typography' | 'components' | 'multilingual'>('tokens');
  const [viewportMode, setViewportMode] = useState<'responsive' | 'mobile-360' | 'desktop-1280'>('responsive');

  return (
    <div className={`relative min-h-screen py-10 transition-all ${viewportMode === 'mobile-360' ? 'max-w-[360px] mx-auto border-x border-border-hairline shadow-card' : ''}`}>
      <EngineeringGridBackground />

      <div className="max-w-default mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border-hairline pb-6 mb-8">
          <div>
            <SectionHeader
              eyebrow="Single Source of Truth • Living Specification"
              title="Design System & Token Catalog"
              description="Mathematical WCAG 2.1 AA verified color scales, typography hierarchies, and modular components."
              align="left"
            />
          </div>

          <div className="flex items-center gap-2 p-1 bg-surface border border-border-hairline rounded-sm">
            <button
              onClick={() => setViewportMode('responsive')}
              className={`px-3 py-1.5 rounded-xs text-caption font-mono flex items-center gap-1.5 transition-colors ${viewportMode === 'responsive' ? 'bg-accent text-white shadow-subtle' : 'text-content-secondary hover:text-content-primary'}`}
            >
              <span>Fluid</span>
            </button>
            <button
              onClick={() => setViewportMode('mobile-360')}
              className={`px-3 py-1.5 rounded-xs text-caption font-mono flex items-center gap-1.5 transition-colors ${viewportMode === 'mobile-360' ? 'bg-accent text-white shadow-subtle' : 'text-content-secondary hover:text-content-primary'}`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>360px</span>
            </button>
            <button
              onClick={() => setViewportMode('desktop-1280')}
              className={`px-3 py-1.5 rounded-xs text-caption font-mono flex items-center gap-1.5 transition-colors ${viewportMode === 'desktop-1280' ? 'bg-accent text-white shadow-subtle' : 'text-content-secondary hover:text-content-primary'}`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>1280px</span>
            </button>
          </div>
        </div>

        <div className="flex gap-2 border-b border-border-hairline mb-8 overflow-x-auto pb-2">
          {[
            { id: 'tokens', label: 'Color Tokens & Contrast' },
            { id: 'typography', label: 'Typography & Scaled Types' },
            { id: 'components', label: 'Component Catalog' },
            { id: 'multilingual', label: 'Sinhala & Tamil Support' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2 font-medium text-body-sm rounded-sm transition-colors whitespace-nowrap ${activeTab === tab.id ? 'bg-accent text-white shadow-subtle' : 'text-content-secondary hover:text-content-primary hover:bg-surface'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'tokens' && (
          <div className="space-y-12">
            <section className="space-y-4">
              <h3 className="text-heading-md font-semibold text-content-primary">
                Peradeniya Engineering Identity: Maroon Accent
              </h3>
              <p className="text-body-sm text-content-secondary max-w-prose">
                The primary departmental accent is derived from the Faculty of Engineering heritage Maroon (Light: <code>#8B1E2D</code> | Dark: <code>#F06277</code>).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-md border border-border-hairline bg-surface space-y-2">
                  <div className="w-full h-16 rounded-sm bg-accent border border-border-hairline flex items-center justify-center text-white font-mono text-caption font-semibold">
                    --color-accent-primary
                  </div>
                  <div className="text-caption font-mono text-content-primary font-medium">Accent Primary</div>
                  <div className="text-mono-tag font-mono text-content-secondary">Contrast: 8.68:1 (Light) / 6.72:1 (Dark)</div>
                </div>

                <div className="p-4 rounded-md border border-border-hairline bg-surface space-y-2">
                  <div className="w-full h-16 rounded-sm bg-accent-subtle border border-border-hairline flex items-center justify-center text-accent font-mono text-caption font-semibold">
                    --color-accent-subtle
                  </div>
                  <div className="text-caption font-mono text-content-primary font-medium">Accent Subtle</div>
                  <div className="text-mono-tag font-mono text-content-secondary">Tonal Wash (Badges & Pills)</div>
                </div>

                <div className="p-4 rounded-md border border-border-hairline bg-surface space-y-2">
                  <div className="w-full h-16 rounded-sm bg-signal-verified-bg border border-signal-verified/30 flex items-center justify-center text-signal-verified font-mono text-caption font-semibold">
                    Verified Signal
                  </div>
                  <div className="text-caption font-mono text-content-primary font-medium">Live Verified</div>
                  <div className="text-mono-tag font-mono text-content-secondary">Contrast: 5.64:1 (Passes AA)</div>
                </div>

                <div className="p-4 rounded-md border border-border-hairline bg-surface space-y-2">
                  <div className="w-full h-16 rounded-sm bg-signal-placeholder-bg border border-signal-placeholder/30 flex items-center justify-center text-signal-placeholder font-mono text-caption font-semibold">
                    Placeholder Signal
                  </div>
                  <div className="text-caption font-mono text-content-primary font-medium">Placeholder Data</div>
                  <div className="text-mono-tag font-mono text-content-secondary">Contrast: 7.01:1 (Passes AA)</div>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-heading-md font-semibold text-content-primary">
                Surface & Elevation Tiers
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                {['Base Canvas', 'Surface Card', 'Surface Subtle', 'Surface Inset'].map((title, i) => (
                  <div key={title} className={`p-6 rounded-md border border-border-hairline ${i === 0 ? 'bg-base' : i === 1 ? 'bg-surface shadow-card' : i === 2 ? 'bg-surface-subtle' : 'bg-surface-inset'}`}>
                    <div className="font-semibold text-body-sm text-content-primary">{title}</div>
                    <div className="text-mono-tag font-mono text-content-tertiary mt-1">Tier {i}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'typography' && (
          <div className="space-y-8 bg-surface p-8 border border-border-hairline rounded-md">
            <div>
              <span className="font-mono text-mono-tag text-accent font-semibold uppercase">Scale: Display Hero (48px / 1.08)</span>
              <h1 className="text-display-hero font-semibold text-content-primary tracking-tight">
                Computer Engineering at Peradeniya
              </h1>
            </div>

            <div className="border-t border-border-hairline pt-6">
              <span className="font-mono text-mono-tag text-accent font-semibold uppercase">Scale: Display Section (32px / 1.2)</span>
              <h2 className="text-display-section font-semibold text-content-primary tracking-tight">
                Research Groups & Core Laboratories
              </h2>
            </div>

            <div className="border-t border-border-hairline pt-6">
              <span className="font-mono text-mono-tag text-accent font-semibold uppercase">Scale: Editorial Serif Quote (Source Serif 4, Italic)</span>
              <blockquote className="font-serif italic text-heading-md text-content-primary leading-snug">
                "Pioneering autonomous robotics and embedded system design in Sri Lanka."
              </blockquote>
            </div>

            <div className="border-t border-border-hairline pt-6">
              <span className="font-mono text-mono-tag text-accent font-semibold uppercase">Scale: Monospace Tag (JetBrains Mono, 11px)</span>
              <div className="flex gap-2 pt-2">
                <MonoTag variant="default">CO2060</MonoTag>
                <MonoTag variant="accent">E22 BATCH</MonoTag>
                <MonoTag variant="default">FPGA / VERILOG</MonoTag>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'components' && (
          <div className="space-y-12">
            <section className="space-y-4">
              <h3 className="text-heading-md font-semibold text-content-primary">Buttons & Links</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" size="md">Primary Action</Button>
                <Button variant="secondary" size="md">Secondary Action</Button>
                <Button variant="text" size="md">Text Action</Button>
                <LinkWithArrow href="#demo">Link with Arrow</LinkWithArrow>
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-heading-md font-semibold text-content-primary">Sample Project Card</h3>
              <div className="max-w-sm">
                <ProjectCard project={PROJECTS[0]} />
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-heading-md font-semibold text-content-primary">Sample Faculty Profile</h3>
              <div className="max-w-sm">
                <PersonCard person={FACULTY[0]} />
              </div>
            </section>
          </div>
        )}

        {activeTab === 'multilingual' && (
          <div className="space-y-8 bg-surface p-8 border border-border-hairline rounded-md">
            <div>
              <span className="font-mono text-mono-tag text-accent font-semibold uppercase">Sinhala (Noto Sans Sinhala - 1.85 Line Height Rule)</span>
              <p lang="si" className="text-body-lg text-content-primary mt-2">
                පරිගණක ඉංජිනේරු දෙපාර්තමේන්තුව, ඉංජිනේරු පීඨය, පේරාදෙණිය විශ්වවිද්‍යාලය. උසස් අධ්‍යාපනය සහ පර්යේෂණ ක්ෂේත්‍රයේ ප්‍රමුඛතම ආයතනයකි.
              </p>
            </div>

            <div className="border-t border-border-hairline pt-6">
              <span className="font-mono text-mono-tag text-accent font-semibold uppercase">Tamil (Noto Sans Tamil - 1.85 Line Height Rule)</span>
              <p lang="ta" className="text-body-lg text-content-primary mt-2">
                கணினி பொறியியல் துறை, பொறியியல் பீடம், பேராதனைப் பல்கலைக்கழகம். கணினி அறிவியல் மற்றும் தொழில்நுட்ப ஆராய்ச்சியில் முன்னணி மையம்.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
