import React from 'react';
import { Person } from '@/features/people/types';
import { DataStatusBadge } from '@/shared/components/ui/DataStatusBadge';
import { Mail, MapPin } from 'lucide-react';

export interface PersonCardProps {
  person: Person;
  className?: string;
}

export const PersonCard: React.FC<PersonCardProps> = ({ person, className = '' }) => {
  return (
    <article
      className={`group flex flex-col p-6 bg-surface border border-border-hairline rounded-md shadow-subtle hover:border-border-strong hover:shadow-card transition-all duration-normal ease-apple ${className}`}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="w-16 h-16 rounded-full bg-surface-inset border border-border-hairline flex items-center justify-center overflow-hidden shrink-0">
          <img
            src={person.avatar.url}
            alt={person.avatar.alt}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <DataStatusBadge
          status={person.dataStatus}
          sourceUrl={person.sourceUrl}
          sourceFile={person.sourceFile}
        />
      </div>

      <div className="space-y-1 mb-4 flex-1">
        <h3 className="text-heading-sm font-semibold tracking-tight text-content-primary">
          {person.fullName}
        </h3>
        <p className="text-caption font-medium text-accent">{person.designation}</p>
        <p className="text-body-sm text-content-secondary line-clamp-3 pt-2 leading-relaxed">
          {person.bio}
        </p>
      </div>

      <div className="pt-4 border-t border-border-hairline space-y-2 text-caption text-content-secondary">
        <div className="flex items-center gap-2">
          <Mail className="w-3.5 h-3.5 text-content-tertiary shrink-0" aria-hidden="true" />
          <a
            href={`mailto:${person.email}`}
            className="hover:text-accent truncate font-mono text-mono-tag"
          >
            {person.email}
          </a>
        </div>
        {person.roomNumber && (
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-content-tertiary shrink-0" aria-hidden="true" />
            <span className="font-mono text-mono-tag">Room {person.roomNumber}</span>
          </div>
        )}
      </div>
    </article>
  );
};
