'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Filter {
  id: string;
  label: string;
  icon: string;
  count?: number;
}

interface QuickFilterToolbarProps {
  onFilterChange?: (activeFilters: string[]) => void;
  className?: string;
}

const QuickFilterToolbar = ({ onFilterChange, className = '' }: QuickFilterToolbarProps) => {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const filters: Filter[] = [
    { id: 'live-music', label: 'Live Music', icon: 'MusicalNoteIcon', count: 8 },
    { id: 'family-friendly', label: 'Family Friendly', icon: 'UserGroupIcon', count: 15 },
    { id: 'pet-friendly', label: 'Pet Friendly', icon: 'HeartIcon', count: 6 },
    { id: 'historic', label: 'Historic Sites', icon: 'BuildingLibraryIcon', count: 12 },
    { id: 'outdoor', label: 'Outdoor', icon: 'MapIcon', count: 10 },
    { id: 'dining', label: 'Fine Dining', icon: 'SparklesIcon', count: 9 },
  ];

  const toggleFilter = (filterId: string) => {
    const newFilters = activeFilters.includes(filterId)
      ? activeFilters.filter(id => id !== filterId)
      : [...activeFilters, filterId];
    
    setActiveFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const clearFilters = () => {
    setActiveFilters([]);
    onFilterChange?.([]);
  };

  return (
    <div className={`bg-muted border-y border-border py-4 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Icon name="FunnelIcon" size={20} className="text-primary" />
            <h3 className="font-headline font-semibold text-foreground">
              Filter Experiences
            </h3>
          </div>
          {activeFilters.length > 0 && (
            <button
              onClick={clearFilters}
              className="text-sm text-primary hover:text-primary/80 font-body font-semibold transition-default"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Desktop/Tablet - Full Toolbar */}
        <div className="hidden sm:flex items-center gap-2 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => toggleFilter(filter.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-default ${
                activeFilters.includes(filter.id)
                  ? 'bg-primary text-primary-foreground border-primary shadow-cta'
                  : 'bg-background text-text-primary border-border hover:border-primary hover:bg-primary/5'
              }`}
            >
              <Icon name={filter.icon as any} size={18} />
              <span className="font-body font-semibold">{filter.label}</span>
              {filter.count && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  activeFilters.includes(filter.id)
                    ? 'bg-primary-foreground/20'
                    : 'bg-muted'
                }`}>
                  {filter.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Mobile - Horizontal Scroll */}
        <div className="sm:hidden overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-2 pb-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => toggleFilter(filter.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border whitespace-nowrap transition-default flex-shrink-0 ${
                  activeFilters.includes(filter.id)
                    ? 'bg-primary text-primary-foreground border-primary shadow-cta'
                    : 'bg-background text-text-primary border-border'
                }`}
              >
                <Icon name={filter.icon as any} size={18} />
                <span className="font-body font-semibold text-sm">{filter.label}</span>
                {filter.count && (
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    activeFilters.includes(filter.id)
                      ? 'bg-primary-foreground/20'
                      : 'bg-muted'
                  }`}>
                    {filter.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {activeFilters.length > 0 && (
          <div className="mt-3 flex items-center gap-2 text-sm text-text-secondary">
            <Icon name="CheckCircleIcon" size={16} className="text-success" variant="solid" />
            <span>
              Showing {activeFilters.length} {activeFilters.length === 1 ? 'filter' : 'filters'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuickFilterToolbar;