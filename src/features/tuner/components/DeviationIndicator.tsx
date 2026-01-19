/**
 * Deviation indicator with needle animation
 */

import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  withSpring,
} from 'react-native-reanimated';
import { useThemeColors, useSpacing } from '@/src/theme';

interface DeviationIndicatorProps {
  cents: number;
}

const SCREEN_WIDTH = Dimensions.get('window').width;
const INDICATOR_WIDTH = SCREEN_WIDTH * 0.8;
const CENTER_X = INDICATOR_WIDTH / 2;
const MAX_CENTS = 50; // ±50 cents range

export function DeviationIndicator({ cents }: DeviationIndicatorProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();

  // Normalize cents to -1 to 1 range
  const normalizedCents = Math.max(-MAX_CENTS, Math.min(MAX_CENTS, cents));
  const position = (normalizedCents / MAX_CENTS) * (INDICATOR_WIDTH * 0.8);

  const animatedPosition = useDerivedValue(() => {
    return withSpring(CENTER_X + position, {
      damping: 15,
      stiffness: 150,
    });
  }, [position]);

  const needleStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: animatedPosition.value - 2 }],
    };
  });

  const getStatusColor = () => {
    const absCents = Math.abs(cents);
    if (absCents <= 5) {
      return colors.tunerInTune;
    } else if (cents < 0) {
      return colors.tunerFlat;
    } else {
      return colors.tunerSharp;
    }
  };

  return (
    <View style={styles.container}>
      {/* Scale */}
      <View
        style={[
          styles.scale,
          {
            width: INDICATOR_WIDTH,
            backgroundColor: colors.tunerBackground,
            borderRadius: 8,
            padding: spacing.md,
          },
        ]}>
        {/* Center line */}
        <View
          style={[
            styles.centerLine,
            {
              left: CENTER_X - 1,
              backgroundColor: colors.separator,
            },
          ]}
        />

        {/* Flat marker */}
        <View
          style={[
            styles.marker,
            {
              left: CENTER_X - INDICATOR_WIDTH * 0.4,
              backgroundColor: colors.tunerFlat,
            },
          ]}
        />

        {/* Sharp marker */}
        <View
          style={[
            styles.marker,
            {
              left: CENTER_X + INDICATOR_WIDTH * 0.4,
              backgroundColor: colors.tunerSharp,
            },
          ]}
        />

        {/* Needle */}
        <Animated.View
          style={[
            styles.needle,
            {
              backgroundColor: getStatusColor(),
            },
            needleStyle,
          ]}
        />
      </View>

      {/* Labels */}
      <View style={styles.labels}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>Flat</Text>
        <Text style={[styles.label, { color: colors.textSecondary }]}>In Tune</Text>
        <Text style={[styles.label, { color: colors.textSecondary }]}>Sharp</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 24,
  },
  scale: {
    height: 120,
    position: 'relative',
  },
  centerLine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 2,
  },
  marker: {
    position: 'absolute',
    top: 10,
    width: 4,
    height: 20,
    borderRadius: 2,
  },
  needle: {
    position: 'absolute',
    top: 0,
    width: 4,
    height: '100%',
    borderRadius: 2,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: INDICATOR_WIDTH,
    marginTop: 8,
    paddingHorizontal: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
  },
});
