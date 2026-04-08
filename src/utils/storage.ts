import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  HABITS: 'habitflow:habits',
  LOGS: 'habitflow:logs',
} as const;

export async function loadJSON<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return null;
  return JSON.parse(raw) as T;
}

export async function saveJSON<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export { KEYS };
