import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants';

interface SavingIndicatorProps {
  isSaving: boolean;
  error: string | null;
}

export const SavingIndicator: React.FC<SavingIndicatorProps> = ({
  isSaving,
  error,
}) => {
  const [showSaved, setShowSaved] = useState(false);
  const opacity = new Animated.Value(0);

  useEffect(() => {
    if (!isSaving && !error) {
      setShowSaved(true);
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.delay(1800),
        Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]).start(() => setShowSaved(false));
    }
  }, [isSaving]);

  if (isSaving) {
    return (
      <View style={styles.row}>
        <Text style={styles.savingText}>Saving…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.row}>
        <Ionicons name="alert-circle" size={13} color={COLORS.error} />
        <Text style={styles.errorText}>Failed to save</Text>
      </View>
    );
  }

  if (showSaved) {
    return (
      <Animated.View style={[styles.row, { opacity }]}>
        <Ionicons name="checkmark-circle" size={13} color={COLORS.success} />
        <Text style={styles.savedText}>Saved</Text>
      </Animated.View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  savingText: {
    color: COLORS.textTertiary,
    fontSize: 12,
  },
  savedText: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: '500',
  },
  errorText: {
    color: COLORS.error,
    fontSize: 12,
  },
});