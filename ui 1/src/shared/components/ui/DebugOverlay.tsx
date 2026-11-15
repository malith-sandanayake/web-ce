import React from 'react';
import { useDebugMode } from '@/app/providers/DebugProvider';
import { Bug, X } from 'lucide-react';

export const DebugOverlay: React.FC = () => {
  const { isDebug, toggleDebug } = useDebugMode();

  if (!isDebug) return null;

  return (
    <aside
      aria-label="Developer Debug Overlay"
      className="fixed bottom-0 inset-x-0 z-tooltip bg-surface/95 backdrop-blur-md border-t-2 border-accent px-4 py-2 text-caption shadow-xl"
    >
      <div className="max-w-default mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Bug className="w-4 h-4 text-accent stroke-[2]" aria-hidden="true" />
          <span className="font-mono text-mono-tag uppercase tracking-wider text-accent font-semibold">
            Data Pipeline Debug Mode Active
          </span>
          <span className="hidden sm:inline text-content-secondary">
            DataStatus badges & citations are currently visible for audit.
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-mono-tag text-content-tertiary">
            URL Flag: <code className="text-content-primary">?debug=1</code>
          </span>
          <button
            onClick={toggleDebug}
            className="flex items-center gap-1 px-2.5 py-1 rounded-xs bg-surface-inset hover:bg-surface border border-border-hairline text-content-primary font-mono text-caption"
            aria-label="Exit Debug Mode"
          >
            <span>Exit Debug</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
