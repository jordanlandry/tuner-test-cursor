/**
 * Tuning types and default tunings
 */

import type { NoteName } from '@/src/utils/notes';
import type { Tuning, Note } from '@/src/redux/slices/tuningsSlice';

export type { Tuning, Note };

/**
 * Default tunings for various instruments
 */
export const DEFAULT_TUNINGS: Tuning[] = [
  // 6-string guitar tunings
  {
    id: 'standard-6',
    name: 'Standard',
    stringCount: 6,
    notes: [
      { note: 'E', octave: 2 },
      { note: 'A', octave: 2 },
      { note: 'D', octave: 3 },
      { note: 'G', octave: 3 },
      { note: 'B', octave: 3 },
      { note: 'E', octave: 4 },
    ],
    isDefault: true,
  },
  {
    id: 'drop-d-6',
    name: 'Drop D',
    stringCount: 6,
    notes: [
      { note: 'D', octave: 2 },
      { note: 'A', octave: 2 },
      { note: 'D', octave: 3 },
      { note: 'G', octave: 3 },
      { note: 'B', octave: 3 },
      { note: 'E', octave: 4 },
    ],
    isDefault: true,
  },
  {
    id: 'half-step-down-6',
    name: 'Half Step Down',
    stringCount: 6,
    notes: [
      { note: 'D#', octave: 2 },
      { note: 'G#', octave: 2 },
      { note: 'C#', octave: 3 },
      { note: 'F#', octave: 3 },
      { note: 'A#', octave: 3 },
      { note: 'D#', octave: 4 },
    ],
    isDefault: true,
  },
  // 4-string bass tunings
  {
    id: 'standard-4-bass',
    name: 'Bass Standard',
    stringCount: 4,
    notes: [
      { note: 'E', octave: 1 },
      { note: 'A', octave: 1 },
      { note: 'D', octave: 2 },
      { note: 'G', octave: 2 },
    ],
    isDefault: true,
  },
  // 5-string bass tunings
  {
    id: 'standard-5-bass',
    name: '5-String Bass',
    stringCount: 5,
    notes: [
      { note: 'B', octave: 0 },
      { note: 'E', octave: 1 },
      { note: 'A', octave: 1 },
      { note: 'D', octave: 2 },
      { note: 'G', octave: 2 },
    ],
    isDefault: true,
  },
  // 7-string guitar
  {
    id: 'standard-7',
    name: '7-String Standard',
    stringCount: 7,
    notes: [
      { note: 'B', octave: 1 },
      { note: 'E', octave: 2 },
      { note: 'A', octave: 2 },
      { note: 'D', octave: 3 },
      { note: 'G', octave: 3 },
      { note: 'B', octave: 3 },
      { note: 'E', octave: 4 },
    ],
    isDefault: true,
  },
  // 8-string guitar
  {
    id: 'standard-8',
    name: '8-String Standard',
    stringCount: 8,
    notes: [
      { note: 'F#', octave: 1 },
      { note: 'B', octave: 1 },
      { note: 'E', octave: 2 },
      { note: 'A', octave: 2 },
      { note: 'D', octave: 3 },
      { note: 'G', octave: 3 },
      { note: 'B', octave: 3 },
      { note: 'E', octave: 4 },
    ],
    isDefault: true,
  },
  // 12-string guitar
  {
    id: 'standard-12',
    name: '12-String Standard',
    stringCount: 12,
    notes: [
      { note: 'E', octave: 2 },
      { note: 'E', octave: 3 },
      { note: 'A', octave: 2 },
      { note: 'A', octave: 3 },
      { note: 'D', octave: 3 },
      { note: 'D', octave: 4 },
      { note: 'G', octave: 3 },
      { note: 'G', octave: 4 },
      { note: 'B', octave: 3 },
      { note: 'B', octave: 3 },
      { note: 'E', octave: 4 },
      { note: 'E', octave: 4 },
    ],
    isDefault: true,
  },
];

/**
 * Get default tuning by ID
 */
export function getDefaultTuningById(id: string): Tuning | undefined {
  return DEFAULT_TUNINGS.find((tuning) => tuning.id === id);
}

/**
 * Get default tunings for a specific string count
 */
export function getDefaultTuningsByStringCount(
  stringCount: 4 | 5 | 6 | 7 | 8 | 12
): Tuning[] {
  return DEFAULT_TUNINGS.filter((tuning) => tuning.stringCount === stringCount);
}
