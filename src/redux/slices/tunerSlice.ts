/**
 * Tuner slice - manages pitch detection state
 */

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface TunerState {
  currentPitch: number | null; // Hz
  currentNote: string | null; // e.g., "E4"
  deviation: number; // cents
  isListening: boolean;
  activeStringIndex: number;
}

const initialState: TunerState = {
  currentPitch: null,
  currentNote: null,
  deviation: 0,
  isListening: false,
  activeStringIndex: 0,
};

const tunerSlice = createSlice({
  name: 'tuner',
  initialState,
  reducers: {
    setCurrentPitch: (state, action: PayloadAction<number | null>) => {
      state.currentPitch = action.payload;
    },
    setCurrentNote: (state, action: PayloadAction<string | null>) => {
      state.currentNote = action.payload;
    },
    setDeviation: (state, action: PayloadAction<number>) => {
      state.deviation = action.payload;
    },
    setIsListening: (state, action: PayloadAction<boolean>) => {
      state.isListening = action.payload;
    },
    setActiveStringIndex: (state, action: PayloadAction<number>) => {
      state.activeStringIndex = action.payload;
    },
    resetTuner: (state) => {
      state.currentPitch = null;
      state.currentNote = null;
      state.deviation = 0;
      state.isListening = false;
    },
  },
});

export const {
  setCurrentPitch,
  setCurrentNote,
  setDeviation,
  setIsListening,
  setActiveStringIndex,
  resetTuner,
} = tunerSlice.actions;

export default tunerSlice.reducer;
