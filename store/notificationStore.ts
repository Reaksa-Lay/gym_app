import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  NotificationPreferences,
  UpdateNotificationPayload,
  DayOfWeek,
  ReminderTime,
} from '../types/notification';
import {
  getNotificationPreferences,
  saveNotificationPreferences,
} from '../services/notificationService';
import { DEFAULT_NOTIFICATION_PREFERENCES } from '../constants';

interface NotificationState {
  preferences: NotificationPreferences;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  fetchPreferences: (userId?: string) => Promise<void>;
  // Auto-save helpers — each one saves immediately (FR-NOTIFY-002: changes saved immediately)
  toggleEnabled: (userId?: string) => Promise<void>;
  setReminderTime: (time: ReminderTime, userId?: string) => Promise<void>;
  toggleDay: (day: DayOfWeek, userId?: string) => Promise<void>;
  clearError: () => void;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      preferences: DEFAULT_NOTIFICATION_PREFERENCES,
      isLoading: false,
      isSaving: false,
      error: null,

      fetchPreferences: async (userId = 'usr_001') => {
        set({ isLoading: true, error: null });
        try {
          const preferences = await getNotificationPreferences(userId);
          set({ preferences, isLoading: false });
        } catch {
          set({ error: 'Could not load notification settings.', isLoading: false });
        }
      },

      // ── Auto-save: toggle master enable/disable ──────────────────────────
      toggleEnabled: async (userId = 'usr_001') => {
        const current = get().preferences;
        const updated = { ...current, enabled: !current.enabled };
        // Optimistic update
        set({ preferences: updated, isSaving: true, error: null });
        try {
          const saved = await saveNotificationPreferences(userId, { enabled: updated.enabled });
          set({ preferences: saved, isSaving: false });
        } catch {
          set({ preferences: current, error: 'Could not save. Please try again.', isSaving: false });
        }
      },

      // ── Auto-save: reminder time change ─────────────────────────────────
      setReminderTime: async (time, userId = 'usr_001') => {
        const current = get().preferences;
        const updated = { ...current, reminderTime: time };
        set({ preferences: updated, isSaving: true, error: null });
        try {
          const saved = await saveNotificationPreferences(userId, { reminderTime: time });
          set({ preferences: saved, isSaving: false });
        } catch {
          set({ preferences: current, error: 'Could not save. Please try again.', isSaving: false });
        }
      },

      // ── Auto-save: day checkbox toggle ───────────────────────────────────
      toggleDay: async (day, userId = 'usr_001') => {
        const current = get().preferences;
        const alreadyOn = current.activeDays.includes(day);
        const activeDays = alreadyOn
          ? current.activeDays.filter((d) => d !== day)
          : [...current.activeDays, day];
        const updated = { ...current, activeDays };
        set({ preferences: updated, isSaving: true, error: null });
        try {
          const saved = await saveNotificationPreferences(userId, { activeDays });
          set({ preferences: saved, isSaving: false });
        } catch {
          set({ preferences: current, error: 'Could not save. Please try again.', isSaving: false });
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'gymapp-notifications-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ preferences: state.preferences }),
    }
  )
);