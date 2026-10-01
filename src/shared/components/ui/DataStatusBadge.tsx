import React from 'react';
import { ShieldCheck, AlertCircle } from 'lucide-react';
import { useDebugMode } from '@/app/providers/DebugProvider';
import { DataStatus } from '@/shared/types/common';

interface DataStatusBadgeProps {
  status: DataStatus;
  sourceUrl?: string;
  sourceFile?: string;
  className?: string;
  forceShow?: boolean;
}

/**
 * DataStatusBadge
 * Mandate: Badges must be strictly hidden in the normal UI and visible ONLY
 * when Developer Debug Mode (?debug=1 or dev toggle) is active.
 */
export const DataStatusBadge: React.FC<DataStatusBadgeProps> = ({
  status,
  sourceUrl,
  sourceFile,
  className = '',
  forceShow = false,
}) => {
  const { isDebug } = useDebugMode();

  // Condition 2: Badges move to the debug overlay (?debug=1) entirely
  if (!isDebug && !forceShow) {
    return null;
  }

  const isVerified = status === 'verified';
  const label = isVerified ? 'Verified Live Source' : 'Draft / Placeholder';
  const citation = sourceUrl ? sourceUrl.replace('https://', '') : sourceFile || 'Pending Dept Record';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-mono-tag font-mono tracking-wide ${
        isVerified
          ? 'bg-signal-verified-bg text-signal-verified border border-signal-verified/20'
          : 'bg-signal-placeholder-bg text-signal-placeholder border border-signal-placeholder/25'
      } ${className}`}
      title={isVerified ? `Verified from: ${citation}` : `Fictional/placeholder: ${citation}`}
    >
      {isVerified ? (
        <ShieldCheck className="w-3.5 h-3.5 shrink-0 stroke-[2]" aria-hidden="true" />
      ) : (
        <AlertCircle className="w-3.5 h-3.5 shrink-0 stroke-[2]" aria-hidden="true" />
      )}
      <span>{label}</span>
    </span>
  );
};
