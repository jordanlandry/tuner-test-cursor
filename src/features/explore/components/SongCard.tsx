/**
 * Song card component for explore list
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useThemeColors, useSpacing, useTypography } from '@/src/theme';
import { Card } from '@/src/components/ui/Card';
import { formatTuningName } from '@/src/features/tunings/utils';
import type { Song } from '@/src/redux/slices/exploreSlice';

interface SongCardProps {
  song: Song;
  onPress: (song: Song) => void;
}

export function SongCard({ song, onPress }: SongCardProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const bodyStyle = useTypography('body');
  const headlineStyle = useTypography('headline');
  const captionStyle = useTypography('caption1');

  return (
    <TouchableOpacity onPress={() => onPress(song)} activeOpacity={0.7}>
      <Card style={{ marginHorizontal: spacing.md, marginVertical: spacing.xs }}>
        <View style={styles.content}>
          <View style={styles.info}>
            <Text style={[headlineStyle, { color: colors.text }]}>{song.name}</Text>
            <Text style={[bodyStyle, { color: colors.textSecondary, marginTop: 4 }]}>
              {song.artist}
            </Text>
            <View style={styles.meta}>
              <Text style={[captionStyle, { color: colors.textTertiary }]}>
                {song.instrument === 'guitar' ? 'Guitar' : 'Bass'}
              </Text>
              <Text style={[captionStyle, { color: colors.textTertiary, marginLeft: spacing.sm }]}>
                {formatTuningName(song.tuning)}
              </Text>
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  info: {
    flex: 1,
  },
  meta: {
    flexDirection: 'row',
    marginTop: 8,
  },
});
