import { StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useHabitStore } from '@/store/habitStore';
import HabitForm from '@/components/HabitForm';

export default function NewHabitScreen() {
  const addHabit = useHabitStore((s) => s.addHabit);
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <HabitForm
        submitLabel="追加する"
        onSubmit={(name, emoji, color) => {
          addHabit(name, emoji, color);
          router.back();
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7FA',
  },
});
