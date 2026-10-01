import React from 'react';
import { NavLinkItem, AudienceGatewayItem } from './constants';
import { Button } from '@/shared/components/ui/Button';

export interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: NavLinkItem[];
  audienceGateways: AudienceGatewayItem[];
  currentPath: string;
  onNavigate?: (path: string) => void;
  currentLang: string;
  onSelectLang?: (lang: string) => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  navLinks,
  audienceGateways,
  currentPath,
  onNavigate,
  currentLang,
  onSelectLang,
}) => {
  if (!isOpen) return null;

  return (
    <div className="md:hidden border-t border-border-hairline bg-surface p-6 space-y-6">
      <nav className="flex flex-col space-y-3">
        {navLinks.map((link) => (
          <button
            key={link.path}
            onClick={() => {
              onNavigate?.(link.path);
              onClose();
            }}
            className={`text-left py-2 font-medium text-body ${
              currentPath === link.path
                ? 'text-accent'
                : 'text-content-secondary hover:text-content-primary'
            }`}
          >
            {link.label}
          </button>
        ))}
      </nav>

      <div className="pt-4 border-t border-border-hairline space-y-3">
        <span className="font-mono text-mono-tag uppercase tracking-wider text-accent block">
          Audience Portals
        </span>
        <div className="grid grid-cols-2 gap-2 text-caption font-medium">
          {audienceGateways.map((item) => (
            <button
              key={item.title}
              onClick={() => {
                onNavigate?.(item.path);
                onClose();
              }}
              className="p-3 text-left rounded-sm bg-surface-subtle border border-border-hairline text-content-primary hover:border-accent"
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-border-hairline flex items-center justify-between">
        <span className="text-caption text-content-tertiary">Language</span>
        <div className="flex gap-1 font-mono text-mono-tag">
          {(['en', 'si', 'ta'] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => onSelectLang?.(lang)}
              className={`px-2.5 py-1 rounded-xs uppercase ${
                currentLang === lang ? 'bg-accent text-white' : 'bg-surface-inset text-content-secondary'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <Button
        variant="secondary"
        size="md"
        className="w-full"
        onClick={() => {
          alert('Intranet: Centralized gateway for academic timetables & FEeLS login');
          onClose();
        }}
      >
        Intranet Access
      </Button>
    </div>
  );
};
