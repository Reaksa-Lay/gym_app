import { Stack } from 'expo-router';
import { COLORS } from '../../constants';

export default function ProfileLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: COLORS.background },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="edit" options={{ presentation: 'modal' }} />
      <Stack.Screen name="preferences" />
    </Stack>
  );
}