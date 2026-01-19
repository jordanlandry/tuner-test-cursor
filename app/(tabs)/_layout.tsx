import { Tabs } from 'expo-router';
import React, { useEffect } from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppDispatch } from '@/src/redux/hooks';
import { setDefaultTunings, setActiveTuningId } from '@/src/redux/slices/tuningsSlice';
import { DEFAULT_TUNINGS } from '@/src/features/tunings/types';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const dispatch = useAppDispatch();

  // Initialize default tunings on mount
  useEffect(() => {
    dispatch(setDefaultTunings(DEFAULT_TUNINGS));
    // Set default active tuning to standard 6-string
    const standardTuning = DEFAULT_TUNINGS.find((t) => t.id === 'standard-6');
    if (standardTuning) {
      dispatch(setActiveTuningId(standardTuning.id));
    }
  }, [dispatch]);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="tune"
        options={{
          title: 'Tune',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="tuningfork" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="gearshape.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
