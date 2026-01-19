/**
 * Color palette with semantic tokens
 * iOS-first design with proper dark mode support
 */

export const colors = {
  light: {
    // Primary colors
    primary: '#007AFF',
    primaryDark: '#0051D5',
    primaryLight: '#5AC8FA',
    
    // Secondary colors
    secondary: '#5856D6',
    secondaryDark: '#3634A3',
    secondaryLight: '#AF52DE',
    
    // Background colors
    background: '#FFFFFF',
    backgroundSecondary: '#F2F2F7',
    backgroundTertiary: '#FFFFFF',
    
    // Surface colors
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    surfaceSecondary: '#F2F2F7',
    
    // Text colors
    text: '#000000',
    textSecondary: '#3C3C43',
    textTertiary: '#3C3C4399', // 60% opacity
    textQuaternary: '#3C3C434D', // 30% opacity
    
    // Separator colors
    separator: '#3C3C434A', // 29% opacity
    separatorOpaque: '#C6C6C8',
    
    // System colors
    systemBlue: '#007AFF',
    systemGreen: '#34C759',
    systemIndigo: '#5856D6',
    systemOrange: '#FF9500',
    systemPink: '#FF2D55',
    systemPurple: '#AF52DE',
    systemRed: '#FF3B30',
    systemTeal: '#5AC8FA',
    systemYellow: '#FFCC00',
    systemGray: '#8E8E93',
    systemGray2: '#AEAEB2',
    systemGray3: '#C7C7CC',
    systemGray4: '#D1D1D6',
    systemGray5: '#E5E5EA',
    systemGray6: '#F2F2F7',
    
    // Tuner specific
    tunerInTune: '#34C759',
    tunerFlat: '#007AFF',
    tunerSharp: '#FF3B30',
    tunerNeedle: '#007AFF',
    tunerBackground: '#F2F2F7',
  },
  dark: {
    // Primary colors
    primary: '#0A84FF',
    primaryDark: '#0051D5',
    primaryLight: '#64D2FF',
    
    // Secondary colors
    secondary: '#5E5CE6',
    secondaryDark: '#3634A3',
    secondaryLight: '#BF5AF2',
    
    // Background colors
    background: '#000000',
    backgroundSecondary: '#1C1C1E',
    backgroundTertiary: '#2C2C2E',
    
    // Surface colors
    surface: '#1C1C1E',
    surfaceElevated: '#2C2C2E',
    surfaceSecondary: '#2C2C2E',
    
    // Text colors
    text: '#FFFFFF',
    textSecondary: '#EBEBF5',
    textTertiary: '#EBEBF599', // 60% opacity
    textQuaternary: '#EBEBF54D', // 30% opacity
    
    // Separator colors
    separator: '#38383A',
    separatorOpaque: '#38383A',
    
    // System colors
    systemBlue: '#0A84FF',
    systemGreen: '#30D158',
    systemIndigo: '#5E5CE6',
    systemOrange: '#FF9F0A',
    systemPink: '#FF375F',
    systemPurple: '#BF5AF2',
    systemRed: '#FF453A',
    systemTeal: '#64D2FF',
    systemYellow: '#FFD60A',
    systemGray: '#8E8E93',
    systemGray2: '#636366',
    systemGray3: '#48484A',
    systemGray4: '#3A3A3C',
    systemGray5: '#2C2C2E',
    systemGray6: '#1C1C1E',
    
    // Tuner specific
    tunerInTune: '#30D158',
    tunerFlat: '#0A84FF',
    tunerSharp: '#FF453A',
    tunerNeedle: '#0A84FF',
    tunerBackground: '#1C1C1E',
  },
} as const;

export type ColorScheme = keyof typeof colors;
export type ColorKey = keyof typeof colors.light;
