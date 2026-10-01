import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ImageSlot } from '@/shared/components/ui/ImageSlot';

export interface HeroSectionProps {
  onNavigate: (path: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="main-content"
      aria-label="Department Overview"
      className="max-w-default mx-auto px-4 sm:px-6 mb-16 md:mb-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="font-mono text-mono-tag uppercase tracking-wider text-accent font-semibold">
            Faculty of Engineering • University of Peradeniya
          </div>

          <h1 className="text-display-hero font-semibold text-content-primary tracking-tight leading-[1.08]">
            Department of Computer Engineering
          </h1>

          <p className="text-body-lg text-content-primary font-normal leading-relaxed max-w-prose">
            Undergraduate and postgraduate education, computer systems research, and engineering design at the University of Peradeniya.
          </p>

          <p className="text-body text-content-secondary leading-relaxed max-w-prose">
            The Department conducts research and teaching across computer architecture, embedded hardware, network engineering, distributed systems, and software engineering. We administer the accredited four-year B.Sc. Engineering Honours program and postgraduate research degrees.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={() => onNavigate('/projects')}
              className="min-h-[44px] px-6 py-3 rounded-sm bg-accent text-white font-medium text-body-sm hover:bg-accent-hover transition-colors flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
            >
              <span>Explore Student Projects</span>
              <ArrowRight className="w-4 h-4 stroke-[2]" aria-hidden="true" />
            </button>

            <a
              href="#gateways"
              className="min-h-[44px] px-5 py-3 rounded-sm bg-surface-inset text-content-primary hover:bg-surface border border-border-hairline font-medium text-body-sm transition-colors flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
            >
              <span>Academic & Gateway Portals</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ImageSlot
            src="/images/placeholders/project-swarm.svg"
            alt="Illustrative block diagram of ESCAL multi-agent robotics platform and synthesizable RISC-V SoC bus"
            aspectRatio="4/3"
            isIllustrative={true}
            caption="Illustrative diagram: ESCAL synthesizable processor architecture and multi-agent robotics bus."
            credit="Robotics & Embedded Systems Research"
            slotLabel="Hardware Systems Specimen"
          />
        </div>
      </div>
    </section>
  );
};
