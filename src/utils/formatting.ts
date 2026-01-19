/**
 * Display formatting utilities
 */

/**
 * Format frequency for display
 * @param hz Frequency in Hz
 * @param decimals Number of decimal places (default: 1)
 * @returns Formatted string (e.g., "440.0 Hz")
 */
export function formatFrequency(hz: number, decimals: number = 1): string {
  return `${hz.toFixed(decimals)} Hz`;
}

/**
 * Format cents for display
 * @param cents Cents deviation
 * @param showSign Whether to show +/- sign (default: true)
 * @returns Formatted string (e.g., "+5.2¢" or "0.0¢")
 */
export function formatCents(cents: number, showSign: boolean = true): string {
  const rounded = Math.round(cents * 10) / 10;
  
  if (showSign && rounded > 0) {
    return `+${rounded}¢`;
  } else if (showSign && rounded < 0) {
    return `${rounded}¢`;
  } else {
    return `${rounded}¢`;
  }
}

/**
 * Format note name for display (handles sharps/flats)
 * @param note Note name
 * @param useFlats Whether to use flat notation (default: false, uses sharps)
 * @returns Formatted note name
 */
export function formatNoteName(note: string, useFlats: boolean = false): string {
  if (useFlats) {
    const flatMap: Record<string, string> = {
      'C#': 'Db',
      'D#': 'Eb',
      'F#': 'Gb',
      'G#': 'Ab',
      'A#': 'Bb',
    };
    return flatMap[note] || note;
  }
  return note;
}
