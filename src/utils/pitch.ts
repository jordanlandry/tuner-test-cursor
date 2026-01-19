/**
 * Pitch calculation utilities
 */

import { calculateCents } from './cents';
import { hzToNote, noteToHz, type NoteName } from './notes';

/**
 * Get the closest note to a frequency
 * @param hz Frequency in Hz
 * @param a4Reference A4 reference frequency
 * @returns Closest note information
 */
export function getClosestNote(hz: number, a4Reference: number = 440) {
  return hzToNote(hz, a4Reference);
}

/**
 * Calculate deviation from target note
 * @param actualHz Actual frequency in Hz
 * @param targetNote Target note name
 * @param targetOctave Target octave
 * @param a4Reference A4 reference frequency
 * @returns Cents deviation from target
 */
export function calculateDeviationFromNote(
  actualHz: number,
  targetNote: NoteName,
  targetOctave: number,
  a4Reference: number = 440
): number {
  const targetHz = noteToHz(targetNote, targetOctave, a4Reference);
  return calculateCents(actualHz, targetHz);
}

/**
 * Smooth pitch values using exponential moving average
 * @param currentValue Current pitch value
 * @param previousValue Previous smoothed value
 * @param alpha Smoothing factor (0-1, lower = more smoothing)
 * @returns Smoothed value
 */
export function smoothPitch(currentValue: number, previousValue: number | null, alpha: number = 0.1): number {
  if (previousValue === null) {
    return currentValue;
  }
  
  return alpha * currentValue + (1 - alpha) * previousValue;
}

/**
 * Check if pitch value is valid (within reasonable range for musical instruments)
 * @param hz Frequency in Hz
 * @returns True if valid
 */
export function isValidPitch(hz: number): boolean {
  // Typical range: 27.5 Hz (A0) to 4186 Hz (C8)
  // Extended range for safety: 20 Hz to 5000 Hz
  return hz >= 20 && hz <= 5000;
}
