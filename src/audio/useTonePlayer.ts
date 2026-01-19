/**
 * React hook for playing reference tones
 */

import { useCallback } from 'react';
import { nativeAudioModule } from './NativeAudioModule';
import { noteToHz } from '@/src/utils/notes';
import type { NoteName } from '@/src/utils/notes';

export function useTonePlayer(a4Reference: number = 440) {
  const playNote = useCallback(
    async (note: NoteName, octave: number, duration: number = 2.0) => {
      try {
        const frequency = noteToHz(note, octave, a4Reference);
        await nativeAudioModule.playTone(frequency, duration);
      } catch (error) {
        console.error('Error playing note:', error);
      }
    },
    [a4Reference]
  );

  const playFrequency = useCallback(async (frequency: number, duration: number = 2.0) => {
    try {
      await nativeAudioModule.playTone(frequency, duration);
    } catch (error) {
      console.error('Error playing frequency:', error);
    }
  }, []);

  const stop = useCallback(() => {
    nativeAudioModule.stopTone();
  }, []);

  return {
    playNote,
    playFrequency,
    stop,
  };
}
