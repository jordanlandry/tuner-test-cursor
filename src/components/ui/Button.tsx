/**
 * iOS-style Button component
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  type TouchableOpacityProps,
  type TextStyle,
} from 'react-native';
import { useThemeColors, useSpacing, useTypography } from '@/src/theme';

interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  title: string;
  variant?: 'primary' | 'secondary' | 'destructive' | 'plain';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  style?: TouchableOpacityProps['style'];
  textStyle?: TextStyle;
}

export function Button({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled,
  style,
  textStyle,
  ...props
}: ButtonProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const bodyStyle = useTypography('body');

  const getButtonStyle = () => {
    const baseStyle = {
      backgroundColor: colors.primary,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: 8,
      minHeight: 44,
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
    };

    switch (variant) {
      case 'primary':
        return { ...baseStyle, backgroundColor: colors.primary };
      case 'secondary':
        return { ...baseStyle, backgroundColor: colors.secondary };
      case 'destructive':
        return { ...baseStyle, backgroundColor: colors.systemRed };
      case 'plain':
        return { ...baseStyle, backgroundColor: 'transparent', minHeight: 44 };
      default:
        return baseStyle;
    }
  };

  const getTextColor = () => {
    if (variant === 'plain') {
      return colors.primary;
    }
    return '#FFFFFF';
  };

  const getTextSize = () => {
    switch (size) {
      case 'small':
        return { fontSize: 15 };
      case 'large':
        return { fontSize: 19 };
      default:
        return { fontSize: 17 };
    }
  };

  return (
    <TouchableOpacity
      style={[getButtonStyle(), disabled && styles.disabled, style]}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}>
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <Text
          style={[
            bodyStyle,
            getTextSize(),
            { color: getTextColor() },
            textStyle,
          ]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.5,
  },
});
