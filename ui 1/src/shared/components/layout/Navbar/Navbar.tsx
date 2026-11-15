import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldAlert, ChevronDown } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { NAV_LINKS, AUDIENCE_GATEWAYS } from './constants';
import { ThemeToggle } from './ThemeToggle';
import { MobileDrawer } from './MobileDrawer';
import { MegaMenu } from './MegaMenu';

export interface NavbarProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  currentLang?: string;
  onSelectLang?: (lang: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath = '/',
  onNavigate,
  isDark,
  onToggleTheme,
  currentLang = 'en',
  onSelectLang,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [supportsBlur, setSupportsBlur] = useState(true);

  useEffect(() => {
    const testEl = document.createElement('div');
    const isSupported =
      'backdropFilter' in testEl.style || '-webkit-backdrop-filter' in testEl.style;
    setSupportsBlur(isSupported);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-tooltip focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded-sm focus:shadow-hover font-medium text-body-sm transition-all"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-header w-full border-b border-border-hairline transition-colors duration-normal ${
          supportsBlur ? 'nav-blur-active' : 'nav-blur-fallback'
        }`}
      >
        <div className="max-w-default mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-4">
          <div
            onClick={() => onNavigate?.('/')}
            className="flex items-center gap-3 cursor-pointer group"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onNavigate?.('/');
            }}
            aria-label="Department of Computer Engineering Homepage"
          >
            <div
              className="w-8 h-8 rounded-sm border border-dashed border-accent/40 bg-accent-subtle flex items-center justify-center shrink-0 text-accent group-hover:border-accent transition-colors"
              title="Slot reserved for official University of Peradeniya Crest (pending HOD assets)"
            >
              <ShieldAlert className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            </div>

            <div className="flex flex-col">
              <span className="text-body-sm font-semibold tracking-tight text-content-primary leading-tight">
                Department of Computer Engineering
              </span>
              <span className="text-caption text-content-tertiary hidden sm:inline leading-tight">
                Faculty of Engineering • University of Peradeniya
              </span>
            </div>
          </div>

          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-6 text-body-sm font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => onNavigate?.(link.path)}
                  className={`transition-colors duration-fast ease-apple focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus py-1 ${
                    isActive
                      ? 'text-accent border-b-2 border-accent'
                      : 'text-content-secondary hover:text-content-primary'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            <button
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              aria-expanded={megaMenuOpen}
              className={`flex items-center gap-1 transition-colors duration-fast py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus ${
                megaMenuOpen ? 'text-accent' : 'text-content-secondary hover:text-content-primary'
              }`}
            >
              <span>Portals</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-fast ${
                  megaMenuOpen ? 'rotate-180 text-accent' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden lg:flex items-center border border-border-hairline bg-surface-inset rounded-xs p-0.5 text-mono-tag font-mono">
              {(['en', 'si', 'ta'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onSelectLang?.(lang)}
                  className={`px-2 py-0.5 rounded-xs uppercase transition-colors ${
                    currentLang === lang
                      ? 'bg-surface text-content-primary shadow-subtle font-semibold'
                      : 'text-content-tertiary hover:text-content-primary'
                  }`}
                  aria-label={`Switch language to ${lang.toUpperCase()}`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <ThemeToggle isDark={isDark} onToggleTheme={onToggleTheme} />

            <Button
              variant="secondary"
              size="sm"
              onClick={() => alert('Intranet: Centralized gateway for academic timetables, exam schedules & FEeLS login')}
              className="hidden sm:inline-flex text-caption"
            >
              Intranet
            </Button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-sm text-content-primary hover:bg-surface-inset focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[2]" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 stroke-[2]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <MegaMenu
          isOpen={megaMenuOpen}
          onClose={() => setMegaMenuOpen(false)}
          audienceGateways={AUDIENCE_GATEWAYS}
          onNavigate={onNavigate}
        />

        <MobileDrawer
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          navLinks={NAV_LINKS}
          audienceGateways={AUDIENCE_GATEWAYS}
          currentPath={currentPath}
          onNavigate={onNavigate}
          currentLang={currentLang}
          onSelectLang={onSelectLang}
        />
      </header>
    </>
  );
};
