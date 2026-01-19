/**
 * Tunings slice - manages tunings and active tuning
 */

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { NoteName } from '@/src/utils/notes';

export interface Note {
  note: NoteName;
  octave: number;
}

export interface Tuning {
  id: string;
  name: string;
  stringCount: 4 | 5 | 6 | 7 | 8 | 12;
  notes: Note[];
  isDefault: boolean;
}

interface TuningsState {
  userTunings: Tuning[];
  defaultTunings: Tuning[];
  activeTuningId: string | null;
}

// Default tunings will be loaded from a separate file
const initialState: TuningsState = {
  userTunings: [],
  defaultTunings: [],
  activeTuningId: null,
};

const tuningsSlice = createSlice({
  name: 'tunings',
  initialState,
  reducers: {
    setDefaultTunings: (state, action: PayloadAction<Tuning[]>) => {
      state.defaultTunings = action.payload;
    },
    setUserTunings: (state, action: PayloadAction<Tuning[]>) => {
      state.userTunings = action.payload;
    },
    addUserTuning: (state, action: PayloadAction<Tuning>) => {
      state.userTunings.push(action.payload);
    },
    updateUserTuning: (state, action: PayloadAction<Tuning>) => {
      const index = state.userTunings.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) {
        state.userTunings[index] = action.payload;
      }
    },
    removeUserTuning: (state, action: PayloadAction<string>) => {
      state.userTunings = state.userTunings.filter((t) => t.id !== action.payload);
      // If removed tuning was active, clear active tuning
      if (state.activeTuningId === action.payload) {
        state.activeTuningId = null;
      }
    },
    setActiveTuningId: (state, action: PayloadAction<string | null>) => {
      state.activeTuningId = action.payload;
    },
    clearUserTunings: (state) => {
      state.userTunings = [];
      state.activeTuningId = null;
    },
  },
});

export const {
  setDefaultTunings,
  setUserTunings,
  addUserTuning,
  updateUserTuning,
  removeUserTuning,
  setActiveTuningId,
  clearUserTunings,
} = tuningsSlice.actions;

export default tuningsSlice.reducer;
