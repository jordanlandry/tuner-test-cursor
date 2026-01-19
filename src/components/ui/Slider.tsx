/**
 * iOS-style Slider component
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Slider as RNSlider } from '@react-native-community/slider';
import { useThemeColors, useSpacing, useTypography } from '@/src/theme';

interface SliderProps {
  value: number;
  onValueChange: (value: number) => void;
  minimumValue?: number;
  maximumValue?: number;
  step?: number;
  label?: string;
  formatValue?: (value: number) => string;
}

export function Slider({
  value,
  onValueChange,
  minimumValue = 0,
  maximumValue = 100,
  step = 1,
  label,
  formatValue,
}: SliderProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const bodyStyle = useTypography('body');
  const captionStyle = useTypography('caption1');

  const displayValue = formatValue ? formatValue(value) : value.toFixed(1);

  return (
    <View style={styles.container}>
      {label && (
        <View style={styles.labelContainer}>
          <Text style={[bodyStyle, { color: colors.text }]}>{label}</Text>
          <Text style={[captionStyle, { color: colors.textSecondary }]}>
            {displayValue}
          </Text>
        </View>
      )}
      <RNSlider
        style={styles.slider}
        value={value}
        onValueChange={onValueChange}
        minimumValue={minimumValue}
        maximumValue={maximumValue}
        step={step}
        minimumTrackTintColor={colors.primary}
        maximumTrackTintColor={colors.systemGray4}
        thumbTintColor={colors.primary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  slider: {
    width: '100%',
    height: 40,
  },
});
