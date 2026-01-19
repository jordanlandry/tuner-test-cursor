/**
 * AsyncStorage wrapper with type safety
 * Provides typed get/set/remove operations
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, type StorageKey } from './keys';

/**
 * Get a value from storage
 */
export async function getStorageItem<T>(key: StorageKey): Promise<T | null> {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value === null) {
      return null;
    }
    return JSON.parse(value) as T;
  } catch (error) {
    console.error(`Error reading storage key ${key}:`, error);
    return null;
  }
}

/**
 * Set a value in storage
 */
export async function setStorageItem<T>(key: StorageKey, value: T): Promise<void> {
  try {
    const serialized = JSON.stringify(value);
    await AsyncStorage.setItem(key, serialized);
  } catch (error) {
    console.error(`Error writing storage key ${key}:`, error);
    throw error;
  }
}

/**
 * Remove a value from storage
 */
export async function removeStorageItem(key: StorageKey): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing storage key ${key}:`, error);
    throw error;
  }
}

/**
 * Clear all app storage
 */
export async function clearStorage(): Promise<void> {
  try {
    const keys = Object.values(STORAGE_KEYS);
    await AsyncStorage.multiRemove(keys);
  } catch (error) {
    console.error('Error clearing storage:', error);
    throw error;
  }
}

/**
 * Get multiple items from storage
 */
export async function getMultipleStorageItems<T>(
  keys: StorageKey[]
): Promise<Record<StorageKey, T | null>> {
  try {
    const values = await AsyncStorage.multiGet(keys);
    const result: Record<string, T | null> = {};
    
    for (const [key, value] of values) {
      result[key] = value ? (JSON.parse(value) as T) : null;
    }
    
    return result as Record<StorageKey, T | null>;
  } catch (error) {
    console.error('Error reading multiple storage keys:', error);
    return {} as Record<StorageKey, T | null>;
  }
}

/**
 * Set multiple items in storage
 */
export async function setMultipleStorageItems<T>(
  items: Record<StorageKey, T>
): Promise<void> {
  try {
    const entries = Object.entries(items).map(([key, value]) => [
      key,
      JSON.stringify(value),
    ]);
    await AsyncStorage.multiSet(entries);
  } catch (error) {
    console.error('Error writing multiple storage keys:', error);
    throw error;
  }
}
