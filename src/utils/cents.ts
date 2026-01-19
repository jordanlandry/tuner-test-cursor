/**
 * Cent deviation calculation utilities
 * A cent is 1/100th of a semitone
 */

/**
 * Calculate cents deviation between two frequencies
 * @param actualHz Actual frequency in Hz
 * @param targetHz Target frequency in Hz
 * @returns Cents deviation (positive = sharp, negative = flat)
 */
export function calculateCents(actualHz: number, targetHz: number): number {
  if (targetHz <= 0 || actualHz <= 0) {
    return 0;
  }
  
  // Cents = 1200 * log2(actualHz / targetHz)
  const cents = 1200 * Math.log2(actualHz / targetHz);
  
  return Math.round(cents * 100) / 100; // Round to 2 decimal places
}

/**
 * Check if a frequency is within acceptable tuning range
 * @param actualHz Actual frequency in Hz
 * @param targetHz Target frequency in Hz
 * @param toleranceCents Tolerance in cents (default: 5 cents)
 * @returns True if within tolerance
 */
export function isInTune(actualHz: number, targetHz: number, toleranceCents: number = 5): boolean {
  const cents = Math.abs(calculateCents(actualHz, targetHz));
  return cents <= toleranceCents;
}

/**
 * Get tuning status based on cents deviation
 * @param cents Cents deviation
 * @returns Status: 'flat' | 'in-tune' | 'sharp'
 */
export function getTuningStatus(cents: number): 'flat' | 'in-tune' | 'sharp' {
  const tolerance = 5; // 5 cents tolerance
  
  if (cents < -tolerance) {
    return 'flat';
  } else if (cents > tolerance) {
    return 'sharp';
  } else {
    return 'in-tune';
  }
}

/**
 * Normalize cents to range [-50, 50] for display
 * @param cents Cents deviation
 * @returns Normalized cents value
 */
export function normalizeCents(cents: number): number {
  return Math.max(-50, Math.min(50, cents));
}
