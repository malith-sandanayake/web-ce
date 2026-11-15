import React from 'react';
import { Github, Linkedin, Youtube, ShieldAlert } from 'lucide-react';
import { SITE_METADATA } from '@/config';
import { useDebugMode } from '@/app/providers/DebugProvider';

/**
 * Footer Component
 * 4-column structured footer with accreditation, contact info, and legal notes.
 */
export const Footer: React.FC = () => {
  const { isDebug, toggleDebug } = useDebugMode();
  return (
    <footer className="w-full bg-surface border-t border-border-hairline mt-20 pt-16 pb-12 transition-colors">
      <div className="max-w-default mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-border-hairline">
          {/* Col 1: Identity & Accreditation */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-content-primary font-semibold text-body-sm">
              <div
                className="w-6 h-6 rounded-xs border border-dashed border-accent/40 bg-accent-subtle flex items-center justify-center text-accent"
                title="Reserved slot for crest"
              >
                <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <span>{SITE_METADATA.departmentName}</span>
            </div>
            <p className="text-caption text-content-secondary leading-relaxed">
              Faculty of Engineering, University of Peradeniya. Established to pioneer academic rigor, systems engineering, and research leadership.
            </p>
            <div className="pt-2">
              <span className="inline-block text-mono-tag font-mono uppercase px-2 py-0.5 rounded-full bg-surface-inset text-content-tertiary border border-border-hairline">
                IESL Accredited • Washington Accord
              </span>
            </div>
          </div>

          {/* Col 2: Academics & Research */}
          <div className="space-y-3">
            <p className="text-caption font-mono uppercase tracking-wider text-content-primary font-semibold">
              Academics & Research
            </p>
            <ul className="space-y-2 text-body-sm text-content-secondary">
              <li>
                <a href="#curriculum-2022" className="hover:text-accent transition-colors">
                  Curriculum 2022 (Active E22+)
                </a>
              </li>
              <li>
                <a href="#curriculum-archive" className="hover:text-accent transition-colors">
                  Curriculum Archive (E21 / 2013)
                </a>
              </li>
              <li>
                <a href="#research-tracks" className="hover:text-accent transition-colors">
                  Research Tracks & Labs
                </a>
              </li>
              <li>
                <a href="#publications" className="hover:text-accent transition-colors">
                  Publications Repository
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Student Life & Hall of Fame */}
          <div className="space-y-3">
            <p className="text-caption font-mono uppercase tracking-wider text-content-primary font-semibold">
              Student Initiatives
            </p>
            <ul className="space-y-2 text-body-sm text-content-secondary">
              <li>
                <a href="#projects" className="hover:text-accent transition-colors">
                  Student Project Showcase
                </a>
              </li>
              <li>
                <a href="#achievements" className="hover:text-accent transition-colors">
                  Hall of Fame & Competitions
                </a>
              </li>
              <li>
                <a href="#alumni" className="hover:text-accent transition-colors">
                  Alumni Hub & Startups
                </a>
              </li>
              <li>
                <a href="#aces" className="hover:text-accent transition-colors">
                  ACES Student Society
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Channels */}
          <div className="space-y-3">
            <p className="text-caption font-mono uppercase tracking-wider text-content-primary font-semibold">
              Contact & Connect
            </p>
            <div className="text-caption text-content-secondary space-y-1 leading-relaxed">
              <p>{SITE_METADATA.location}</p>
              <p>Email: <a href={`mailto:${SITE_METADATA.email}`} className="text-accent hover:underline">{SITE_METADATA.email}</a></p>
              <p>Tel: {SITE_METADATA.phoneNumbers[0]}</p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/cepdnaclk/"
                target="_blank"
                rel="noreferrer"
                aria-label="Department GitHub Organization"
                className="p-2 rounded-full bg-surface-inset text-content-secondary hover:text-accent transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Department LinkedIn"
                className="p-2 rounded-full bg-surface-inset text-content-secondary hover:text-accent transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Department YouTube Channel"
                className="p-2 rounded-full bg-surface-inset text-content-secondary hover:text-accent transition-colors"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Legal & Version Sub-strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-caption text-content-tertiary">
          <div className="space-y-1 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Department of Computer Engineering, University of Peradeniya. All rights reserved.</p>
            <p className="text-content-tertiary italic">Prototype. Some content is illustrative.</p>
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 text-caption">
            <a href="#intranet" className="hover:text-accent transition-colors">Intranet Portal</a>
            <span>•</span>
            <a href="#privacy" className="hover:text-accent transition-colors">Privacy Notice</a>
            <span>•</span>
            <button
              onClick={toggleDebug}
              className="font-mono text-mono-tag text-content-tertiary hover:text-accent underline transition-colors"
              title="Toggle developer inspection of data sources & verification status"
            >
              {isDebug ? 'Debug Mode: Active' : 'Data Debug (?debug=1)'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
