import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useNotificationStore } from '../../store/notificationStore';
import { DayPicker } from '../../components/notifications/DayPicker';
import { TimePicker } from '../../components/notifications/TimePicker';
import { SavingIndicator } from '../../components/notifications/SavingIndicator';
import { COLORS } from '../../constants';
import { DayOfWeek, ReminderTime } from '../../types/notification';
import { formatTime } from '../../lib/utils';

export default function NotificationPreferencesScreen() {
  const router = useRouter();
  const {
    preferences,
    isLoading,
    isSaving,
    error,
    fetchPreferences,
    toggleEnabled,
    setReminderTime,
    toggleDay,
    clearError,
  } = useNotificationStore();

  useEffect(() => {
    fetchPreferences();
    // Once auth is ready: fetchPreferences(currentUser.id)
  }, []);

  const { enabled, reminderTime, activeDays } = preferences;

  // ── Loading ──────────────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Loading notification settings…</Text>
        </View>
      </SafeAreaView>
    );
  }

  // ── UI ───────────────────────────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.safeArea}>

      {/* Nav bar */}
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Notifications</Text>
        {/* Auto-save indicator — no Save button needed */}
        <View style={styles.navRight}>
          <SavingIndicator isSaving={isSaving} error={error} />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* ── Master toggle ──────────────────────────────────────────────────── */}
        <View style={styles.masterCard}>
          <View style={styles.masterLeft}>
            <View style={[styles.masterIcon, enabled && styles.masterIconActive]}>
              <Ionicons
                name="notifications-outline"
                size={22}
                color={enabled ? COLORS.primary : COLORS.textSecondary}
              />
            </View>
            <View style={styles.masterText}>
              <Text style={styles.masterLabel}>Daily Reminders</Text>
              <Text style={styles.masterSub}>
                {enabled
                  ? `Reminder set for ${formatTime(reminderTime)}`
                  : 'No notifications will be sent'}
              </Text>
            </View>
          </View>
          <Switch
            value={enabled}
            onValueChange={() => toggleEnabled()}
            // Once auth is ready: toggleEnabled(currentUser.id)
            trackColor={{ false: COLORS.border, true: COLORS.primary }}
            thumbColor={COLORS.background}
          />
        </View>

        {/* ── Settings — disabled when master toggle is off ─────────────────── */}
        <View style={[styles.settingsBlock, !enabled && styles.settingsBlockDisabled]}>

          {/* Time picker */}
          <View style={styles.card}>
            <TimePicker
              value={reminderTime}
              onChange={(time: ReminderTime) => setReminderTime(time)}
              // Once auth is ready: setReminderTime(time, currentUser.id)
              disabled={!enabled}
            />
          </View>

          {/* Day picker */}
          <View style={styles.card}>
            <DayPicker
              activeDays={activeDays}
              onToggle={(day: DayOfWeek) => toggleDay(day)}
              // Once auth is ready: toggleDay(day, currentUser.id)
              disabled={!enabled}
            />
          </View>

          {/* Disabled overlay hint */}
          {!enabled && (
            <View style={styles.disabledHint}>
              <Ionicons name="notifications-off-outline" size={15} color={COLORS.textTertiary} />
              <Text style={styles.disabledHintText}>
                Enable daily reminders to configure time and days
              </Text>
            </View>
          )}
        </View>

        {/* ── Error banner ───────────────────────────────────────────────────── */}
        {error && (
          <View style={styles.errorBanner}>
            <Ionicons name="alert-circle" size={16} color={COLORS.error} />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity onPress={clearError}>
              <Ionicons name="close" size={16} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>
        )}

        {/* ── Info note ──────────────────────────────────────────────────────── */}
        <View style={styles.infoNote}>
          <Ionicons name="information-circle-outline" size={15} color={COLORS.info} />
          <Text style={styles.infoText}>
            Changes are saved automatically. Notifications are handled by your device
            and will not appear if your phone is on Do Not Disturb.
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },

  // Nav
  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backBtn: {
    width: 40,
  },
  navTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
  },
  navRight: {
    width: 70,
    alignItems: 'flex-end',
  },

  // Content
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 48,
    gap: 16,
  },

  // Master toggle card
  masterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    gap: 12,
  },
  masterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  masterIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  masterIconActive: {
    backgroundColor: COLORS.primaryMuted,
    borderColor: COLORS.primary,
  },
  masterText: {
    flex: 1,
    gap: 3,
  },
  masterLabel: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },
  masterSub: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },

  // Settings block
  settingsBlock: {
    gap: 16,
  },
  settingsBlockDisabled: {
    opacity: 0.5,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  disabledHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    justifyContent: 'center',
  },
  disabledHintText: {
    color: COLORS.textTertiary,
    fontSize: 12,
    textAlign: 'center',
  },

  // Error banner
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.error,
    padding: 14,
  },
  errorText: {
    flex: 1,
    color: COLORS.error,
    fontSize: 13,
  },

  // Info note
  infoNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
  },
  infoText: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
});