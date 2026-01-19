/**
 * Explore slice - manages song discovery and search
 */

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Tuning } from './tuningsSlice';

export interface Song {
  id: string;
  name: string;
  artist: string;
  instrument: 'guitar' | 'bass';
  tuning: Tuning;
}

interface ExploreState {
  songs: Song[];
  searchQuery: string;
  isLoading: boolean;
  error: string | null;
}

const initialState: ExploreState = {
  songs: [],
  searchQuery: '',
  isLoading: false,
  error: null,
};

const exploreSlice = createSlice({
  name: 'explore',
  initialState,
  reducers: {
    setSongs: (state, action: PayloadAction<Song[]>) => {
      state.songs = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearSearch: (state) => {
      state.searchQuery = '';
    },
    resetExplore: (state) => {
      state.songs = [];
      state.searchQuery = '';
      state.isLoading = false;
      state.error = null;
    },
  },
});

export const {
  setSongs,
  setSearchQuery,
  setIsLoading,
  setError,
  clearSearch,
  resetExplore,
} = exploreSlice.actions;

export default exploreSlice.reducer;
