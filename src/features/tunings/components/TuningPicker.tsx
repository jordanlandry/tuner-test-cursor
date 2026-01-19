/**
 * iOS-style note picker modal
 * Double-wheel picker for note and octave selection
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { useThemeColors, useSpacing, useTypography } from '@/src/theme';
import { Button } from '@/src/components/ui/Button';
import { NOTE_NAMES, type NoteName } from '@/src/utils/notes';
import type { Note } from '../types';

interface TuningPickerProps {
  visible: boolean;
  initialNote?: Note;
  onSelect: (note: Note) => void;
  onCancel: () => void;
  onPlayNote?: (note: Note) => void;
}

const OCTAVES = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export function TuningPicker({
  visible,
  initialNote = { note: 'A', octave: 4 },
  onSelect,
  onCancel,
  onPlayNote,
}: TuningPickerProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const bodyStyle = useTypography('body');
  const titleStyle = useTypography('title3');

  const [selectedNote, setSelectedNote] = useState<NoteName>(initialNote.note);
  const [selectedOctave, setSelectedOctave] = useState<number>(initialNote.octave);

  const handleDone = () => {
    onSelect({ note: selectedNote, octave: selectedOctave });
  };

  const handlePlay = () => {
    if (onPlayNote) {
      onPlayNote({ note: selectedNote, octave: selectedOctave });
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View
          style={[
            styles.container,
            {
              backgroundColor: colors.surface,
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
            },
          ]}>
          {/* Header */}
          <View
            style={[
              styles.header,
              {
                borderBottomColor: colors.separator,
                paddingHorizontal: spacing.md,
                paddingVertical: spacing.sm,
              },
            ]}>
            <TouchableOpacity onPress={onCancel}>
              <Text style={[bodyStyle, { color: colors.primary }]}>Cancel</Text>
            </TouchableOpacity>
            <Text style={[titleStyle, { color: colors.text }]}>Select Note</Text>
            <TouchableOpacity onPress={handleDone}>
              <Text style={[bodyStyle, { color: colors.primary, fontWeight: '600' }]}>
                Done
              </Text>
            </TouchableOpacity>
          </View>

          {/* Picker */}
          <View style={styles.pickerContainer}>
            {/* Note Picker */}
            <View style={styles.pickerColumn}>
              <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}>
                {NOTE_NAMES.map((note, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.pickerItem,
                      {
                        backgroundColor:
                          selectedNote === note ? colors.systemGray5 : 'transparent',
                        paddingVertical: spacing.md,
                      },
                    ]}
                    onPress={() => setSelectedNote(note)}>
                    <Text
                      style={[
                        bodyStyle,
                        {
                          color: selectedNote === note ? colors.primary : colors.text,
                          fontWeight: selectedNote === note ? '600' : '400',
                          textAlign: 'center',
                        },
                      ]}>
                      {note}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Octave Picker */}
            <View style={styles.pickerColumn}>
              <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}>
                {OCTAVES.map((octave) => (
                  <TouchableOpacity
                    key={octave}
                    style={[
                      styles.pickerItem,
                      {
                        backgroundColor:
                          selectedOctave === octave ? colors.systemGray5 : 'transparent',
                        paddingVertical: spacing.md,
                      },
                    ]}
                    onPress={() => setSelectedOctave(octave)}>
                    <Text
                      style={[
                        bodyStyle,
                        {
                          color: selectedOctave === octave ? colors.primary : colors.text,
                          fontWeight: selectedOctave === octave ? '600' : '400',
                          textAlign: 'center',
                        },
                      ]}>
                      {octave}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>

          {/* Play Button */}
          {onPlayNote && (
            <View style={[styles.footer, { padding: spacing.md }]}>
              <Button
                title="▶ Play Note"
                variant="primary"
                onPress={handlePlay}
                style={{ width: '100%' }}
              />
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    maxHeight: '70%',
    paddingBottom: Platform.OS === 'ios' ? 34 : 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  pickerContainer: {
    flexDirection: 'row',
    height: 200,
  },
  pickerColumn: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 80, // Center the selected item
  },
  pickerItem: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E5E5EA',
  },
});
