import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants';

export default function HomeScreen() {
  const [clearing, setClearing] = useState(false);

  const handleClearAll = async () => {
    Alert.alert(
      'Clear All Cache',
      'This will reset everything including profile, preferences, notifications and permission prompt.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            setClearing(true);
            try {
              await AsyncStorage.clear();
              Alert.alert(
                '✅ Cache Cleared',
                'Please fully close the app and reopen it.',
                [{ text: 'OK' }]
              );
            } catch {
              Alert.alert('Error', 'Could not clear cache.');
            } finally {
              setClearing(false);
            }
          },
        },
      ]
    );
  };

  const handleResetPermission = async () => {
    try {
      // Remove ALL permission-related keys
      await AsyncStorage.removeItem('gymapp_notification_permission_asked');
      await AsyncStorage.removeItem('gymapp-permission-store');

      // Also clear the zustand persisted store key
      const allKeys = await AsyncStorage.getAllKeys();
      console.log('All AsyncStorage keys:', allKeys);

      Alert.alert(
        '✅ Permission Reset',
        'Please fully close the app from your recent apps and reopen it. The permission prompt should appear.',
        [{ text: 'OK' }]
      );
    } catch {
      Alert.alert('Error', 'Could not reset permission.');
    }
  };

  const handleShowKeys = async () => {
    const keys = await AsyncStorage.getAllKeys();
    const values = await AsyncStorage.multiGet(keys as string[]);
    const display = values
      .map(([k, v]) => `${k}:\n${v}`)
      .join('\n\n');
    Alert.alert('AsyncStorage Keys', display || 'No keys found');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        {/* App title */}
        <View style={styles.hero}>
          <Text style={styles.emoji}>🏋️</Text>
          <Text style={styles.title}>GymApp</Text>
          <Text style={styles.sub}>Go to Settings → Profile</Text>
        </View>

        {/* Dev tools */}
        <View style={styles.devSection}>
          <View style={styles.devHeader}>
            <Ionicons name="construct-outline" size={14} color={COLORS.textTertiary} />
            <Text style={styles.devLabel}>Dev Tools</Text>
          </View>

          <View style={styles.devCard}>

            {/* Clear all */}
            <TouchableOpacity
              style={styles.devItem}
              onPress={handleClearAll}
              activeOpacity={0.7}
              disabled={clearing}
            >
              <View style={styles.devItemLeft}>
                <Ionicons name="trash-outline" size={18} color={COLORS.error} />
                <View>
                  <Text style={styles.devItemLabel}>Clear All Cache</Text>
                  <Text style={styles.devItemSub}>
                    Resets everything — then close and reopen app
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={16} color={COLORS.textTertiary} />
            </TouchableOpacity>

            {/* Reset permission only */}
            <TouchableOpacity
              style={styles.devItem}
              onPress={handleResetPermission}
              activeOpacity={0.7}
            >
              <View style={styles.devItemLeft}>
                <Ionicons
                  name="notifications-off-outline"
                  size={18}
                  color={COLORS.warning}
                />
                <View>
                  <Text style={styles.devItemLabel}>Reset Permission Prompt</Text>
                  <Text style={styles.devItemSub}>
                    Shows notification prompt on next launch
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={16} color={COLORS.textTertiary} />
            </TouchableOpacity>

            {/* Show keys — for debugging */}
            <TouchableOpacity
              style={[styles.devItem, styles.devItemLast]}
              onPress={handleShowKeys}
              activeOpacity={0.7}
            >
              <View style={styles.devItemLeft}>
                <Ionicons name="key-outline" size={18} color={COLORS.info} />
                <View>
                  <Text style={styles.devItemLabel}>Show Storage Keys</Text>
                  <Text style={styles.devItemSub}>
                    Debug: see what is stored in AsyncStorage
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={16} color={COLORS.textTertiary} />
            </TouchableOpacity>

          </View>

          <Text style={styles.devNote}>
            ⚠ Remove this screen before releasing to production
          </Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    gap: 48,
  },
  hero: {
    alignItems: 'center',
    gap: 8,
  },
  emoji: {
    fontSize: 52,
    marginBottom: 4,
  },
  title: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
  },
  sub: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  devSection: {
    gap: 10,
  },
  devHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 4,
  },
  devLabel: {
    color: COLORS.textTertiary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  devCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  devItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 12,
  },
  devItemLast: {
    borderBottomWidth: 0,
  },
  devItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  devItemLabel: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '500',
  },
  devItemSub: {
    color: COLORS.textTertiary,
    fontSize: 12,
    marginTop: 1,
  },
  devNote: {
    color: COLORS.textTertiary,
    fontSize: 11,
    textAlign: 'center',
    paddingHorizontal: 4,
  },
});