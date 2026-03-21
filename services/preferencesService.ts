/**
 * preferencesService.ts
 *
 * ─── FOR THE BACKEND TEAM ─────────────────────────────────────────────────────
 * This is the ONLY file to change when wiring the real API.
 *
 * getPreferences    → GET   /api/v1/users/{userId}/preferences
 * savePreferences   → PUT   /api/v1/users/{userId}/preferences
 *
 * Example real implementation:
 *
 *   export const getPreferences = async (userId: string): Promise<UserPreferences> => {
 *     const token = await AsyncStorage.getItem('jwt_token');
 *     const res = await fetch(`${API_BASE_URL}/api/v1/users/${userId}/preferences`, {
 *       headers: { Authorization: `Bearer ${token}` },
 *     });
 *     if (!res.ok) throw new Error('Failed to fetch preferences');
 *     return res.json();
 *   };
 *
 *   export const savePreferences = async (
 *     userId: string,
 *     payload: UpdatePreferencesPayload
 *   ): Promise<UserPreferences> => {
 *     const token = await AsyncStorage.getItem('jwt_token');
 *     const res = await fetch(`${API_BASE_URL}/api/v1/users/${userId}/preferences`, {
 *       method: 'PUT',
 *       headers: {
 *         Authorization: `Bearer ${token}`,
 *         'Content-Type': 'application/json',
 *       },
 *       body: JSON.stringify(payload),
 *     });
 *     if (!res.ok) throw new Error('Failed to save preferences');
 *     return res.json();
 *   };
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { UserPreferences, UpdatePreferencesPayload } from '../types/profile';
import { DEFAULT_PREFERENCES } from '../constants';

// In-memory mock so changes persist during the session
let mockPreferences: UserPreferences = { ...DEFAULT_PREFERENCES };

export const getPreferences = async (userId: string): Promise<UserPreferences> => {
  // TODO: replace with → GET /api/v1/users/{userId}/preferences
  await new Promise((r) => setTimeout(r, 500));
  return mockPreferences;
};

export const savePreferences = async (
  userId: string,
  payload: UpdatePreferencesPayload
): Promise<UserPreferences> => {
  // TODO: replace with → PUT /api/v1/users/{userId}/preferences
  await new Promise((r) => setTimeout(r, 400));
  mockPreferences = {
    ...mockPreferences,
    ...payload,
    restTimes: {
      ...mockPreferences.restTimes,
      ...(payload.restTimes ?? {}),
    },
  };
  return mockPreferences;
};