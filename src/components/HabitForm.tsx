import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { HABIT_COLORS, type HabitColor } from '@/types/habit';

const EMOJI_PRESETS = ['📖', '🏃', '🧘', '💪', '🎯', '✍️', '💧', '🛌', '🍎', '🎹'];

type HabitFormProps = {
  initialName?: string;
  initialEmoji?: string;
  initialColor?: HabitColor;
  submitLabel: string;
  onSubmit: (name: string, emoji: string, color: HabitColor) => void;
};

export default function HabitForm({
  initialName = '',
  initialEmoji = '📖',
  initialColor = HABIT_COLORS[0],
  submitLabel,
  onSubmit,
}: HabitFormProps) {
  const [name, setName] = useState(initialName);
  const [emoji, setEmoji] = useState(initialEmoji);
  const [color, setColor] = useState<HabitColor>(initialColor);

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      Alert.alert('エラー', '習慣名を入力してください');
      return;
    }
    onSubmit(trimmed, emoji, color);
  };

  return (
    <View style={styles.form}>
      {/* Preview */}
      <View style={styles.previewSection}>
        <View style={[styles.previewCard, { borderColor: color + '40' }]}>
          <View style={[styles.previewEmoji, { backgroundColor: color + '18' }]}>
            <Text style={styles.previewEmojiText}>{emoji}</Text>
          </View>
          <Text style={styles.previewName} numberOfLines={1}>
            {name || '習慣名'}
          </Text>
        </View>
      </View>

      {/* Emoji */}
      <View style={styles.section}>
        <Text style={styles.label}>アイコン</Text>
        <View style={styles.emojiRow}>
          {EMOJI_PRESETS.map((e) => (
            <TouchableOpacity
              key={e}
              style={[
                styles.emojiCircle,
                emoji === e && { backgroundColor: color + '20', borderColor: color },
              ]}
              onPress={() => setEmoji(e)}
            >
              <Text style={styles.emojiText}>{e}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Name */}
      <View style={styles.section}>
        <Text style={styles.label}>習慣名</Text>
        <TextInput
          style={styles.input}
          placeholder="例: 読書、運動、瞑想"
          placeholderTextColor="#C0C0C0"
          value={name}
          onChangeText={setName}
          autoFocus={!initialName}
          maxLength={30}
        />
      </View>

      {/* Color */}
      <View style={styles.section}>
        <Text style={styles.label}>テーマカラー</Text>
        <View style={styles.colorRow}>
          {HABIT_COLORS.map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.colorCircle, { backgroundColor: c }]}
              onPress={() => setColor(c)}
            >
              {color === c && <Text style={styles.colorCheck}>{'✓'}</Text>}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Submit */}
      <TouchableOpacity
        style={[styles.submitButton, { backgroundColor: color }]}
        onPress={handleSubmit}
      >
        <Text style={styles.submitButtonText}>{submitLabel}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    padding: 20,
    paddingTop: 8,
  },

  // Preview
  previewSection: {
    paddingVertical: 20,
  },
  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 2,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  previewEmoji: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewEmojiText: {
    fontSize: 22,
  },
  previewName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
    marginLeft: 12,
    flex: 1,
  },

  // Section
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#999',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  // Input
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#EEEEF2',
    color: '#1A1A1A',
  },

  // Emoji
  emojiRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  emojiCircle: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#F5F5F8',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  emojiText: {
    fontSize: 22,
  },

  // Color
  colorRow: {
    flexDirection: 'row',
    gap: 12,
  },
  colorCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorCheck: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // Submit
  submitButton: {
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
