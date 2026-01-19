/**
 * Settings slice - manages app settings
 */

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type ThemeMode = 'light' | 'dark' | 'system';

interface SettingsState {
  theme: ThemeMode;
  a4Reference: number; // Hz, default 440
  hapticsEnabled: boolean;
}

const initialState: SettingsState = {
  theme: 'system',
  a4Reference: 440,
  hapticsEnabled: true,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.theme = action.payload;
    },
    setA4Reference: (state, action: PayloadAction<number>) => {
      state.a4Reference = action.payload;
    },
    setHapticsEnabled: (state, action: PayloadAction<boolean>) => {
      state.hapticsEnabled = action.payload;
    },
    resetSettings: (state) => {
      state.theme = 'system';
      state.a4Reference = 440;
      state.hapticsEnabled = true;
    },
  },
});

export const {
  setTheme,
  setA4Reference,
  setHapticsEnabled,
  resetSettings,
} = settingsSlice.actions;

export default settingsSlice.reducer;
