/**
 * Tuning utilities for pitch calculation and note conversion
 */

import { noteToHz, hzToNote, formatNote, parseNote, type NoteName } from '@/src/utils/notes';
import { calculateCents } from '@/src/utils/cents';
import type { Note, Tuning } from './types';

/**
 * Get target frequency for a specific string in a tuning
 */
export function getTargetFrequency(
  tuning: Tuning,
  stringIndex: number,
  a4Reference: number = 440
): number {
  if (stringIndex < 0 || stringIndex >= tuning.notes.length) {
    throw new Error(`Invalid string index: ${stringIndex}`);
  }
  
  const note = tuning.notes[stringIndex];
  return noteToHz(note.note, note.octave, a4Reference);
}

/**
 * Calculate deviation from target tuning for a string
 */
export function calculateStringDeviation(
  actualHz: number,
  tuning: Tuning,
  stringIndex: number,
  a4Reference: number = 440
): number {
  const targetHz = getTargetFrequency(tuning, stringIndex, a4Reference);
  return calculateCents(actualHz, targetHz);
}

/**
 * Find the closest string in a tuning to a given frequency
 */
export function findClosestString(
  hz: number,
  tuning: Tuning,
  a4Reference: number = 440
): { index: number; deviation: number } {
  let closestIndex = 0;
  let minDeviation = Infinity;

  for (let i = 0; i < tuning.notes.length; i++) {
    const deviation = Math.abs(calculateStringDeviation(hz, tuning, i, a4Reference));
    if (deviation < minDeviation) {
      minDeviation = deviation;
      closestIndex = i;
    }
  }

  return {
    index: closestIndex,
    deviation: calculateStringDeviation(hz, tuning, closestIndex, a4Reference),
  };
}

/**
 * Format tuning name for display
 */
export function formatTuningName(tuning: Tuning): string {
  return `${tuning.name} (${tuning.stringCount}-string)`;
}

/**
 * Create a new tuning
 */
export function createTuning(
  name: string,
  stringCount: 4 | 5 | 6 | 7 | 8 | 12,
  notes: Note[]
): Tuning {
  if (notes.length !== stringCount) {
    throw new Error(`Note count (${notes.length}) must match string count (${stringCount})`);
  }

  return {
    id: `tuning-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    name,
    stringCount,
    notes,
    isDefault: false,
  };
}

/**
 * Validate tuning
 */
export function validateTuning(tuning: Tuning): { valid: boolean; error?: string } {
  if (!tuning.name || tuning.name.trim().length === 0) {
    return { valid: false, error: 'Tuning name is required' };
  }

  if (tuning.notes.length !== tuning.stringCount) {
    return {
      valid: false,
      error: `Note count (${tuning.notes.length}) must match string count (${tuning.stringCount})`,
    };
  }

  for (const note of tuning.notes) {
    if (!note.note || !note.octave) {
      return { valid: false, error: 'All notes must have a note name and octave' };
    }
  }

  return { valid: true };
}
