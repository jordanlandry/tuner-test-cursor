/**
 * React hook for pitch detection
 */

import { useEffect, useRef } from 'react';
import { nativeAudioModule } from './NativeAudioModule';
import { useAppDispatch } from '@/src/redux/hooks';
import { setCurrentPitch } from '@/src/redux/slices/tunerSlice';
import { isValidPitch, smoothPitch } from '@/src/utils/pitch';

export function usePitchDetection(isListening: boolean) {
  const dispatch = useAppDispatch();
  const previousPitchRef = useRef<number | null>(null);
  const unsubscribeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (isListening) {
      // Start listening
      nativeAudioModule
        .startListening()
        .then(() => {
          // Subscribe to pitch events
          const unsubscribe = nativeAudioModule.addPitchListener((pitch: number) => {
            if (isValidPitch(pitch)) {
              // Smooth the pitch
              const smoothed = smoothPitch(pitch, previousPitchRef.current, 0.1);
              previousPitchRef.current = smoothed;
              
              // Update Redux store (throttled by native module)
              dispatch(setCurrentPitch(smoothed));
            }
          });
          
          unsubscribeRef.current = unsubscribe;
        })
        .catch((error) => {
          console.error('Failed to start pitch detection:', error);
        });
    } else {
      // Stop listening
      nativeAudioModule.stopListening();
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
        unsubscribeRef.current = null;
      }
      previousPitchRef.current = null;
    }

    return () => {
      // Cleanup on unmount
      nativeAudioModule.stopListening();
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
        unsubscribeRef.current = null;
      }
    };
  }, [isListening, dispatch]);
}
