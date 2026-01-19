/**
 * Theme system entry point
 * Provides theme values and hooks for accessing theme
 */

import { useColorScheme as useRNColorScheme } from 'react-native';
import { colors, type ColorScheme, type ColorKey } from './colors';
import { spacing, type Spacing } from './spacing';
import { typography, type TypographyKey } from './typography';

export { colors, spacing, typography };
export type { ColorScheme, ColorKey, Spacing, TypographyKey };

/**
 * Get theme colors for current color scheme
 */
export function useThemeColors() {
  const systemColorScheme = useRNColorScheme();
  const colorScheme: ColorScheme = systemColorScheme === 'dark' ? 'dark' : 'light';
  
  return colors[colorScheme];
}

/**
 * Get a specific color value
 */
export function useThemeColor(colorKey: ColorKey): string {
  const themeColors = useThemeColors();
  return themeColors[colorKey];
}

/**
 * Get spacing value
 */
export function useSpacing(): typeof spacing {
  return spacing;
}

/**
 * Get typography style
 */
export function useTypography(key: TypographyKey) {
  return typography[key];
}
