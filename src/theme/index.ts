/**
 * Grosser Design System
 * Exports all theme tokens
 */

import {colors} from './colors';
import {typography, fonts} from './typography';
import {spacing, borderRadius, elevation} from './spacing';

export const theme = {
  colors,
  typography,
  fonts,
  spacing,
  borderRadius,
  elevation,
} as const;

export {colors, typography, fonts, spacing, borderRadius, elevation};

export type Theme = typeof theme;
