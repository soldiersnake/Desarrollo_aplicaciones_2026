import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

// ✅ SOLUCIÓN EJERCICIO 2
type Priority = 'Baja' | 'Media' | 'Alta';

type FormState = {
  title: string;
  description: string;
  priority: Priority;
};

const INITIAL_FORM: FormState = { title: '', description: '', priority: 'Media' };
const PRIORITIES: Priority[] = ['Baja', 'Media', 'Alta'];

export default function Ej2_ValidacionTiempoReal_Solucion() {
  // ✅ un único estado objeto
  const [form, setForm] = useState<FormState>(INITIAL_FORM);

  // ✅ spread: copio TODO lo que había y piso solo el campo que cambia.
  // Sin el spread, setForm({ title: text }) borra description y priority.
  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  // ✅ estado derivado: se recalcula en cada render, no es un useState
  const canSave = form.title.trim().length >= 5 && form.description.trim().length > 0;

  const handleSave = () => {
    console.log('Tarea:', form);
    setForm(INITIAL_FORM);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Nueva tarea</Text>
      <TextInput
        value={form.title}
        onChangeText={(text) => updateField('title', text)}
        placeholder="Título (mín. 5)"
        style={styles.input}
      />
      <Text style={styles.counter}>{form.title.trim().length}/5</Text>
      <TextInput
        value={form.description}
        onChangeText={(text) => updateField('description', text)}
        placeholder="Descripción"
        style={styles.input}
      />
      <Text style={styles.label}>Prioridad</Text>
      <View style={styles.row}>
        {PRIORITIES.map((p) => (
          <TouchableOpacity
            key={p}
            onPress={() => updateField('priority', p)}
            style={[styles.chip, form.priority === p && styles.chipSelected]}
          >
            <Text style={[styles.chipText, form.priority === p && styles.chipTextSelected]}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity
        style={[styles.button, !canSave && styles.buttonDisabled]}
        onPress={handleSave}
        disabled={!canSave} // ✅ deshabilitado mientras el form no sea válido
      >
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg, justifyContent: 'center', backgroundColor: COLORS.background },
  heading: { fontSize: 24, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
  label: { fontSize: 15, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.sm },
  counter: { color: COLORS.textLight, fontSize: 12, textAlign: 'right', marginTop: -12, marginBottom: SPACING.sm },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: 12,
    fontSize: 16,
    marginBottom: SPACING.md,
  },
  row: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.lg },
  chip: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: RADIUS.pill,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  chipSelected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { color: COLORS.text },
  chipTextSelected: { color: '#FFFFFF', fontWeight: 'bold' },
  button: { backgroundColor: COLORS.primary, padding: 15, borderRadius: RADIUS.sm, alignItems: 'center' },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
});
