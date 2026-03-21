/**
 * notificationService.ts
 *
 * ─── FOR THE BACKEND TEAM ─────────────────────────────────────────────────────
 * This is the ONLY file to change when wiring the real API.
 *
 * getNotificationPreferences  → GET   /api/v1/users/{userId}/notifications
 * saveNotificationPreferences → PUT   /api/v1/users/{userId}/notifications
 *
 * Your Spring Boot backend should:
 *  1. Store preferences in PostgreSQL
 *  2. Use Firebase Cloud Messaging (FCM) to schedule/cancel daily reminders
 *     based on the enabled flag, reminderTime, and activeDays
 *  3. When enabled=false → cancel all scheduled FCM notifications for that user
 *
 * Example real implementation:
 *
 *   export const saveNotificationPreferences = async (
 *     userId: string,
 *     payload: UpdateNotificationPayload
 *   ): Promise<NotificationPreferences> => {
 *     const token = await AsyncStorage.getItem('jwt_token');
 *     const res = await fetch(`${API_BASE_URL}/api/v1/users/${userId}/notifications`, {
 *       method: 'PUT',
 *       headers: {
 *         Authorization: `Bearer ${token}`,
 *         'Content-Type': 'application/json',
 *       },
 *       body: JSON.stringify(payload),
 *     });
 *     if (!res.ok) throw new Error('Failed to save notification preferences');
 *     return res.json();
 *   };
 * ─────────────────────────────────────────────────────────────────────────────
 */

import {
  NotificationPreferences,
  UpdateNotificationPayload,
} from '../types/notification';
import { DEFAULT_NOTIFICATION_PREFERENCES } from '../constants';

// In-memory mock — persists during session
let mockState: NotificationPreferences = { ...DEFAULT_NOTIFICATION_PREFERENCES };

export const getNotificationPreferences = async (
  userId: string
): Promise<NotificationPreferences> => {
  // TODO: replace with → GET /api/v1/users/{userId}/notifications
  await new Promise((r) => setTimeout(r, 400));
  return mockState;
};

export const saveNotificationPreferences = async (
  userId: string,
  payload: UpdateNotificationPayload
): Promise<NotificationPreferences> => {
  // TODO: replace with → PUT /api/v1/users/{userId}/notifications
  await new Promise((r) => setTimeout(r, 300));
  mockState = {
    ...mockState,
    ...payload,
    activeDays: payload.activeDays ?? mockState.activeDays,
    reminderTime: payload.reminderTime ?? mockState.reminderTime,
  };
  return mockState;
};