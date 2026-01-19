/**
 * Redux store configuration
 */

import { configureStore } from '@reduxjs/toolkit';
import tunerReducer from './slices/tunerSlice';
import tuningsReducer from './slices/tuningsSlice';
import settingsReducer from './slices/settingsSlice';
import exploreReducer from './slices/exploreSlice';

export const store = configureStore({
  reducer: {
    tuner: tunerReducer,
    tunings: tuningsReducer,
    settings: settingsReducer,
    explore: exploreReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ['tuner/setCurrentPitch'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
