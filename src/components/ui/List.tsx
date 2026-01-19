/**
 * iOS-style List container component
 */

import React from 'react';
import { View, StyleSheet, type ViewProps } from 'react-native';
import { useThemeColors, useSpacing } from '@/src/theme';

interface ListProps extends ViewProps {
  children: React.ReactNode;
}

export function List({ children, style, ...props }: ListProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();

  return (
    <View
      style={[
        styles.list,
        {
          backgroundColor: colors.backgroundSecondary,
        },
        style,
      ]}
      {...props}>
      {children}
    </View>
  );
}

interface ListSectionProps extends ViewProps {
  children: React.ReactNode;
  header?: string;
}

export function ListSection({ children, header, style, ...props }: ListSectionProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();

  return (
    <View style={[{ marginTop: spacing.lg }, style]} {...props}>
      {children}
    </View>
  );
}

interface ListItemProps extends ViewProps {
  children: React.ReactNode;
  first?: boolean;
  last?: boolean;
}

export function ListItem({ children, first = false, last = false, style, ...props }: ListItemProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();

  return (
    <View
      style={[
        styles.item,
        {
          backgroundColor: colors.surface,
          borderTopWidth: first ? 0 : StyleSheet.hairlineWidth,
          borderTopColor: colors.separator,
          borderBottomWidth: last ? StyleSheet.hairlineWidth : 0,
          borderBottomColor: colors.separator,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
        },
        style,
      ]}
      {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  item: {
    minHeight: 44,
    justifyContent: 'center',
  },
});
