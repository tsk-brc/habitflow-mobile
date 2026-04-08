import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useHabitStore } from '@/store/habitStore';
import HabitForm from '@/components/HabitForm';

export default function EditHabitScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const habit = useHabitStore((s) => s.habits.find((h) => h.id === id));
  const editHabit = useHabitStore((s) => s.editHabit);
  const deleteHabit = useHabitStore((s) => s.deleteHabit);
  const router = useRouter();

  if (!habit) {
    return (
      <View style={styles.container}>
        <Text style={styles.notFound}>習慣が見つかりません</Text>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert('削除確認', `「${habit.name}」を削除しますか？\n記録も全て削除されます。`, [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: '削除',
        style: 'destructive',
        onPress: () => {
          deleteHabit(habit.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <HabitForm
        initialName={habit.name}
        initialEmoji={habit.emoji}
        initialColor={habit.color}
        submitLabel="保存する"
        onSubmit={(name, emoji, color) => {
          editHabit(habit.id, { name, emoji, color });
          router.back();
        }}
      />

      <View style={styles.dangerZone}>
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteText}>この習慣を削除</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7FA',
  },
  notFound: {
    textAlign: 'center',
    marginTop: 40,
    color: '#999',
    fontSize: 16,
  },
  dangerZone: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  deleteButton: {
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E53935',
  },
  deleteText: {
    color: '#E53935',
    fontSize: 16,
    fontWeight: '600',
  },
});
