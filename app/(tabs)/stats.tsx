import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHabitStore } from '@/store/habitStore';
import { completionRate, currentStreak, completedCount } from '@/utils/selectors';
import { parseDate, pastDays, today } from '@/utils/date';

export default function StatsScreen() {
  const habits = useHabitStore((s) => s.habits);
  const logs = useHabitStore((s) => s.logs);
  const todayStr = today();
  const last7 = pastDays(7);
  const last30 = pastDays(30);

  if (habits.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>{'📊'}</Text>
          <Text style={styles.emptyTitle}>統計データがありません</Text>
          <Text style={styles.emptyBody}>
            習慣を追加して記録を始めると{'\n'}ここに統計が表示されます
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const totalRate7 =
    habits.reduce((sum, h) => sum + completionRate(logs, h.id, last7), 0) / habits.length;
  const totalDone30 = habits.reduce((sum, h) => sum + completedCount(logs, h.id, last30), 0);
  const bestStreak = Math.max(...habits.map((h) => currentStreak(logs, h.id, todayStr)), 0);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <Text style={styles.pageTitle}>統計</Text>

            {/* Summary Cards */}
            <View style={styles.summaryRow}>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryValue}>{Math.round(totalRate7 * 100)}%</Text>
                <Text style={styles.summaryLabel}>週間達成率</Text>
              </View>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryValue}>{totalDone30}</Text>
                <Text style={styles.summaryLabel}>30日の完了数</Text>
              </View>
              <View style={styles.summaryCard}>
                <Text style={[styles.summaryValue, bestStreak > 0 && styles.streakHighlight]}>
                  {bestStreak}
                </Text>
                <Text style={styles.summaryLabel}>最長連続日数</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>習慣ごとの統計</Text>
          </>
        }
        renderItem={({ item }) => {
          const rate7 = completionRate(logs, item.id, last7);
          const rate30 = completionRate(logs, item.id, last30);
          const streak = currentStreak(logs, item.id, todayStr);

          return (
            <View style={styles.card}>
              {/* Habit Header */}
              <View style={styles.cardHeader}>
                <View style={[styles.emojiContainer, { backgroundColor: item.color + '18' }]}>
                  <Text style={styles.emoji}>{item.emoji}</Text>
                </View>
                <Text style={styles.habitName} numberOfLines={1}>
                  {item.name}
                </Text>
                {streak > 0 && (
                  <View style={styles.streakBadge}>
                    <Text style={styles.streakBadgeText}>{streak}日連続</Text>
                  </View>
                )}
              </View>

              {/* Stat Metrics */}
              <View style={styles.metricsRow}>
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>{Math.round(rate7 * 100)}%</Text>
                  <Text style={styles.metricLabel}>7日間</Text>
                </View>
                <View style={styles.metricDivider} />
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>{Math.round(rate30 * 100)}%</Text>
                  <Text style={styles.metricLabel}>30日間</Text>
                </View>
                <View style={styles.metricDivider} />
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>{streak}</Text>
                  <Text style={styles.metricLabel}>連続日数</Text>
                </View>
              </View>

              {/* Progress Bar */}
              <View style={styles.barContainer}>
                <View
                  style={[
                    styles.bar,
                    {
                      width: `${Math.max(rate7 * 100, rate7 > 0 ? 3 : 0)}%`,
                      backgroundColor: item.color,
                    },
                  ]}
                />
              </View>

              {/* 7-day dots */}
              <View style={styles.dotsRow}>
                {last7.map((date) => {
                  const done = logs.some((l) => l.habitId === item.id && l.date === date && l.done);
                  return (
                    <View key={date} style={styles.dotWrapper}>
                      <View
                        style={[
                          styles.dot,
                          done ? { backgroundColor: item.color } : styles.dotEmpty,
                        ]}
                      />
                      <Text style={styles.dotLabel}>
                        {['日', '月', '火', '水', '木', '金', '土'][parseDate(date).getDay()]}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7FA',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },

  // Page Title
  pageTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 16,
  },

  // Empty State
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 56,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  emptyBody: {
    fontSize: 15,
    color: '#888',
    textAlign: 'center',
    lineHeight: 22,
  },

  // Summary Row
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  summaryValue: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  streakHighlight: {
    color: '#E65100',
  },
  summaryLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
    textAlign: 'center',
  },

  // Section
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#999',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  // Habit Card
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  emojiContainer: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 18,
  },
  habitName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginLeft: 10,
    flex: 1,
  },
  streakBadge: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
  },
  streakBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#E65100',
  },

  // Metrics
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  metric: {
    flex: 1,
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  metricLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  metricDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#EEEEF2',
  },

  // Progress Bar
  barContainer: {
    height: 6,
    backgroundColor: '#EEEEF2',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 14,
  },
  bar: {
    height: '100%',
    borderRadius: 3,
  },

  // 7-day dots
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dotWrapper: {
    alignItems: 'center',
    gap: 4,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  dotEmpty: {
    backgroundColor: '#EEEEF2',
  },
  dotLabel: {
    fontSize: 10,
    color: '#999',
  },
});
