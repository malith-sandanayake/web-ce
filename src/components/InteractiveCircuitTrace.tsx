import React, { useState, useEffect } from 'react';

/**
 * InteractiveCircuitTrace Component
 * Signature Engineering Moment:
 * A lightweight SVG logic signal trace that advances smoothly with page scroll.
 * Strictly respects prefers-reduced-motion (remains completely static when enabled).
 */
export const InteractiveCircuitTrace: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // Check user preference for reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', handleMediaChange);

    // Passive scroll listener for logic pulse translation
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const maxScroll =
            document.documentElement.scrollHeight - window.innerHeight;
          const current = window.scrollY;
          const progress = maxScroll > 0 ? Math.min(1, Math.max(0, current / maxScroll)) : 0;
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Calculate packet position along 800px path
  const packetX = reducedMotion ? 400 : 40 + scrollProgress * 720;

  return (
    <section
      aria-label="Interactive Logic Signal Visualization"
      className={`w-full py-8 overflow-hidden select-none ${className}`}
    >
      <div className="max-w-default mx-auto px-4 sm:px-6">
        <div className="p-6 bg-surface border border-border-hairline rounded-md relative shadow-subtle">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-mono-tag uppercase tracking-widest text-content-secondary">
                Hardware Trace • Synchronous Clock Bus (CLK_OUT)
              </span>
            </div>
            <span className="font-mono text-mono-tag text-content-tertiary hidden sm:inline">
              {reducedMotion ? 'Static Mode (Reduced Motion)' : `Bus Progression: ${Math.round(scrollProgress * 100)}%`}
            </span>
          </div>

          {/* SVG Circuit Trace */}
          <div className="relative w-full h-16 flex items-center">
            <svg
              className="w-full h-16 overflow-visible"
              viewBox="0 0 800 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              {/* Ground and VDD reference lines */}
              <line x1="0" y1="12" x2="800" y2="12" stroke="currentColor" strokeWidth="0.5" className="text-border-hairline" />
              <line x1="0" y1="52" x2="800" y2="52" stroke="currentColor" strokeWidth="0.5" className="text-border-hairline" />

              {/* Digital Clock Signal Waveform */}
              <path
                d="M0 52 H60 V12 H120 V52 H180 V12 H240 V52 H300 V12 H360 V52 H420 V12 H480 V52 H540 V12 H600 V52 H660 V12 H720 V52 H800"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-border-strong"
              />

              {/* Active High Logic Nodes */}
              {[60, 180, 300, 420, 540, 660].map((cx) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy="12"
                  r="3"
                  className="fill-surface stroke-accent"
                  strokeWidth="1"
                />
              ))}

              {/* Active Signal Packet Traveling with Scroll */}
              <circle
                cx={packetX}
                cy={packetX % 120 < 60 ? 52 : 12}
                r="6"
                className="fill-accent filter drop-shadow-[0_0_6px_var(--color-accent-primary)] transition-all duration-fast"
              />
              <circle
                cx={packetX}
                cy={packetX % 120 < 60 ? 52 : 12}
                r="2"
                fill="#ffffff"
              />
            </svg>
          </div>

          <div className="flex items-center justify-between text-caption text-content-tertiary font-mono pt-2 border-t border-border-hairline">
            <span>RESET# = HIGH</span>
            <span>FREQ = 100MHz (FPGA SYNTH)</span>
            <span>STATUS = ACTIVE_RUN</span>
          </div>
        </div>
      </div>
    </section>
  );
};
