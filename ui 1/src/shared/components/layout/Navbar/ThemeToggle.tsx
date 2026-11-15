import React from 'react';
import { Sun, Moon } from 'lucide-react';

export interface ThemeToggleProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDark, onToggleTheme }) => {
  return (
    <button
      onClick={onToggleTheme}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className="p-2 rounded-sm text-content-secondary hover:text-content-primary hover:bg-surface-inset transition-colors duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
    >
      {isDark ? (
        <Sun className="w-4 h-4 stroke-[2]" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 stroke-[2]" aria-hidden="true" />
      )}
    </button>
  );
};
