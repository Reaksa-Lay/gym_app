import { UserPreferences } from '../types/profile';
import { NotificationPreferences, DayOfWeek } from '../types/notification';

// ─── COLORS ───────────────────────────────────────────────────────────────────
export const COLORS = {
  background:      '#0F1415',
  surface:         '#151B1C',
  surfaceElevated: '#1C2426',
  border:          '#2A3335',
  primary:         '#009B8E',
  primaryHover:    '#00B3A3',
  primaryMuted:    '#1F6F6A',
  primaryGradient: '#00C2B2',
  text:            '#E6F1F0',
  textSecondary:   '#A7B4B3',
  textTertiary:    '#6C7A79',
  textDisabled:    '#4A5554',
  textMuted:       '#4A5554',
  success:         '#2ECC71',
  warning:         '#F39C12',
  error:           '#E74C3C',
  info:            '#3498DB',
  accentGlow:      '#37E6D4',
};

// ─── PROFILE ──────────────────────────────────────────────────────────────────
export const WEIGHT_LIMITS = {
  kg:  { min: 30,  max: 300 },
  lbs: { min: 66,  max: 661 },
};

export const VALID_IMAGE_TYPES = ['jpg', 'jpeg', 'png'];

// ─── PREFERENCES ──────────────────────────────────────────────────────────────
export const DEFAULT_PREFERENCES: UserPreferences = {
  weightUnit: 'kg',
  themeMode:  'dark',
  restTimes: {
    compound:    180,
    cardio:       60,
    flexibility:  30,
    hiit:         45,
  },
};

export const REST_TIME_OPTIONS = [15, 30, 45, 60, 90, 120, 180, 240, 300];

// ─── NOTIFICATIONS ────────────────────────────────────────────────────────────
export const DAYS_OF_WEEK: { key: DayOfWeek; short: string; label: string }[] = [
  { key: 'monday',    short: 'M', label: 'Monday'    },
  { key: 'tuesday',   short: 'T', label: 'Tuesday'   },
  { key: 'wednesday', short: 'W', label: 'Wednesday' },
  { key: 'thursday',  short: 'T', label: 'Thursday'  },
  { key: 'friday',    short: 'F', label: 'Friday'    },
  { key: 'saturday',  short: 'S', label: 'Saturday'  },
  { key: 'sunday',    short: 'S', label: 'Sunday'    },
];

export const MINUTE_OPTIONS = [0, 15, 30, 45];

// FR-NOTIFY-001: default 6:00 PM, every day
export const DEFAULT_NOTIFICATION_PREFERENCES: NotificationPreferences = {
  enabled: false,
  reminderTime: { hour: 18, minute: 0 }, // 6:00 PM
  activeDays: [
    'monday', 'tuesday', 'wednesday',
    'thursday', 'friday', 'saturday', 'sunday',
  ],
};