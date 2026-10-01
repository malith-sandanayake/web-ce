import React from 'react';
import { AudienceGatewayItem } from './constants';

export interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  audienceGateways: AudienceGatewayItem[];
  onNavigate?: (path: string) => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  isOpen,
  onClose,
  audienceGateways,
  onNavigate,
}) => {
  if (!isOpen) return null;

  return (
    <div className="hidden md:block border-t border-border-hairline bg-surface/98 backdrop-blur-md shadow-dropdown animate-in fade-in duration-fast">
      <div className="max-w-default mx-auto px-6 py-8">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-border-hairline">
          <div>
            <div className="font-mono text-mono-tag uppercase tracking-wider text-accent">
              Constituent Pathways
            </div>
            <h3 className="text-heading-sm font-semibold text-content-primary">
              Tailored Gateways by Audience
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-caption text-content-tertiary hover:text-content-primary font-mono"
          >
            [Close ESC]
          </button>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {audienceGateways.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                onClick={() => {
                  onNavigate?.(item.path);
                  onClose();
                }}
                className="p-5 rounded-md bg-surface-subtle border border-border-hairline hover:border-border-strong hover:bg-surface transition-all duration-normal cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-sm bg-accent-subtle text-accent flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                </div>
                <div className="font-semibold text-body-sm text-content-primary group-hover:text-accent transition-colors">
                  {item.title}
                </div>
                <p className="text-caption text-content-secondary mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
