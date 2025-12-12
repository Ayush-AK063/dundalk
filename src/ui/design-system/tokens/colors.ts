/**
 * Design System Color Tokens
 * Dundalk Tourism Platform Color Palette
 */

export const colors = {
  // Primary Colors
  primary: {
    DEFAULT: '#0F6B4D', // Dundalk Green - CTAs and booking buttons
    foreground: '#FFFFFF',
    hover: '#0D5A3F',
    light: '#4BAF8C',
  },

  // Secondary Colors
  secondary: {
    DEFAULT: '#1E4F8A', // Cooley Blue - navigation and trust elements
    foreground: '#FFFFFF',
    hover: '#163D6E',
    light: '#3D6FA8',
  },

  // Accent Colors
  accent: {
    DEFAULT: '#D4A857', // Louth Gold - deals, savings badges, urgency
    foreground: '#222222',
    hover: '#C59843',
    light: '#E5C482',
  },

  // Background Colors
  background: {
    DEFAULT: '#FFFFFF', // Clean white background
    secondary: '#F9FAFB',
  },

  // Foreground/Text Colors
  foreground: {
    DEFAULT: '#222222', // Charcoal - primary text
    secondary: '#444444', // Slate - supporting text
    tertiary: '#666666',
    muted: '#888888',
  },

  // Surface Colors
  card: {
    DEFAULT: '#FFFFFF',
    foreground: '#222222',
  },

  popover: {
    DEFAULT: '#FFFFFF',
    foreground: '#222222',
  },

  // Muted Colors
  muted: {
    DEFAULT: '#E8F6F2', // Mint Tint - section separation
    foreground: '#444444',
  },

  // Utility Colors
  border: {
    DEFAULT: '#B8B8B8', // gray-400 - form inputs and card separations
    light: '#E5E7EB',
    dark: '#9CA3AF',
  },

  input: {
    DEFAULT: '#FFFFFF',
    border: '#B8B8B8',
  },

  ring: {
    DEFAULT: '#0F6B4D', // Dundalk Green
  },

  // Status Colors
  success: {
    DEFAULT: '#4BAF8C', // Soft Green - confirmation
    foreground: '#FFFFFF',
    light: '#6BC9A8',
    dark: '#3A8C70',
  },

  warning: {
    DEFAULT: '#D4A857', // Louth Gold - scarcity
    foreground: '#222222',
    light: '#E5C482',
    dark: '#B88E3F',
  },

  error: {
    DEFAULT: '#C53030', // red-600 - validation
    foreground: '#FFFFFF',
    light: '#E57373',
    dark: '#9B2626',
  },

  destructive: {
    DEFAULT: '#C53030',
    foreground: '#FFFFFF',
  },

  // Additional Semantic Colors
  text: {
    primary: '#222222', // Charcoal
    secondary: '#444444', // Slate
    tertiary: '#666666',
    disabled: '#9CA3AF',
    inverse: '#FFFFFF',
  },

  surface: {
    DEFAULT: '#E8F6F2', // Mint Tint
    overlay: 'rgba(0, 0, 0, 0.5)',
  },
} as const;

export type ColorToken = typeof colors;
