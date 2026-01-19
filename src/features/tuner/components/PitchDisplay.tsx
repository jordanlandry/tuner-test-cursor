/**
 * Large note display component for tuner
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeColors, useSpacing, useTypography } from '@/src/theme';

interface PitchDisplayProps {
  note: string | null;
  cents: number;
}

export function PitchDisplay({ note, cents }: PitchDisplayProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const tunerNoteStyle = useTypography('tunerNote');
  const tunerCentsStyle = useTypography('tunerCents');
  const bodyStyle = useTypography('body');

  const displayNote = note || '--';
  const displayCents = cents !== 0 ? (cents > 0 ? `+${cents.toFixed(1)}` : cents.toFixed(1)) : '0.0';

  return (
    <View style={styles.container}>
      <Text
        style={[
          tunerNoteStyle,
          {
            color: colors.text,
            textAlign: 'center',
          },
        ]}>
        {displayNote}
      </Text>
      <Text
        style={[
          tunerCentsStyle,
          {
            color: colors.textSecondary,
            textAlign: 'center',
            marginTop: spacing.sm,
          },
        ]}>
        {displayCents}¢
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
});
