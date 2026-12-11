import type { HabitLog } from '@/types/habit';
import { completedCount, completionRate, currentStreak, isDone } from '@/utils/selectors';

function log(date: string, done = true, habitId = 'a'): HabitLog {
  return { habitId, date, done };
}

describe('isDone', () => {
  const logs = [log('2026-03-10'), log('2026-03-11', false), log('2026-03-12', true, 'b')];

  it('同じ習慣・同じ日に完了の記録があればtrue', () => {
    expect(isDone(logs, 'a', '2026-03-10')).toBe(true);
  });

  it('完了を取り消した記録はfalse', () => {
    expect(isDone(logs, 'a', '2026-03-11')).toBe(false);
  });

  it('別の習慣の記録は数えない', () => {
    expect(isDone(logs, 'a', '2026-03-12')).toBe(false);
  });
});

describe('completedCount / completionRate', () => {
  const logs = [log('2026-03-01'), log('2026-03-02'), log('2026-03-03', false), log('2026-02-28')];
  const dates = ['2026-03-01', '2026-03-02', '2026-03-03', '2026-03-04'];

  it('指定した日の中で完了した日数を数える', () => {
    expect(completedCount(logs, 'a', dates)).toBe(2);
  });

  it('完了した日数の割合を返す', () => {
    expect(completionRate(logs, 'a', dates)).toBe(0.5);
  });

  it('日付が空なら0を返す', () => {
    expect(completionRate(logs, 'a', [])).toBe(0);
  });
});

describe('currentStreak', () => {
  it('今日が完了なら、今日からさかのぼって数える', () => {
    const logs = [log('2026-03-08'), log('2026-03-09'), log('2026-03-10')];
    expect(currentStreak(logs, 'a', '2026-03-10')).toBe(3);
  });

  it('今日が未完了なら、昨日からさかのぼって数える', () => {
    const logs = [log('2026-03-08'), log('2026-03-09')];
    expect(currentStreak(logs, 'a', '2026-03-10')).toBe(2);
  });

  it('今日も昨日も未完了なら0', () => {
    const logs = [log('2026-03-07'), log('2026-03-08')];
    expect(currentStreak(logs, 'a', '2026-03-10')).toBe(0);
  });

  it('途中で記録が途切れたらそこで止める', () => {
    const logs = [log('2026-03-07'), log('2026-03-09'), log('2026-03-10')];
    expect(currentStreak(logs, 'a', '2026-03-10')).toBe(2);
  });

  it('完了を取り消した日で止める', () => {
    const logs = [log('2026-03-08'), log('2026-03-09', false), log('2026-03-10')];
    expect(currentStreak(logs, 'a', '2026-03-10')).toBe(1);
  });

  it('月と年をまたいで数える', () => {
    const logs = [log('2025-12-31'), log('2026-01-01')];
    expect(currentStreak(logs, 'a', '2026-01-01')).toBe(2);
  });

  it('別の習慣の記録は数えない', () => {
    const logs = [log('2026-03-09', true, 'b'), log('2026-03-10', true, 'b')];
    expect(currentStreak(logs, 'a', '2026-03-10')).toBe(0);
  });
});
