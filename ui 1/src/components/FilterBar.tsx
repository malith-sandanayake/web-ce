import React from 'react';

interface FilterBarProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  className?: string;
}

/**
 * FilterBar Component
 * Accessible horizontal pill filters for tagging and categorization.
 */
export const FilterBar: React.FC<FilterBarProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  className = '',
}) => {
  return (
    <div
      role="tablist"
      aria-label="Filter categories"
      className={`flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none ${className}`}
    >
      {categories.map((cat) => {
        const isSelected = selectedCategory === cat;
        return (
          <button
            key={cat}
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-caption font-medium whitespace-nowrap transition-all duration-fast ease-apple focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
              isSelected
                ? 'bg-accent text-white shadow-subtle'
                : 'bg-surface border border-border-subtle text-content-secondary hover:text-content-primary hover:border-border-strong'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};
