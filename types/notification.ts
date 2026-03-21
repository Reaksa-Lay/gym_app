export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface ReminderTime {
  hour: number;
  minute: number;
}

export interface NotificationPreferences {
  enabled: boolean;
  reminderTime: ReminderTime;
  activeDays: DayOfWeek[];
}

export interface UpdateNotificationPayload {
  enabled?: boolean;
  reminderTime?: ReminderTime;
  activeDays?: DayOfWeek[];
}