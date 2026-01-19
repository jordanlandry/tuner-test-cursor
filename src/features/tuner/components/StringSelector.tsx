/**
 * String selector component
 */

import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useThemeColors, useSpacing, useTypography } from '@/src/theme';
import { formatNote } from '@/src/utils/notes';
import type { Tuning } from '@/src/features/tunings/types';

interface StringSelectorProps {
  tuning: Tuning;
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export function StringSelector({ tuning, selectedIndex, onSelect }: StringSelectorProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const bodyStyle = useTypography('body');
  const headlineStyle = useTypography('headline');

  return (
    <View style={styles.container}>
      <Text
        style={[
          headlineStyle,
          {
            color: colors.text,
            marginBottom: spacing.sm,
            textAlign: 'center',
          },
        ]}>
        {tuning.name}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {tuning.notes.map((note, index) => {
          const isSelected = index === selectedIndex;
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.stringButton,
                {
                  backgroundColor: isSelected ? colors.primary : colors.surface,
                  borderColor: isSelected ? colors.primary : colors.separator,
                  padding: spacing.md,
                  marginRight: spacing.sm,
                  borderRadius: 8,
                  borderWidth: 1,
                },
              ]}
              onPress={() => onSelect(index)}
              activeOpacity={0.7}>
              <Text
                style={[
                  bodyStyle,
                  {
                    color: isSelected ? '#FFFFFF' : colors.text,
                    fontWeight: isSelected ? '600' : '400',
                  },
                ]}>
                {index + 1}
              </Text>
              <Text
                style={[
                  bodyStyle,
                  {
                    color: isSelected ? '#FFFFFF' : colors.textSecondary,
                    fontSize: 12,
                    marginTop: 2,
                  },
                ]}>
                {formatNote(note.note, note.octave)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  stringButton: {
    minWidth: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
