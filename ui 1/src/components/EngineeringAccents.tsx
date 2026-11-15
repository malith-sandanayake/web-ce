import React from 'react';

/**
 * EngineeringGridBackground
 * Ultra-low opacity 24px hairline engineering grid.
 * Placed exclusively as a background texture, never obstructing body text.
 */
export const EngineeringGridBackground: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        className="w-full h-full opacity-40 text-grid"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="ce-grid-pattern"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ce-grid-pattern)" />
      </svg>
    </div>
  );
};

/**
 * SignalWaveformDivider
 * Subtle 1px logic-waveform / circuit trace divider.
 */
export const SignalWaveformDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`w-full flex items-center justify-center my-8 select-none pointer-events-none ${className}`}
    >
      <div className="w-full max-w-default flex items-center gap-2 px-6">
        <div className="h-[1px] flex-1 bg-border-hairline" />
        <svg
          width="80"
          height="14"
          viewBox="0 0 80 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-accent/40"
        >
          {/* Square logic pulse + circuit trace */}
          <path
            d="M0 7 H20 V1 H35 V13 H50 V7 H80"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="35" cy="1" r="2" fill="currentColor" />
          <circle cx="50" cy="7" r="2" fill="currentColor" />
        </svg>
        <div className="h-[1px] flex-1 bg-border-hairline" />
      </div>
    </div>
  );
};
