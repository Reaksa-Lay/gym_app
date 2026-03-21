/**
 * ─── FOR THE BACKEND TEAM ─────────────────────────────────────────
 * This is the ONLY file to change when wiring the real API.
 *
 * getProfile   → GET   /api/v1/users/{userId}/profile
 * updateProfile → PATCH /api/v1/users/{userId}/profile
 * ─────────────────────────────────────────────────────────────────
 */

import { UserProfile, UpdateProfilePayload } from '../types/profile';

const MOCK_PROFILE: UserProfile = {
  id: 'usr_001',
  name: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  profilePicture: null,
  bodyweight: 78.5,
  weightUnit: 'kg',
  createdAt: '2024-01-15T08:30:00Z',
  updatedAt: new Date().toISOString(),
};

// In-memory state so updates persist during the session
let mockState: UserProfile = { ...MOCK_PROFILE };

export const getProfile = async (userId: string): Promise<UserProfile> => {
  // TODO: replace with → GET /api/v1/users/{userId}/profile
  await new Promise((r) => setTimeout(r, 900));
  return mockState;
};

export const updateProfile = async (
  userId: string,
  payload: UpdateProfilePayload
): Promise<UserProfile> => {
  // TODO: replace with → PATCH /api/v1/users/{userId}/profile
  await new Promise((r) => setTimeout(r, 700));
  mockState = {
    ...mockState,
    ...payload,
    updatedAt: new Date().toISOString(),
  };
  return mockState;
};