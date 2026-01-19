/**
 * Settings Screen
 */

import React, { useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { useThemeColors, useSpacing, useTypography } from '@/src/theme';
import { List, ListSection, ListItem } from '@/src/components/ui/List';
import { SettingRow } from './components/SettingRow';
import { ThemePicker } from './components/ThemePicker';
import { A4ReferenceSlider } from './components/A4ReferenceSlider';
import { Button } from '@/src/components/ui/Button';
import { useAppSelector, useAppDispatch } from '@/src/redux/hooks';
import {
  setTheme,
  setA4Reference,
  setHapticsEnabled,
  resetSettings,
} from '@/src/redux/slices/settingsSlice';
import { clearUserTunings } from '@/src/redux/slices/tuningsSlice';
import { resetTuner } from '@/src/redux/slices/tunerSlice';
import { resetExplore } from '@/src/redux/slices/exploreSlice';
import { clearStorage } from '@/src/storage/storage';
import { STORAGE_KEYS } from '@/src/storage/keys';
import { setStorageItem } from '@/src/storage/storage';
import { Switch, Platform } from 'react-native';

const APP_VERSION = '1.0.0';

export function SettingsScreen() {
  const colors = useThemeColors();
  const spacing = useSpacing();
  const dispatch = useAppDispatch();
  const titleStyle = useTypography('title2');

  const theme = useAppSelector((state) => state.settings.theme);
  const a4Reference = useAppSelector((state) => state.settings.a4Reference);
  const hapticsEnabled = useAppSelector((state) => state.settings.hapticsEnabled);

  // Persist settings to storage
  useEffect(() => {
    setStorageItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.A4_REFERENCE, a4Reference);
  }, [a4Reference]);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.HAPTICS_ENABLED, hapticsEnabled);
  }, [hapticsEnabled]);

  const handleResetData = () => {
    Alert.alert(
      'Reset App Data',
      'This will clear all your custom tunings and reset settings to defaults. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            dispatch(clearUserTunings());
            dispatch(resetTuner());
            dispatch(resetExplore());
            dispatch(resetSettings());
            clearStorage();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: colors.backgroundSecondary,
        },
      ]}>
      <ScrollView style={styles.scrollView}>
        <View style={[styles.header, { padding: spacing.md }]}>
          <Text style={[titleStyle, { color: colors.text }]}>Settings</Text>
        </View>

        <ListSection>
          <ListItem first>
            <ThemePicker value={theme} onChange={(value) => dispatch(setTheme(value))} />
          </ListItem>
          <ListItem>
            <SettingRow
              title="Haptics"
              subtitle="Enable haptic feedback"
              rightComponent={
                <Switch
                  value={hapticsEnabled}
                  onValueChange={(value) => dispatch(setHapticsEnabled(value))}
                />
              }
            />
          </ListItem>
        </ListSection>

        <ListSection>
          <ListItem first last>
            <A4ReferenceSlider
              value={a4Reference}
              onChange={(value) => dispatch(setA4Reference(value))}
            />
          </ListItem>
        </ListSection>

        <ListSection>
          <ListItem first>
            <SettingRow
              title="Reset App Data"
              subtitle="Clear all custom tunings and reset settings"
              onPress={handleResetData}
              showChevron
            />
          </ListItem>
        </ListSection>

        <ListSection>
          <ListItem first last>
            <View style={[styles.about, { padding: spacing.md }]}>
              <Text style={[{ color: colors.textSecondary, textAlign: 'center' }]}>
                Guitar Tuner
              </Text>
              <Text style={[{ color: colors.textTertiary, textAlign: 'center', marginTop: 4 }]}>
                Version {APP_VERSION}
              </Text>
            </View>
          </ListItem>
        </ListSection>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    marginBottom: 8,
  },
  about: {
    alignItems: 'center',
  },
});
