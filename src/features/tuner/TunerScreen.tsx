/**
 * Main Tuner Screen
 */

import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { useThemeColors, useSpacing } from '@/src/theme';
import { Button } from '@/src/components/ui/Button';
import { PitchDisplay } from './components/PitchDisplay';
import { DeviationIndicator } from './components/DeviationIndicator';
import { StringSelector } from './components/StringSelector';
import { useTuner } from './hooks/useTuner';
import { useAppSelector, useAppDispatch } from '@/src/redux/hooks';
import { setActiveStringIndex } from '@/src/redux/slices/tunerSlice';

export function TunerScreen() {
  const colors = useThemeColors();
  const spacing = useSpacing();

  const {
    currentPitch,
    activeTuning,
    activeStringIndex,
    isListening,
    toggleListening,
  } = useTuner();

  const dispatch = useAppDispatch();
  const currentNote = useAppSelector((state) => state.tuner.currentNote);
  const deviation = useAppSelector((state) => state.tuner.deviation);

  const handleStringSelect = (index: number) => {
    dispatch(setActiveStringIndex(index));
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}>
      <View style={styles.content}>
        {/* String Selector */}
        {activeTuning && (
          <StringSelector
            tuning={activeTuning}
            selectedIndex={activeStringIndex}
            onSelect={handleStringSelect}
          />
        )}

        {/* Pitch Display */}
        <PitchDisplay note={currentNote} cents={deviation} />

        {/* Deviation Indicator */}
        <DeviationIndicator cents={deviation} />

        {/* Listen Button */}
        <View style={[styles.actions, { padding: spacing.md }]}>
          <Button
            title={isListening ? 'Stop Listening' : 'Start Listening'}
            variant={isListening ? 'destructive' : 'primary'}
            onPress={toggleListening}
            style={{ width: '100%' }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  actions: {
    width: '100%',
  },
});
