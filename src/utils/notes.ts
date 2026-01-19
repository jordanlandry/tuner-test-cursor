/**
 * Note name conversion utilities
 * Converts between Hz frequency and note names (with octave)
 */

export type NoteName = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B';

export const NOTE_NAMES: NoteName[] = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export const NOTE_NAMES_FLAT: string[] = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export interface Note {
  note: NoteName;
  octave: number;
}

export interface NoteWithCents extends Note {
  cents: number; // Deviation from exact note in cents (-50 to +50)
}

/**
 * Convert frequency (Hz) to note name, octave, and cents deviation
 * @param hz Frequency in Hz
 * @param a4Reference A4 reference frequency (default 440 Hz)
 * @returns Note with octave and cents deviation
 */
export function hzToNote(hz: number, a4Reference: number = 440): NoteWithCents {
  if (hz <= 0) {
    return { note: 'A', octave: 4, cents: 0 };
  }

  // Calculate semitones from A4
  // A4 is at 440 Hz (or a4Reference)
  const semitonesFromA4 = 12 * Math.log2(hz / a4Reference);
  
  // A4 is note index 9 (A) in octave 4
  // C4 is 9 semitones below A4
  const semitonesFromC0 = semitonesFromA4 + 9 + 4 * 12;
  
  const noteIndex = Math.round(semitonesFromC0) % 12;
  const octave = Math.floor(semitonesFromC0 / 12);
  
  // Calculate cents deviation
  const exactSemitones = 12 * Math.log2(hz / a4Reference) + 9 + 4 * 12;
  const cents = (exactSemitones - Math.round(exactSemitones)) * 100;
  
  // Handle negative note indices
  const adjustedNoteIndex = noteIndex < 0 ? noteIndex + 12 : noteIndex;
  const adjustedOctave = noteIndex < 0 ? octave - 1 : octave;
  
  return {
    note: NOTE_NAMES[adjustedNoteIndex],
    octave: Math.max(0, adjustedOctave),
    cents: Math.round(cents * 100) / 100, // Round to 2 decimal places
  };
}

/**
 * Convert note name and octave to frequency (Hz)
 * @param note Note name (e.g., 'A', 'C#')
 * @param octave Octave number (e.g., 4)
 * @param a4Reference A4 reference frequency (default 440 Hz)
 * @returns Frequency in Hz
 */
export function noteToHz(note: NoteName, octave: number, a4Reference: number = 440): number {
  const noteIndex = NOTE_NAMES.indexOf(note);
  if (noteIndex === -1) {
    throw new Error(`Invalid note name: ${note}`);
  }
  
  // Calculate semitones from A4
  // C4 is 9 semitones below A4
  const semitonesFromC0 = noteIndex + octave * 12;
  const semitonesFromA4 = semitonesFromC0 - 9 - 4 * 12;
  
  // Convert semitones to frequency
  return a4Reference * Math.pow(2, semitonesFromA4 / 12);
}

/**
 * Format note name with octave for display
 * @param note Note name
 * @param octave Octave number
 * @returns Formatted string (e.g., "E4", "C#3")
 */
export function formatNote(note: NoteName, octave: number): string {
  return `${note}${octave}`;
}

/**
 * Parse note string to Note object
 * @param noteString String like "E4" or "C#3"
 * @returns Note object
 */
export function parseNote(noteString: string): Note {
  // Match note name (with optional #) and octave
  const match = noteString.match(/^([A-G])(#)?(\d+)$/);
  if (!match) {
    throw new Error(`Invalid note string: ${noteString}`);
  }
  
  const [, noteLetter, sharp, octaveStr] = match;
  const noteName = sharp ? `${noteLetter}#` : noteLetter;
  
  if (!NOTE_NAMES.includes(noteName as NoteName)) {
    throw new Error(`Invalid note name: ${noteName}`);
  }
  
  return {
    note: noteName as NoteName,
    octave: parseInt(octaveStr, 10),
  };
}
