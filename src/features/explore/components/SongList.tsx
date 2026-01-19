/**
 * Optimized song list using FlashList
 */

import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useThemeColors, useSpacing, useTypography } from '@/src/theme';
import { SongCard } from './SongCard';
import type { Song } from '@/src/redux/slices/exploreSlice';

interface SongListProps {
  songs: Song[];
  onSongPress: (song: Song) => void;
  onRefresh?: () => void;
  refreshing?: boolean;
}

export function SongList({ songs, onSongPress, onRefresh, refreshing }: SongListProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const bodyStyle = useTypography('body');

  const renderItem = ({ item }: { item: Song }) => (
    <SongCard song={item} onPress={onSongPress} />
  );

  const renderEmpty = () => (
    <View style={[styles.empty, { padding: spacing.xl }]}>
      <Text style={[bodyStyle, { color: colors.textSecondary, textAlign: 'center' }]}>
        No songs found
      </Text>
    </View>
  );

  return (
    <FlashList
      data={songs}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      estimatedItemSize={100}
      contentContainerStyle={{ paddingVertical: spacing.sm }}
      ListEmptyComponent={renderEmpty}
      onRefresh={onRefresh}
      refreshing={refreshing}
    />
  );
}

const styles = StyleSheet.create({
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
