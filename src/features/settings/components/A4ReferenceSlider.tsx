/**
 * A4 reference pitch slider component
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeColors, useSpacing, useTypography } from '@/src/theme';
import { Slider } from '@/src/components/ui/Slider';

interface A4ReferenceSliderProps {
  value: number;
  onChange: (value: number) => void;
}

export function A4ReferenceSlider({ value, onChange }: A4ReferenceSliderProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const bodyStyle = useTypography('body');

  return (
    <View style={[styles.container, { padding: spacing.md }]}>
      <View style={styles.header}>
        <Text style={[bodyStyle, { color: colors.text }]}>A4 Reference Pitch</Text>
        <Text style={[bodyStyle, { color: colors.textSecondary }]}>
          {value.toFixed(1)} Hz
        </Text>
      </View>
      <Slider
        value={value}
        onValueChange={onChange}
        minimumValue={430}
        maximumValue={450}
        step={0.1}
      />
      <View style={styles.labels}>
        <Text style={[styles.label, { color: colors.textTertiary }]}>430 Hz</Text>
        <Text style={[styles.label, { color: colors.textTertiary }]}>440 Hz</Text>
        <Text style={[styles.label, { color: colors.textTertiary }]}>450 Hz</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  label: {
    fontSize: 12,
  },
});
