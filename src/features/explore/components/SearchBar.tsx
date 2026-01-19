/**
 * iOS-style Search Bar component
 */

import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useThemeColors, useSpacing, useTypography } from '@/src/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search songs...',
  onClear,
}: SearchBarProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const bodyStyle = useTypography('body');

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderRadius: 10,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
        },
      ]}>
      <IconSymbol name="magnifyingglass" size={16} color={colors.textSecondary} />
      <TextInput
        style={[
          styles.input,
          bodyStyle,
          {
            color: colors.text,
            marginLeft: spacing.sm,
            flex: 1,
          },
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textTertiary}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 && onClear && (
        <TouchableOpacity onPress={onClear} style={{ marginLeft: spacing.xs }}>
          <IconSymbol name="xmark.circle.fill" size={18} color={colors.textSecondary} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 8,
  },
  input: {
    fontSize: 17,
  },
});
