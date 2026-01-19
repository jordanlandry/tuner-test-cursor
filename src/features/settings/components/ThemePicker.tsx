/**
 * Theme picker component
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { useThemeColors, useSpacing, useTypography } from '@/src/theme';
import { Button } from '@/src/components/ui/Button';
import { List, ListItem } from '@/src/components/ui/List';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemePickerProps {
  value: ThemeMode;
  onChange: (value: ThemeMode) => void;
}

const THEMES: Array<{ label: string; value: ThemeMode }> = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
  { label: 'System', value: 'system' },
];

export function ThemePicker({ value, onChange }: ThemePickerProps) {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const bodyStyle = useTypography('body');
  const titleStyle = useTypography('title3');

  const [modalVisible, setModalVisible] = React.useState(false);

  const selectedTheme = THEMES.find((t) => t.value === value);

  return (
    <>
      <TouchableOpacity onPress={() => setModalVisible(true)}>
        <View style={styles.row}>
          <Text style={[bodyStyle, { color: colors.text }]}>Theme</Text>
          <Text style={[bodyStyle, { color: colors.textSecondary }]}>
            {selectedTheme?.label}
          </Text>
        </View>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              {
                backgroundColor: colors.surface,
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
              },
            ]}>
            <View
              style={[
                styles.modalHeader,
                {
                  borderBottomColor: colors.separator,
                  padding: spacing.md,
                },
              ]}>
              <Text style={[titleStyle, { color: colors.text }]}>Select Theme</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={[bodyStyle, { color: colors.primary }]}>Done</Text>
              </TouchableOpacity>
            </View>

            <List>
              {THEMES.map((theme) => (
                <ListItem
                  key={theme.value}
                  first={theme.value === THEMES[0].value}
                  last={theme.value === THEMES[THEMES.length - 1].value}>
                  <TouchableOpacity
                    style={styles.themeOption}
                    onPress={() => {
                      onChange(theme.value);
                      setModalVisible(false);
                    }}>
                    <Text style={[bodyStyle, { color: colors.text }]}>{theme.label}</Text>
                    {value === theme.value && (
                      <Text style={[bodyStyle, { color: colors.primary }]}>✓</Text>
                    )}
                  </TouchableOpacity>
                </ListItem>
              ))}
            </List>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    maxHeight: '50%',
    paddingBottom: 34,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  themeOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
});
