'use client';

import React from 'react';
import Icon from '../Icon/Icon';

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: string;
  iconPosition?: 'left' | 'right';
  isLoading?: boolean;
  fullWidth?: boolean;
  children?: React.ReactNode;
}

const Button = ({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  isLoading = false,
  fullWidth = false,
  disabled = false,
  className = '',
  children,
  ...props
}: ButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-lg font-cta transition-default disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantStyles = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-cta hover:scale-105',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-md',
    accent: 'bg-accent text-accent-foreground hover:bg-accent/90 shadow-md',
    ghost: 'bg-transparent text-text-primary hover:bg-muted hover:text-primary border border-border',
    destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-md',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyle} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <Icon name="ArrowPathIcon" size={20} className="animate-spin" />
          <span>Loading...</span>
        </>
      ) : (
        <>
          {icon && iconPosition === 'left' && <Icon name={icon} size={20} />}
          {children}
          {icon && iconPosition === 'right' && <Icon name={icon} size={20} />}
        </>
      )}
    </button>
  );
};

export default Button;
