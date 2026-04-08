import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type { Habit, HabitLog, HabitColor, DateString } from '@/types/habit';
import { KEYS, loadJSON, saveJSON } from '@/utils/storage';

type HabitState = {
  habits: Habit[];
  logs: HabitLog[];
  initialized: boolean;
};

type HabitActions = {
  init: () => Promise<void>;
  addHabit: (name: string, emoji: string, color: HabitColor) => void;
  editHabit: (id: string, fields: { name: string; emoji: string; color: HabitColor }) => void;
  deleteHabit: (id: string) => void;
  toggleLog: (habitId: string, date: DateString) => void;
};

type HabitStore = HabitState & HabitActions;

export const useHabitStore = create<HabitStore>((set, get) => ({
  habits: [],
  logs: [],
  initialized: false,

  init: async () => {
    if (get().initialized) return;
    const habits = (await loadJSON<Habit[]>(KEYS.HABITS)) ?? [];
    const logs = (await loadJSON<HabitLog[]>(KEYS.LOGS)) ?? [];
    set({ habits, logs, initialized: true });
  },

  addHabit: (name, emoji, color) => {
    const habit: Habit = {
      id: uuidv4(),
      name,
      emoji,
      color,
      createdAt: new Date().toISOString(),
    };
    const habits = [...get().habits, habit];
    set({ habits });
    saveJSON(KEYS.HABITS, habits);
  },

  editHabit: (id, fields) => {
    const habits = get().habits.map((h) =>
      h.id === id ? { ...h, ...fields } : h,
    );
    set({ habits });
    saveJSON(KEYS.HABITS, habits);
  },

  deleteHabit: (id) => {
    const habits = get().habits.filter((h) => h.id !== id);
    const logs = get().logs.filter((l) => l.habitId !== id);
    set({ habits, logs });
    saveJSON(KEYS.HABITS, habits);
    saveJSON(KEYS.LOGS, logs);
  },

  toggleLog: (habitId, date) => {
    const logs = get().logs;
    const idx = logs.findIndex((l) => l.habitId === habitId && l.date === date);
    let next: HabitLog[];
    if (idx >= 0) {
      next = logs.map((l, i) => (i === idx ? { ...l, done: !l.done } : l));
    } else {
      next = [...logs, { habitId, date, done: true }];
    }
    set({ logs: next });
    saveJSON(KEYS.LOGS, next);
  },
}));
