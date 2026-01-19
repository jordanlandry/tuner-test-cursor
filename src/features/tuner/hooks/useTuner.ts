/**
 * Tuner business logic hook
 */

import { useEffect, useMemo } from 'react';
import { useAppSelector, useAppDispatch } from '@/src/redux/hooks';
import { setCurrentNote, setDeviation, setIsListening } from '@/src/redux/slices/tunerSlice';
import { usePitchDetection } from '@/src/audio/usePitchDetection';
import { hzToNote } from '@/src/utils/notes';
import { calculateStringDeviation, getTargetFrequency } from '@/src/features/tunings/utils';
import type { Tuning } from '@/src/features/tunings/types';

export function useTuner() {
  const dispatch = useAppDispatch();
  const currentPitch = useAppSelector((state) => state.tuner.currentPitch);
  const activeStringIndex = useAppSelector((state) => state.tuner.activeStringIndex);
  const isListening = useAppSelector((state) => state.tuner.isListening);
  const a4Reference = useAppSelector((state) => state.settings.a4Reference);
  
  const activeTuningId = useAppSelector((state) => state.tunings.activeTuningId);
  const defaultTunings = useAppSelector((state) => state.tunings.defaultTunings);
  const userTunings = useAppSelector((state) => state.tunings.userTunings);
  
  // Get active tuning
  const activeTuning = useMemo(() => {
    if (!activeTuningId) {
      return defaultTunings.find((t) => t.id === 'standard-6') || defaultTunings[0];
    }
    
    const allTunings = [...defaultTunings, ...userTunings];
    return allTunings.find((t) => t.id === activeTuningId) || defaultTunings[0];
  }, [activeTuningId, defaultTunings, userTunings]);

  // Use pitch detection hook
  usePitchDetection(isListening);

  // Calculate current note and deviation when pitch changes
  useEffect(() => {
    if (currentPitch !== null && activeTuning) {
      // Convert pitch to note
      const noteInfo = hzToNote(currentPitch, a4Reference);
      const noteString = `${noteInfo.note}${noteInfo.octave}`;
      dispatch(setCurrentNote(noteString));

      // Calculate deviation from target string
      if (activeStringIndex >= 0 && activeStringIndex < activeTuning.notes.length) {
        const deviation = calculateStringDeviation(
          currentPitch,
          activeTuning,
          activeStringIndex,
          a4Reference
        );
        dispatch(setDeviation(deviation));
      }
    }
  }, [currentPitch, activeTuning, activeStringIndex, a4Reference, dispatch]);

  const toggleListening = () => {
    dispatch(setIsListening(!isListening));
  };

  const targetFrequency = useMemo(() => {
    if (!activeTuning || activeStringIndex < 0 || activeStringIndex >= activeTuning.notes.length) {
      return null;
    }
    return getTargetFrequency(activeTuning, activeStringIndex, a4Reference);
  }, [activeTuning, activeStringIndex, a4Reference]);

  return {
    currentPitch,
    activeTuning,
    activeStringIndex,
    isListening,
    targetFrequency,
    toggleListening,
  };
}
