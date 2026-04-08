import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useHabitStore } from '@/store/habitStore';

export default function RootLayout() {
  const init = useHabitStore((s) => s.init);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="habit/new"
          options={{
            presentation: 'modal',
            headerShown: true,
            headerTitle: '習慣を追加',
          }}
        />
        <Stack.Screen
          name="habit/[id]"
          options={{
            presentation: 'modal',
            headerShown: true,
            headerTitle: '習慣を編集',
          }}
        />
      </Stack>
    </>
  );
}
