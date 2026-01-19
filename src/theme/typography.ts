/**
 * Typography scale with iOS Dynamic Type support
 * SF Pro-style hierarchy
 */

import { Platform } from 'react-native';

export const typography = {
  // Large Title - 34pt
  largeTitle: {
    fontSize: 34,
    fontWeight: '700' as const,
    lineHeight: 41,
    letterSpacing: 0.37,
  },
  
  // Title 1 - 28pt
  title1: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 34,
    letterSpacing: 0.36,
  },
  
  // Title 2 - 22pt
  title2: {
    fontSize: 22,
    fontWeight: '700' as const,
    lineHeight: 28,
    letterSpacing: 0.35,
  },
  
  // Title 3 - 20pt
  title3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 25,
    letterSpacing: 0.38,
  },
  
  // Headline - 17pt semibold
  headline: {
    fontSize: 17,
    fontWeight: '600' as const,
    lineHeight: 22,
    letterSpacing: -0.41,
  },
  
  // Body - 17pt regular
  body: {
    fontSize: 17,
    fontWeight: '400' as const,
    lineHeight: 22,
    letterSpacing: -0.41,
  },
  
  // Callout - 16pt
  callout: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 21,
    letterSpacing: -0.32,
  },
  
  // Subheadline - 15pt
  subheadline: {
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 20,
    letterSpacing: -0.24,
  },
  
  // Footnote - 13pt
  footnote: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 18,
    letterSpacing: -0.08,
  },
  
  // Caption 1 - 12pt
  caption1: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
    letterSpacing: 0,
  },
  
  // Caption 2 - 11pt
  caption2: {
    fontSize: 11,
    fontWeight: '400' as const,
    lineHeight: 13,
    letterSpacing: 0.07,
  },
  
  // Custom sizes for tuner
  tunerNote: {
    fontSize: 72,
    fontWeight: '700' as const,
    lineHeight: 86,
    letterSpacing: -1.5,
  },
  
  tunerCents: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 30,
    letterSpacing: -0.5,
  },
} as const;

export const fontFamilies = Platform.select({
  ios: {
    system: 'System',
    rounded: 'SF Pro Rounded',
    mono: 'SF Mono',
  },
  default: {
    system: 'System',
    rounded: 'System',
    mono: 'monospace',
  },
});

export type TypographyKey = keyof typeof typography;
