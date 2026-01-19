/**
 * Tuning Editor component
 * Create or edit a tuning
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useThemeColors, useSpacing, useTypography } from '@/src/theme';
import { Button } from '@/src/components/ui/Button';
import { SegmentedControl } from '@/src/components/ui/SegmentedControl';
import { TuningPicker } from './TuningPicker';
import { formatNote } from '@/src/utils/notes';
import { createTuning, validateTuning, type Tuning, type Note } from '../types';

interface TuningEditorProps {
  tuning?: Tuning;
  onSave: (tuning: Tuning) => void;
  onCancel: () => void;
  onPlayNote?: (note: Note) => void;
}

const STRING_COUNTS: Array<{ label: string; value: 4 | 5 | 6 | 7 | 8 | 12 }> = [
  { label: '4', value: 4 },
  { label: '5', value: 5 },
  { label: '6', value: 6 },
  { label: '7', value: 7 },
  { label: '8', value: 8 },
  { label: '12', value: 12 },
];

export function TuningEditor({
  tuning,
  onSave,
  onCancel,
  onPlayNote,
}: TuningEditorProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const bodyStyle = useTypography('body');
  const titleStyle = useTypography('title2');
  const headlineStyle = useTypography('headline');

  const [name, setName] = useState(tuning?.name || '');
  const [stringCount, setStringCount] = useState<
    4 | 5 | 6 | 7 | 8 | 12
  >(tuning?.stringCount || 6);
  const [notes, setNotes] = useState<Note[]>(
    tuning?.notes || [
      { note: 'E', octave: 2 },
      { note: 'A', octave: 2 },
      { note: 'D', octave: 3 },
      { note: 'G', octave: 3 },
      { note: 'B', octave: 3 },
      { note: 'E', octave: 4 },
    ]
  );
  const [pickerVisible, setPickerVisible] = useState(false);
  const [editingStringIndex, setEditingStringIndex] = useState<number | null>(null);

  useEffect(() => {
    // Adjust notes array when string count changes
    if (notes.length !== stringCount) {
      const newNotes: Note[] = [];
      for (let i = 0; i < stringCount; i++) {
        newNotes.push(notes[i] || { note: 'E', octave: 4 });
      }
      setNotes(newNotes);
    }
  }, [stringCount]);

  const handleStringCountChange = (index: number) => {
    const selected = STRING_COUNTS[index];
    setStringCount(selected.value);
  };

  const handleNoteSelect = (note: Note) => {
    if (editingStringIndex !== null) {
      const newNotes = [...notes];
      newNotes[editingStringIndex] = note;
      setNotes(newNotes);
    }
    setPickerVisible(false);
    setEditingStringIndex(null);
  };

  const handleSave = () => {
    const newTuning = tuning
      ? { ...tuning, name, stringCount, notes }
      : createTuning(name, stringCount, notes);

    const validation = validateTuning(newTuning);
    if (!validation.valid) {
      // TODO: Show error alert
      console.error(validation.error);
      return;
    }

    onSave(newTuning);
  };

  const stringCountIndex = STRING_COUNTS.findIndex((sc) => sc.value === stringCount);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.content, { padding: spacing.md }]}>
        {/* Name Input */}
        <View style={styles.section}>
          <Text style={[headlineStyle, { color: colors.text, marginBottom: spacing.sm }]}>
            Tuning Name
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.surface,
                color: colors.text,
                borderColor: colors.separator,
                padding: spacing.sm,
                borderRadius: 8,
              },
            ]}
            value={name}
            onChangeText={setName}
            placeholder="e.g., My Custom Tuning"
            placeholderTextColor={colors.textTertiary}
          />
        </View>

        {/* String Count */}
        <View style={styles.section}>
          <Text style={[headlineStyle, { color: colors.text, marginBottom: spacing.sm }]}>
            String Count
          </Text>
          <SegmentedControl
            segments={STRING_COUNTS.map((sc) => sc.label)}
            selectedIndex={stringCountIndex}
            onSelect={handleStringCountChange}
          />
        </View>

        {/* Notes */}
        <View style={styles.section}>
          <Text style={[headlineStyle, { color: colors.text, marginBottom: spacing.sm }]}>
            String Tuning
          </Text>
          {notes.map((note, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.noteRow,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.separator,
                  padding: spacing.md,
                  marginBottom: spacing.xs,
                  borderRadius: 8,
                },
              ]}
              onPress={() => {
                setEditingStringIndex(index);
                setPickerVisible(true);
              }}>
              <Text style={[bodyStyle, { color: colors.textSecondary }]}>
                String {index + 1}
              </Text>
              <Text style={[bodyStyle, { color: colors.text, fontWeight: '600' }]}>
                {formatNote(note.note, note.octave)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Actions */}
      <View
        style={[
          styles.actions,
          {
            borderTopColor: colors.separator,
            padding: spacing.md,
            backgroundColor: colors.background,
          },
        ]}>
        <Button title="Cancel" variant="plain" onPress={onCancel} style={{ flex: 1 }} />
        <View style={{ width: spacing.sm }} />
        <Button title="Save" variant="primary" onPress={handleSave} style={{ flex: 1 }} />
      </View>

      {/* Note Picker Modal */}
      <TuningPicker
        visible={pickerVisible}
        initialNote={editingStringIndex !== null ? notes[editingStringIndex] : undefined}
        onSelect={handleNoteSelect}
        onCancel={() => {
          setPickerVisible(false);
          setEditingStringIndex(null);
        }}
        onPlayNote={onPlayNote}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  section: {
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    fontSize: 17,
    minHeight: 44,
  },
  noteRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
  },
  actions: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
