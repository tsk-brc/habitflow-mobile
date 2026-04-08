import { View, Text, StyleSheet, FlatList, TouchableOpacity, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useHabitStore } from '@/store/habitStore';
import { isDone } from '@/utils/selectors';
import { today } from '@/utils/date';

export default function TodayScreen() {
  const habits = useHabitStore((s) => s.habits);
  const logs = useHabitStore((s) => s.logs);
  const toggleLog = useHabitStore((s) => s.toggleLog);
  const initialized = useHabitStore((s) => s.initialized);
  const router = useRouter();
  const todayStr = today();

  if (!initialized) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loading}>読み込み中...</Text>
      </SafeAreaView>
    );
  }

  const doneCount = habits.filter((h) => isDone(logs, h.id, todayStr)).length;
  const allDone = habits.length > 0 && doneCount === habits.length;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>今日の習慣</Text>
        <Text style={styles.date}>{todayStr}</Text>
        {habits.length > 0 && (
          <View style={styles.progressRow}>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${(doneCount / habits.length) * 100}%` },
                  allDone && styles.progressBarComplete,
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              {doneCount}/{habits.length}
            </Text>
          </View>
        )}
      </View>

      {/* Empty State */}
      {habits.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>{'🌱'}</Text>
          <Text style={styles.emptyTitle}>習慣をはじめよう</Text>
          <Text style={styles.emptyBody}>
            毎日の小さな積み重ねが{'\n'}大きな変化につながります
          </Text>
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => router.push('/habit/new')}
          >
            <Text style={styles.emptyButtonText}>最初の習慣を追加する</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={habits}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => {
            const done = isDone(logs, item.id, todayStr);
            return (
              <Pressable
                style={[styles.card, done && styles.cardDone]}
                onPress={() => toggleLog(item.id, todayStr)}
                onLongPress={() => router.push(`/habit/${item.id}`)}
              >
                <View style={styles.cardLeft}>
                  <View style={[styles.emojiContainer, { backgroundColor: item.color + '18' }]}>
                    <Text style={styles.emoji}>{item.emoji}</Text>
                  </View>
                  <View style={styles.cardText}>
                    <Text
                      style={[styles.habitName, done && styles.habitNameDone]}
                      numberOfLines={1}
                    >
                      {item.name}
                    </Text>
                    {done && <Text style={styles.doneLabel}>完了!</Text>}
                  </View>
                </View>
                <View style={styles.cardRight}>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => router.push(`/habit/${item.id}`)}
                    hitSlop={8}
                  >
                    <Text style={styles.editIcon}>{'\u22EF'}</Text>
                  </TouchableOpacity>
                  <View
                    style={[
                      styles.checkbox,
                      done && { backgroundColor: item.color, borderColor: item.color },
                    ]}
                  >
                    {done && <Text style={styles.checkMark}>{'✓'}</Text>}
                  </View>
                </View>
              </Pressable>
            );
          }}
        />
      )}

      {/* FAB */}
      {habits.length > 0 && (
        <TouchableOpacity style={styles.fab} onPress={() => router.push('/habit/new')}>
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7FA',
  },
  loading: {
    textAlign: 'center',
    marginTop: 40,
    color: '#999',
  },

  // Header
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  date: {
    fontSize: 13,
    color: '#999',
    marginTop: 2,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    gap: 10,
  },
  progressBarBg: {
    flex: 1,
    height: 8,
    backgroundColor: '#EEEEF2',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  progressBarComplete: {
    backgroundColor: '#2E7D32',
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    minWidth: 32,
    textAlign: 'right',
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
    marginBottom: 28,
  },
  emptyButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 14,
  },
  emptyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // List
  list: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 80,
  },

  // Card
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardDone: {
    backgroundColor: '#F5FAF5',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  emojiContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 22,
  },
  cardText: {
    marginLeft: 12,
    flex: 1,
  },
  habitName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  habitNameDone: {
    color: '#888',
  },
  doneLabel: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
    marginTop: 2,
  },
  cardRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  editButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F2F2F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editIcon: {
    fontSize: 14,
    color: '#999',
    fontWeight: '800',
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#D4D4DA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkMark: {
    fontSize: 15,
    color: '#fff',
    fontWeight: 'bold',
  },

  // FAB
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 28,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: {
    fontSize: 28,
    color: '#fff',
    lineHeight: 30,
  },
});
