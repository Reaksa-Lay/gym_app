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
  fetchPreferences: () => Promise<void>;
  toggleEnabled: () => Promise<void>;
  setReminderTime: (time: ReminderTime) => Promise<void>;
  toggleDay: (day: DayOfWeek) => Promise<void>;
  clearError: () => void;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      preferences: DEFAULT_NOTIFICATION_PREFERENCES,
      isLoading: false,
      isSaving: false,
      error: null,

      fetchPreferences: async () => {
        set({ isLoading: true, error: null });
        try {
          const preferences = await getNotificationPreferences();
          set({ preferences, isLoading: false });
        } catch {
          set({
            error: 'Could not load notification settings.',
            isLoading: false,
          });
        }
      },

      // Auto-save: toggle master enable/disable
      toggleEnabled: async () => {
        const current = get().preferences;
        const updated = { ...current, enabled: !current.enabled };
        set({ preferences: updated, isSaving: true, error: null });
        try {
          const saved = await saveNotificationPreferences({ enabled: updated.enabled });
          set({ preferences: saved, isSaving: false });
        } catch {
          set({
            preferences: current,
            error: 'Could not save. Please try again.',
            isSaving: false,
          });
        }
      },

      // Auto-save: reminder time change
      setReminderTime: async (time) => {
        const current = get().preferences;
        const updated = { ...current, reminderTime: time };
        set({ preferences: updated, isSaving: true, error: null });
        try {
          const saved = await saveNotificationPreferences({ reminderTime: time });
          set({ preferences: saved, isSaving: false });
        } catch {
          set({
            preferences: current,
            error: 'Could not save. Please try again.',
            isSaving: false,
          });
        }
      },

      // Auto-save: day checkbox toggle
      toggleDay: async (day) => {
        const current = get().preferences;
        const alreadyOn = current.activeDays.includes(day);
        const activeDays = alreadyOn
          ? current.activeDays.filter((d) => d !== day)
          : [...current.activeDays, day];
        const updated = { ...current, activeDays };
        set({ preferences: updated, isSaving: true, error: null });
        try {
          const saved = await saveNotificationPreferences({ activeDays });
          set({ preferences: saved, isSaving: false });
        } catch {
          set({
            preferences: current,
            error: 'Could not save. Please try again.',
            isSaving: false,
          });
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