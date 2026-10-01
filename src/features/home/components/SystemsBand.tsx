import React from 'react';
import { InteractiveCircuitTrace } from '@/shared/components/ui/InteractiveCircuitTrace';

export const SystemsBand: React.FC = () => {
  return (
    <section
      aria-label="Department Systems Architecture Laboratory"
      className="max-w-default mx-auto px-4 sm:px-6 mb-16"
    >
      <div className="border border-border-hairline rounded-sm p-6 sm:p-8 bg-surface">
        <div className="space-y-1 mb-6">
          <span className="font-mono text-mono-tag uppercase tracking-wider text-accent font-semibold block">
            Systems Laboratory • Embedded Architecture
          </span>
          <h2 className="text-heading-md font-semibold text-content-primary">
            Hardware Clock Signal Progression
          </h2>
          <p className="text-body-sm text-content-secondary max-w-prose">
            Digital logic signal trace reference derived from CO2010 Digital Circuit Design and ESCAL synthesizable processor testbenches. Static under prefers-reduced-motion.
          </p>
        </div>

        <InteractiveCircuitTrace />
      </div>
    </section>
  );
};
