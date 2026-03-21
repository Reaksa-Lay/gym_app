import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserPreferences, UpdatePreferencesPayload } from '../types/profile';
import { getPreferences, savePreferences } from '../services/preferencesService';
import { DEFAULT_PREFERENCES } from '../constants';

interface PreferencesState {
  preferences: UserPreferences;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  fetchPreferences: (userId?: string) => Promise<void>;
  savePreferences: (userId: string, payload: UpdatePreferencesPayload) => Promise<void>;
  clearError: () => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set, get) => ({
      // Persisted locally so preferences are available instantly on app open
      preferences: DEFAULT_PREFERENCES,
      isLoading: false,
      isSaving: false,
      error: null,

      fetchPreferences: async (userId = 'usr_001') => {
        set({ isLoading: true, error: null });
        try {
          const preferences = await getPreferences(userId);
          set({ preferences, isLoading: false });
        } catch {
          set({
            error: 'Could not load preferences.',
            isLoading: false,
          });
        }
      },

      savePreferences: async (userId, payload) => {
        // Optimistic update — apply immediately so UI feels instant
        const current = get().preferences;
        const optimistic: UserPreferences = {
          ...current,
          ...payload,
          restTimes: {
            ...current.restTimes,
            ...(payload.restTimes ?? {}),
          },
        };
        set({ preferences: optimistic, isSaving: true, error: null });

        try {
          const saved = await savePreferences(userId, payload);
          set({ preferences: saved, isSaving: false });
        } catch {
          // Roll back on failure
          set({
            preferences: current,
            error: 'Could not save preferences. Please try again.',
            isSaving: false,
          });
          throw new Error('Save failed');
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'gymapp-preferences-store',
      storage: createJSONStorage(() => AsyncStorage),
      // Persist preferences so they apply automatically across sessions
      partialize: (state) => ({ preferences: state.preferences }),
    }
  )
);