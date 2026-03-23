import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../constants';
import { usePermissionStore } from '../store/permissionStore';
import { NotificationPermissionPrompt } from '../components/notifications/NotificationPermissionPrompt';
import { NotificationPermissionDenied } from '../components/notifications/NotificationPermissionDenied';
import { Linking, Platform } from 'react-native';

// Configure how local notifications appear when app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function RootLayout() {
  const { hasPromptedOnLaunch, setHasPromptedOnLaunch } = usePermissionStore();

  const [isReady,     setIsReady]     = useState(false);
  const [showPrompt,  setShowPrompt]  = useState(false);
  const [showDenied,  setShowDenied]  = useState(false);

  useEffect(() => {
    const init = async () => {
      // Read directly from AsyncStorage — most reliable source of truth
      const store = await AsyncStorage.getItem('gymapp-permission-store');

      let hasPrompted = false;
      if (store) {
        try {
          const parsed = JSON.parse(store);
          hasPrompted = parsed?.state?.hasPromptedOnLaunch ?? false;
        } catch {
          hasPrompted = false;
        }
      }

      console.log('hasPrompted:', hasPrompted);

      if (!hasPrompted) {
        // Never shown prompt before → show it regardless of system status
        setShowPrompt(true);
      } else {
        // Already prompted — check if permission is blocked
        const { status } = await Notifications.getPermissionsAsync();
        console.log('system permission status:', status);
        if (status === 'denied') {
          setShowDenied(true);
        }
      }

      setIsReady(true);
    };

    init();
  }, []);

  const handleAllow = async () => {
    setHasPromptedOnLaunch(true);
    setShowPrompt(false);
    const { status } = await Notifications.requestPermissionsAsync({
      ios: {
        allowAlert: true,
        allowBadge: true,
        allowSound: true,
      },
    });
    console.log('permission result:', status);
    if (status === 'denied') {
      setShowDenied(true);
    }
  };

  const handleSkip = () => {
    setHasPromptedOnLaunch(true);
    setShowPrompt(false);
  };

  const handleOpenSettings = async () => {
    if (Platform.OS === 'ios') {
      await Linking.openURL('app-settings:');
    } else {
      await Linking.openSettings();
    }
    setTimeout(async () => {
      const { status } = await Notifications.getPermissionsAsync();
      if (status === 'granted') {
        setShowDenied(false);
      }
    }, 1000);
  };

  const handleDismiss = () => {
    setShowDenied(false);
  };

  // Loading
  if (!isReady) {
    return (
      <View style={{
        flex: 1,
        backgroundColor: COLORS.background,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <ActivityIndicator color={COLORS.primary} />
      </View>
    );
  }

  // First launch — show permission prompt
  if (showPrompt) {
    return (
      <NotificationPermissionPrompt
        onAllow={handleAllow}
        onSkip={handleSkip}
      />
    );
  }

  // Permission denied — show explanation
  if (showDenied) {
    return (
      <NotificationPermissionDenied
        onOpenSettings={handleOpenSettings}
        onDismiss={handleDismiss}
      />
    );
  }

  // Normal app
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: COLORS.background },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="notifications" />
      </Stack>
    </>
  );
}