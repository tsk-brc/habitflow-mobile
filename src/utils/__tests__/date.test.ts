import { formatDate, parseDate, pastDays, today } from '@/utils/date';

afterEach(() => {
  jest.useRealTimers();
});

it('テストがUTCより西のタイムゾーンで動いている', () => {
  expect(new Date(2026, 0, 1).getTimezoneOffset()).toBeGreaterThan(0);
});

describe('formatDate', () => {
  it('月と日を2桁にそろえる', () => {
    expect(formatDate(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('UTCではなく端末のタイムゾーンの日付を返す', () => {
    // UTCではすでに翌年の1月1日になっている時刻
    expect(formatDate(new Date(2026, 11, 31, 23, 30))).toBe('2026-12-31');
  });
});

describe('parseDate', () => {
  it('端末のタイムゾーンのその日の0時を返す', () => {
    const date = parseDate('2026-03-01');
    expect([date.getFullYear(), date.getMonth(), date.getDate(), date.getHours()]).toEqual([
      2026, 2, 1, 0,
    ]);
  });

  it('曜日がずれない', () => {
    // 2026-03-01は日曜日
    expect(parseDate('2026-03-01').getDay()).toBe(0);
  });

  it('formatDateで元の文字列に戻る', () => {
    expect(formatDate(parseDate('2025-12-31'))).toBe('2025-12-31');
  });
});

describe('today / pastDays', () => {
  beforeEach(() => {
    jest.useFakeTimers({ now: new Date(2026, 0, 2, 23, 30) });
  });

  it('today は端末のタイムゾーンの今日を返す', () => {
    expect(today()).toBe('2026-01-02');
  });

  it('今日を含むN日分を古い順に返す', () => {
    expect(pastDays(3)).toEqual(['2025-12-31', '2026-01-01', '2026-01-02']);
  });

  it('1日なら今日だけを返す', () => {
    expect(pastDays(1)).toEqual(['2026-01-02']);
  });
});
