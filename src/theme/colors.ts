/**
 * Grosser Design System - Colors
 * Uber-inspired color palette
 */

export const colors = {
  // Primary colors
  black: '#000000',
  white: '#FFFFFF',
  green: '#1DBF73',

  // Neutral greys
  grey50: '#FAFAFA',
  grey100: '#F5F5F5',
  grey200: '#EEEEEE',
  grey300: '#E0E0E0',
  grey400: '#BDBDBD',
  grey500: '#9E9E9E',
  grey600: '#757575',
  grey700: '#616161',
  grey800: '#424242',
  grey900: '#212121',

  // Functional colors
  success: '#1DBF73',
  error: '#E53935',
  warning: '#FFA726',
  info: '#29B6F6',

  // Semantic colors
  background: '#FFFFFF',
  surface: '#FAFAFA',
  text: {
    primary: '#000000',
    secondary: '#616161',
    disabled: '#BDBDBD',
    inverse: '#FFFFFF',
  },
  border: '#E0E0E0',
  divider: '#EEEEEE',

  // Interactive states
  ripple: 'rgba(0, 0, 0, 0.08)',
  overlay: 'rgba(0, 0, 0, 0.5)',
  disabled: '#F5F5F5',

  // Category colors
  category: {
    grocery: '#1DBF73',
    household: '#29B6F6',
    cosmetics: '#EC407A',
    other: '#9E9E9E',
  },
} as const;

export type ColorKey = keyof typeof colors;
