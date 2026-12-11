import AsyncStorage from '@react-native-async-storage/async-storage';
import { useHabitStore } from '@/store/habitStore';
import type { Habit, HabitLog } from '@/types/habit';
import { KEYS } from '@/utils/storage';

async function saved<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(key);
  return raw ? (JSON.parse(raw) as T) : null;
}

function habit(id: string, name = id): Habit {
  return { id, name, emoji: '📖', color: '#4CAF50', createdAt: '2026-03-01T00:00:00.000Z' };
}

beforeEach(async () => {
  useHabitStore.setState({ habits: [], logs: [], initialized: false });
  await AsyncStorage.clear();
});

describe('init', () => {
  it('保存されている習慣と記録を読み込む', async () => {
    const habits = [habit('a')];
    const logs: HabitLog[] = [{ habitId: 'a', date: '2026-03-01', done: true }];
    await AsyncStorage.setItem(KEYS.HABITS, JSON.stringify(habits));
    await AsyncStorage.setItem(KEYS.LOGS, JSON.stringify(logs));

    await useHabitStore.getState().init();

    expect(useHabitStore.getState()).toMatchObject({ habits, logs, initialized: true });
  });

  it('何も保存されていなければ空で始める', async () => {
    await useHabitStore.getState().init();

    expect(useHabitStore.getState()).toMatchObject({ habits: [], logs: [], initialized: true });
  });

  it('読み込み済みなら読み直さない', async () => {
    await useHabitStore.getState().init();
    await AsyncStorage.setItem(KEYS.HABITS, JSON.stringify([habit('a')]));

    await useHabitStore.getState().init();

    expect(useHabitStore.getState().habits).toEqual([]);
  });
});

describe('addHabit', () => {
  it('習慣を追加して保存する', async () => {
    useHabitStore.getState().addHabit('読書', '📖', '#2196F3');

    const { habits } = useHabitStore.getState();
    expect(habits).toHaveLength(1);
    expect(habits[0]).toMatchObject({ name: '読書', emoji: '📖', color: '#2196F3' });
    expect(habits[0].id).not.toBe('');
    expect(await saved(KEYS.HABITS)).toEqual(habits);
  });

  it('追加するたびに別のIDを振る', () => {
    useHabitStore.getState().addHabit('読書', '📖', '#2196F3');
    useHabitStore.getState().addHabit('運動', '🏃', '#FF9800');

    const [first, second] = useHabitStore.getState().habits;
    expect(first.id).not.toBe(second.id);
  });
});

describe('editHabit', () => {
  it('指定した習慣だけを書き換えて保存する', async () => {
    useHabitStore.setState({ habits: [habit('a'), habit('b')] });

    useHabitStore.getState().editHabit('a', { name: '瞑想', emoji: '🧘', color: '#9C27B0' });

    const { habits } = useHabitStore.getState();
    expect(habits[0]).toMatchObject({ id: 'a', name: '瞑想', emoji: '🧘', color: '#9C27B0' });
    expect(habits[1]).toEqual(habit('b'));
    expect(await saved(KEYS.HABITS)).toEqual(habits);
  });
});

describe('deleteHabit', () => {
  it('習慣とその記録を消し、ほかの習慣の記録は残す', async () => {
    useHabitStore.setState({
      habits: [habit('a'), habit('b')],
      logs: [
        { habitId: 'a', date: '2026-03-01', done: true },
        { habitId: 'b', date: '2026-03-01', done: true },
      ],
    });

    useHabitStore.getState().deleteHabit('a');

    const { habits, logs } = useHabitStore.getState();
    expect(habits).toEqual([habit('b')]);
    expect(logs).toEqual([{ habitId: 'b', date: '2026-03-01', done: true }]);
    expect(await saved(KEYS.HABITS)).toEqual(habits);
    expect(await saved(KEYS.LOGS)).toEqual(logs);
  });
});

describe('toggleLog', () => {
  it('記録がなければ完了として追加する', async () => {
    useHabitStore.getState().toggleLog('a', '2026-03-01');

    const expected = [{ habitId: 'a', date: '2026-03-01', done: true }];
    expect(useHabitStore.getState().logs).toEqual(expected);
    expect(await saved(KEYS.LOGS)).toEqual(expected);
  });

  it('記録があれば完了と未完了を切り替える', () => {
    const { toggleLog } = useHabitStore.getState();
    toggleLog('a', '2026-03-01');
    toggleLog('a', '2026-03-01');

    expect(useHabitStore.getState().logs).toEqual([
      { habitId: 'a', date: '2026-03-01', done: false },
    ]);

    toggleLog('a', '2026-03-01');

    expect(useHabitStore.getState().logs).toEqual([
      { habitId: 'a', date: '2026-03-01', done: true },
    ]);
  });

  it('ほかの日やほかの習慣の記録は変えない', () => {
    const other = [
      { habitId: 'a', date: '2026-02-28', done: true },
      { habitId: 'b', date: '2026-03-01', done: true },
    ];
    useHabitStore.setState({ logs: other });

    useHabitStore.getState().toggleLog('a', '2026-03-01');

    expect(useHabitStore.getState().logs).toEqual([
      ...other,
      { habitId: 'a', date: '2026-03-01', done: true },
    ]);
  });
});
