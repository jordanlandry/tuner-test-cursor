/**
 * Explore Screen - Song discovery
 */

import React, { useEffect, useRef, useCallback } from 'react';
import { View, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';
import { useThemeColors, useSpacing } from '@/src/theme';
import { SearchBar } from './components/SearchBar';
import { SongList } from './components/SongList';
import { useAppSelector, useAppDispatch } from '@/src/redux/hooks';
import {
  setSongs,
  setSearchQuery,
  setIsLoading,
  setError,
} from '@/src/redux/slices/exploreSlice';
import { addUserTuning, setActiveTuningId } from '@/src/redux/slices/tuningsSlice';
import { MOCK_SONGS } from './data/mockSongs';
import type { Song } from '@/src/redux/slices/exploreSlice';
import * as Haptics from 'expo-haptics';

const DEBOUNCE_DELAY = 300;

export function ExploreScreen() {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const dispatch = useAppDispatch();

  const songs = useAppSelector((state) => state.explore.songs);
  const searchQuery = useAppSelector((state) => state.explore.searchQuery);
  const isLoading = useAppSelector((state) => state.explore.isLoading);
  const error = useAppSelector((state) => state.explore.error);

  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Load mock songs on mount
  useEffect(() => {
    dispatch(setIsLoading(true));
    // Simulate async fetch
    setTimeout(() => {
      dispatch(setSongs(MOCK_SONGS));
      dispatch(setIsLoading(false));
    }, 500);
  }, [dispatch]);

  // Cleanup debounce timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  // Filter songs based on search query
  const filteredSongs = React.useMemo(() => {
    if (!searchQuery.trim()) {
      return songs;
    }

    const query = searchQuery.toLowerCase();
    return songs.filter(
      (song) =>
        song.name.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query)
    );
  }, [songs, searchQuery]);

  const handleSearchChange = useCallback(
    (text: string) => {
      dispatch(setSearchQuery(text));

      // Debounce search
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      debounceTimerRef.current = setTimeout(() => {
        // Search is handled by filteredSongs memo
      }, DEBOUNCE_DELAY);
    },
    [dispatch]
  );

  const handleSearchClear = useCallback(() => {
    dispatch(setSearchQuery(''));
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
  }, [dispatch]);

  const handleSongPress = useCallback(
    (song: Song) => {
      // Copy tuning to user tunings
      const userTuning = {
        ...song.tuning,
        id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: `${song.name} - ${song.artist}`,
        isDefault: false,
      };

      dispatch(addUserTuning(userTuning));
      dispatch(setActiveTuningId(userTuning.id));

      // Haptic feedback
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    },
    [dispatch]
  );

  const handleRefresh = useCallback(() => {
    dispatch(setIsLoading(true));
    setTimeout(() => {
      dispatch(setSongs(MOCK_SONGS));
      dispatch(setIsLoading(false));
    }, 500);
  }, [dispatch]);

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}>
      <View style={styles.content}>
        <SearchBar
          value={searchQuery}
          onChangeText={handleSearchChange}
          onClear={handleSearchClear}
        />

        {isLoading && songs.length === 0 ? (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : error ? (
          <View style={styles.error}>
            {/* Error state - could add error message component */}
          </View>
        ) : (
          <SongList
            songs={filteredSongs}
            onSongPress={handleSongPress}
            onRefresh={handleRefresh}
            refreshing={isLoading}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
