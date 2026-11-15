import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export interface GatewayItem {
  index: string;
  title: string;
  summary: string;
  action: string;
  path: string;
}

export const GATEWAYS: GatewayItem[] = [
  {
    index: '01',
    title: 'Prospective Students',
    summary: 'Accredited 4-year B.Sc. Engineering Honours degree, entrance benchmarks, and prerequisites.',
    action: 'Curriculum & Criteria',
    path: '/projects',
  },
  {
    index: '02',
    title: 'Current Undergraduates',
    summary: 'Revision 2022 course syllabi, laboratory timetables, academic calendar, and FEeLS.',
    action: 'Academic Resources',
    path: '/projects',
  },
  {
    index: '03',
    title: 'Alumni Network',
    summary: '29 graduated engineering cohorts (E96–E24), entrepreneurial ventures, and mentorship.',
    action: 'Alumni Directory',
    path: '/alumni',
  },
  {
    index: '04',
    title: 'Industry & Partners',
    summary: 'Sponsored capstone research, specialized testing facilities, and technical recruitment.',
    action: 'Collaboration Pathways',
    path: '/projects',
  },
];

export interface AudienceGatewaysProps {
  onNavigate: (path: string) => void;
}

export const AudienceGateways: React.FC<AudienceGatewaysProps> = ({ onNavigate }) => {
  return (
    <section
      id="gateways"
      aria-label="Academic and Constituent Portals"
      className="max-w-default mx-auto px-4 sm:px-6 mb-24"
    >
      <div className="mb-8 pb-4 border-b border-border-hairline">
        <h2 className="text-display-section font-semibold tracking-tight text-content-primary">
          Academic & Constituent Portals
        </h2>
        <p className="text-body-sm text-content-secondary mt-1">
          Structured resources for incoming applicants, enrolled student engineers, alumni, and industry partners.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border-hairline border-y border-border-hairline">
        {GATEWAYS.map((item) => (
          <div
            key={item.index}
            className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-2">
              <span className="font-mono text-mono-tag text-accent font-semibold block">
                {item.index}
              </span>
              <h3 className="text-heading-md font-semibold text-content-primary group-hover:text-accent transition-colors">
                {item.title}
              </h3>
              <p className="text-body-sm text-content-secondary leading-relaxed">
                {item.summary}
              </p>
            </div>

            <button
              onClick={() => onNavigate(item.path)}
              className="min-h-[44px] inline-flex items-center gap-1 text-body-sm font-medium text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus self-start"
            >
              <span>{item.action}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
