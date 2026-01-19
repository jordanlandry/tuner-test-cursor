/**
 * iOS-style SegmentedControl component
 */

import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useThemeColors, useSpacing, useTypography } from '@/src/theme';

interface SegmentedControlProps {
  segments: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export function SegmentedControl({
  segments,
  selectedIndex,
  onSelect,
}: SegmentedControlProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const bodyStyle = useTypography('body');

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.systemGray5,
          borderRadius: 8,
          padding: 2,
        },
      ]}>
      {segments.map((segment, index) => {
        const isSelected = index === selectedIndex;
        return (
          <TouchableOpacity
            key={index}
            style={[
              styles.segment,
              {
                flex: 1,
                backgroundColor: isSelected ? colors.surface : 'transparent',
                borderRadius: 6,
                paddingVertical: spacing.xs,
                paddingHorizontal: spacing.sm,
              },
            ]}
            onPress={() => onSelect(index)}
            activeOpacity={0.7}>
            <Text
              style={[
                bodyStyle,
                {
                  color: isSelected ? colors.text : colors.textSecondary,
                  fontWeight: isSelected ? '600' : '400',
                  textAlign: 'center',
                },
              ]}>
              {segment}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  segment: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
