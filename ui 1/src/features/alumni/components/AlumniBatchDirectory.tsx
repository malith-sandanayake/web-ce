import React, { useState } from 'react';
import { GraduationCap, ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';
import { DataStatusBadge } from '@/shared/components/ui/DataStatusBadge';

export const COHORTS = [
  'E24', 'E23', 'E22', 'E21', 'E20', 'E19', 'E18', 'E17', 'E16', 'E15',
  'E14', 'E13', 'E12', 'E11', 'E10', 'E09', 'E08', 'E07', 'E06', 'E05',
  'E04', 'E03', 'E02', 'E01', 'E00', 'E99', 'E98', 'E97', 'E96'
];

export const AlumniBatchDirectory: React.FC = () => {
  const [selectedBatchFilter, setSelectedBatchFilter] = useState<string>('All');

  return (
    <section aria-label="Alumni Batch Directory" className="my-20">
      <SectionHeader
        eyebrow="Cohort Heritage • Verified Records"
        title="Graduated Engineering Cohorts"
        description="Explore the 29 engineering batches that have passed through the Department of Computer Engineering since its founding."
      />

      <div className="p-8 bg-surface border border-border-hairline rounded-md shadow-subtle space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4 border-b border-border-hairline pb-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-accent" />
            <span className="font-semibold text-body-sm text-content-primary">
              All Documented Batches (E96–E24)
            </span>
          </div>
          <DataStatusBadge
            status="verified"
            sourceUrl="https://people.ce.pdn.ac.lk/alumni/"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedBatchFilter('All')}
            className={`px-3 py-1.5 rounded-full text-caption font-mono transition-colors ${
              selectedBatchFilter === 'All'
                ? 'bg-accent text-white shadow-subtle font-semibold'
                : 'bg-surface-inset text-content-secondary hover:text-content-primary'
            }`}
          >
            All Batches ({COHORTS.length})
          </button>
          {COHORTS.map((b) => (
            <button
              key={b}
              onClick={() => setSelectedBatchFilter(b)}
              className={`px-3 py-1.5 rounded-full text-caption font-mono transition-colors ${
                selectedBatchFilter === b
                  ? 'bg-accent text-white shadow-subtle font-semibold'
                  : 'bg-surface-inset text-content-secondary hover:text-content-primary'
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        <div className="p-4 bg-surface-subtle rounded-sm text-caption text-content-secondary flex items-center justify-between">
          <span>
            Active Selection: <strong>{selectedBatchFilter} Batch</strong>
          </span>
          <a
            href="https://people.ce.pdn.ac.lk/alumni/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-accent font-medium hover:underline"
          >
            <span>View Historical Live Directory</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
