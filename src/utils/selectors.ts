import type { HabitLog, DateString } from '@/types/habit';

/** Check if a habit is done on a specific date */
export function isDone(logs: HabitLog[], habitId: string, date: DateString): boolean {
  return logs.some((l) => l.habitId === habitId && l.date === date && l.done);
}

/** Count completed days for a habit within given dates */
export function completedCount(logs: HabitLog[], habitId: string, dates: DateString[]): number {
  return dates.filter((d) => isDone(logs, habitId, d)).length;
}

/** Calculate completion rate (0-1) for a habit within given dates */
export function completionRate(logs: HabitLog[], habitId: string, dates: DateString[]): number {
  if (dates.length === 0) return 0;
  return completedCount(logs, habitId, dates) / dates.length;
}

/**
 * Get current streak (consecutive days done).
 * If today is done, count from today backwards.
 * If today is not done, count from yesterday backwards.
 */
export function currentStreak(logs: HabitLog[], habitId: string, todayStr: DateString): number {
  const d = new Date(todayStr);
  const todayDone = isDone(logs, habitId, todayStr);

  if (!todayDone) {
    d.setDate(d.getDate() - 1);
  }

  let streak = 0;
  for (let i = 0; i < 365; i++) {
    if (isDone(logs, habitId, formatDateLocal(d))) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

function formatDateLocal(date: Date): DateString {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}
