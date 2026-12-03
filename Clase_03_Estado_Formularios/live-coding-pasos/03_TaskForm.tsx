import { useState } from 'react';
import { KeyboardAvoidingView, StyleSheet, Text, TextInput } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export function TaskForm() {
  const [title, setTitle] = useState(''); // memoria del campo

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <Text style={styles.heading}>Nueva tarea</Text>

      <Text style={styles.label}>Título</Text>
      <TextInput
        value={title} // lo que se ve = el estado
        onChangeText={setTitle} // lo que se escribe actualiza el estado
        placeholder="Ej: Estudiar useState"
        style={styles.input}
      />
      <Text>Escribiste: {title}</Text>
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
});
