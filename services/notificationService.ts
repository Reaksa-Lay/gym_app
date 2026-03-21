/**
 * notificationService.ts
 *
 * ─── FOR THE BACKEND TEAM ─────────────────────────────────────────────────────
 * Endpoints:
 *   GET  /api/users/me/notifications/preferences  → fetch prefs
 *   PUT  /api/users/me/notifications/preferences  → update prefs
 *
 * Backend field names:
 *   remindersEnabled  Boolean
 *   reminderTime      String  "HH:mm"
 *   reminderDays      List<String>  e.g. ["MONDAY", "FRIDAY"]
 * ─────────────────────────────────────────────────────────────────────────────
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  NotificationPreferences,
  UpdateNotificationPayload,
} from '../types/notification';
import { DEFAULT_NOTIFICATION_PREFERENCES } from '../constants';

const API_BASE_URL = 'https://your-ec2-domain.com'; // TODO: replace with real URL

const authHeaders = async () => {
  const token = await AsyncStorage.getItem('jwt_token');
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
};

// ─── MOCK ─────────────────────────────────────────────────────────────────────
let mockState: any = {
  remindersEnabled: false,
  reminderTime: '08:00',
  reminderDays: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'],
};
// ─────────────────────────────────────────────────────────────────────────────

export const getNotificationPreferences = async (): Promise<NotificationPreferences> => {
  // TODO: uncomment when backend is ready
  // const res = await fetch(`${API_BASE_URL}/api/users/me/notifications/preferences`, {
  //   headers: await authHeaders(),
  // });
  // if (res.status === 401) throw new Error('UNAUTHORIZED');
  // if (!res.ok) throw new Error('Failed to fetch notification preferences');
  // const data = await res.json();
  // return mapNotificationResponse(data);

  await new Promise((r) => setTimeout(r, 400));
  return mapNotificationResponse(mockState);
};

export const saveNotificationPreferences = async (
  payload: UpdateNotificationPayload
): Promise<NotificationPreferences> => {
  // TODO: uncomment when backend is ready
  // const res = await fetch(`${API_BASE_URL}/api/users/me/notifications/preferences`, {
  //   method: 'PUT',
  //   headers: await authHeaders(),
  //   body: JSON.stringify(mapNotificationPayload(payload)),
  // });
  // if (res.status === 401) throw new Error('UNAUTHORIZED');
  // if (!res.ok) throw new Error('Failed to save notification preferences');
  // const data = await res.json();
  // return mapNotificationResponse(data);

  await new Promise((r) => setTimeout(r, 300));
  const mapped = mapNotificationPayload(payload);
  mockState = { ...mockState, ...mapped };
  return mapNotificationResponse(mockState);
};

// ─── Mappers ──────────────────────────────────────────────────────────────────

// Backend "HH:mm" string → { hour, minute }
const parseTime = (timeStr: string) => {
  const [h, m] = timeStr.split(':').map(Number);
  return { hour: h, minute: m };
};

// { hour, minute } → backend "HH:mm" string
const formatTimeString = (hour: number, minute: number): string =>
  `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

// Backend → Frontend
const mapNotificationResponse = (data: any): NotificationPreferences => ({
  enabled: data.remindersEnabled,
  reminderTime: parseTime(data.reminderTime ?? '08:00'),
  activeDays: (data.reminderDays ?? []).map((d: string) => d.toLowerCase()),
});

// Frontend → Backend
const mapNotificationPayload = (payload: UpdateNotificationPayload) => ({
  ...(payload.enabled !== undefined && { remindersEnabled: payload.enabled }),
  ...(payload.reminderTime && {
    reminderTime: formatTimeString(payload.reminderTime.hour, payload.reminderTime.minute),
  }),
  ...(payload.activeDays && {
    reminderDays: payload.activeDays.map((d) => d.toUpperCase()),
  }),
});