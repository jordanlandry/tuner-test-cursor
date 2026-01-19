/**
 * Storage key constants
 * Centralized keys for AsyncStorage to prevent typos and conflicts
 */

export const STORAGE_KEYS = {
  // Tunings
  USER_TUNINGS: '@tunings/user',
  
  // Settings
  THEME: '@settings/theme',
  A4_REFERENCE: '@settings/a4Reference',
  HAPTICS_ENABLED: '@settings/hapticsEnabled',
  
  // App state
  ACTIVE_TUNING_ID: '@app/activeTuningId',
} as const;

export type StorageKey = typeof STORAGE_KEYS[keyof typeof STORAGE_KEYS];
