'use client';

import React from 'react';
import Icon from '../Icon/Icon';

export interface TagProps {
  label: string;
  icon?: string;
  onRemove?: () => void;
  selected?: boolean;
  className?: string;
}

const Tag = ({ label, icon, onRemove, selected = false, className = '' }: TagProps) => {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium
        transition-default cursor-pointer
        ${selected 
          ? 'bg-primary text-primary-foreground border-primary shadow-cta' 
          : 'bg-background text-text-primary border-border hover:border-primary hover:bg-primary/5'
        }
        border
        ${className}
      `}
    >
      {icon && <Icon name={icon} size={16} />}
      <span>{label}</span>
      {onRemove && (
        <button
          onClick={onRemove}
          className="ml-1 hover:bg-black/10 rounded-full p-0.5 transition-default"
          aria-label="Remove tag"
        >
          <Icon name="XMarkIcon" size={14} />
        </button>
      )}
    </span>
  );
};

export default Tag;
