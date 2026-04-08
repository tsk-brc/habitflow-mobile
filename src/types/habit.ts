export type HabitColor =
  | '#4CAF50'
  | '#2196F3'
  | '#FF9800'
  | '#E91E63'
  | '#9C27B0'
  | '#00BCD4';

export const HABIT_COLORS: HabitColor[] = [
  '#4CAF50',
  '#2196F3',
  '#FF9800',
  '#E91E63',
  '#9C27B0',
  '#00BCD4',
];

export type Habit = {
  id: string;
  name: string;
  emoji: string;
  color: HabitColor;
  createdAt: string; // ISO 8601
};

/** "YYYY-MM-DD" format */
export type DateString = string;

export type HabitLog = {
  habitId: string;
  date: DateString;
  done: boolean;
};
