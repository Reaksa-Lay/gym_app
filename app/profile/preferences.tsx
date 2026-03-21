import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { usePreferencesStore } from '../../store/preferencesStore';
import { SectionCard } from '../../components/preferences/SectionCard';
import { ToggleRow } from '../../components/preferences/ToggleRow';
import { UnitSelector } from '../../components/preferences/UnitSelector';
import { RestTimeRow } from '../../components/preferences/RestTimeRow';
import { COLORS } from '../../constants';
import { WeightUnit, ExerciseCategory, UserPreferences } from '../../types/profile';

const EXERCISE_CATEGORIES: {
  key: ExerciseCategory;
  label: string;
  icon: string;
}[] = [
  { key: 'strength',    label: 'Strength',    icon: 'barbell-outline'   },
  { key: 'cardio',      label: 'Cardio',      icon: 'bicycle-outline'   },
  { key: 'flexibility', label: 'Flexibility', icon: 'body-outline'      },
  { key: 'hiit',        label: 'HIIT',        icon: 'flash-outline'     },
];

export default function PreferencesScreen() {
  const router = useRouter();
  const {
    preferences,
    isLoading,
    isSaving,
    error,
    fetchPreferences,
    savePreferences,
    clearError,
  } = usePreferencesStore();

  // Local draft — only committed on Save
  const [draft, setDraft] = useState<UserPreferences>(preferences);

  useEffect(() => {
    fetchPreferences();
    // Once auth is ready: fetchPreferences(currentUser.id)
  }, []);

  // Sync draft when store loads fresh data
  useEffect(() => {
    setDraft(preferences);
  }, [preferences]);

  const isDirty = JSON.stringify(draft) !== JSON.stringify(preferences);

  // ── Draft helpers ────────────────────────────────────────────────────────────
  const setUnit = (unit: WeightUnit) =>
    setDraft((d) => ({ ...d, weightUnit: unit }));

  const setDarkMode = (val: boolean) =>
    setDraft((d) => ({ ...d, themeMode: val ? 'dark' : 'light' }));

  const setRestTime = (category: ExerciseCategory, seconds: number) =>
    setDraft((d) => ({
      ...d,
      restTimes: { ...d.restTimes, [category]: seconds },
    }));

  // ── Save ─────────────────────────────────────────────────────────────────────
  const handleSave = async () => {
    try {
      await savePreferences('usr_001', {
        // TODO: replace 'usr_001' with real userId once auth is ready
        weightUnit: draft.weightUnit,
        themeMode:  draft.themeMode,
        restTimes:  draft.restTimes,
      });
    } catch {
      Alert.alert('Save Failed', 'Could not save preferences. Please try again.');
    }
  };

  const handleCancel = () => {
    if (isDirty) {
      Alert.alert('Discard Changes', 'You have unsaved changes. Discard them?', [
        { text: 'Keep Editing', style: 'cancel' },
        {
          text: 'Discard',
          style: 'destructive',
          onPress: () => {
            setDraft(preferences);
            clearError();
            router.back();
          },
        },
      ]);
    } else {
      router.back();
    }
  };

  // ── Loading state ────────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Loading preferences…</Text>
        </View>
      </SafeAreaView>
    );
  }

  // ── UI ───────────────────────────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Nav bar */}
      <View style={styles.navbar}>
        <TouchableOpacity onPress={handleCancel} style={styles.navSide}>
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Preferences</Text>
        <TouchableOpacity
          onPress={handleSave}
          disabled={!isDirty || isSaving}
          style={[styles.saveBtn, (!isDirty || isSaving) && styles.saveBtnDisabled]}
        >
          {isSaving ? (
            <ActivityIndicator size="small" color={COLORS.background} />
          ) : (
            <Text style={[styles.saveText, !isDirty && styles.saveTextDisabled]}>
              Save
            </Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Error banner */}
        {error && (
          <View style={styles.errorBanner}>
            <Ionicons name="alert-circle" size={16} color={COLORS.error} />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity onPress={clearError}>
              <Ionicons name="close" size={16} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>
        )}

        {/* ── 1. Measurement ── */}
        <SectionCard
          title="Measurement"
          description="Used for weight input and strength calculations"
        >
          <UnitSelector
            value={draft.weightUnit}
            onChange={setUnit}
            isLast
          />
        </SectionCard>

        {/* ── 2. Display ── */}
        <SectionCard
          title="Display"
          description="Visual appearance of the app"
        >
          <ToggleRow
            icon={draft.themeMode === 'dark' ? 'moon-outline' : 'sunny-outline'}
            label="Dark Mode"
            description={draft.themeMode === 'dark' ? 'Dark theme active' : 'Light theme active'}
            value={draft.themeMode === 'dark'}
            onChange={setDarkMode}
            isLast
          />
        </SectionCard>

        {/* ── 3. Default Rest Times ── */}
        <SectionCard
          title="Default Rest Times"
          description="Applied automatically when starting a set"
        >
          {EXERCISE_CATEGORIES.map((cat, idx) => (
            <RestTimeRow
              key={cat.key}
              icon={cat.icon}
              label={cat.label}
              value={draft.restTimes[cat.key]}
              onChange={(seconds) => setRestTime(cat.key, seconds)}
              isLast={idx === EXERCISE_CATEGORIES.length - 1}
            />
          ))}
        </SectionCard>

        {/* Persist note */}
        <View style={styles.persistNote}>
          <Ionicons name="checkmark-circle-outline" size={15} color={COLORS.success} />
          <Text style={styles.persistText}>
            Preferences are saved to your account and applied automatically across sessions and devices.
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
  navSide: {
    width: 40,
  },
  navTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
  },
  saveBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 70,
    minHeight: 36,
  },
  saveBtnDisabled: {
    backgroundColor: COLORS.surfaceElevated,
  },
  saveText: {
    color: COLORS.background,
    fontSize: 14,
    fontWeight: '700',
  },
  saveTextDisabled: {
    color: COLORS.textDisabled,
  },

  // Content
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 48,
    gap: 24,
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

  // Persist note
  persistNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
  },
  persistText: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
});