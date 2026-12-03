import { useState } from 'react';
import { KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { CATEGORIES, Category } from '../constants/types';

export function TaskForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('Trabajo');

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <Text style={styles.heading}>Nueva tarea</Text>

      <Text style={styles.label}>Título</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Ej: Estudiar useState"
        style={styles.input}
      />

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="¿Qué hay que hacer?"
        multiline
        style={[styles.input, styles.multiline]}
      />

      <Text style={styles.label}>Categoría</Text>
      <View style={styles.categories}>
        {CATEGORIES.map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setCategory(item)}
            style={[styles.category, category === item && styles.categorySelected]}
          >
            <Text style={[styles.categoryText, category === item && styles.categoryTextSelected]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.lg - 4,
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
  heading: { fontSize: 26, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
  label: { fontSize: 15, fontWeight: '600', color: COLORS.text, marginTop: SPACING.md, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: 12,
    fontSize: 16,
    color: COLORS.text,
  },
  multiline: { height: 100, textAlignVertical: 'top' },
  categories: { flexDirection: 'row', gap: SPACING.sm },
  category: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.card,
  },
  categorySelected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  categoryText: { color: COLORS.text, fontWeight: '500' },
  categoryTextSelected: { color: '#FFFFFF', fontWeight: '700' },
});
