import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

// 🧩 EJERCICIO 2 — "Validaciones en tiempo real" (breakout rooms)
// Consigna:
//   1. Pasá los 3 useState a UN solo estado objeto: { title, description, priority }.
//   2. Actualizá cada campo con spread: setForm({ ...form, title: text }).
//   3. Creá una constante DERIVADA canSave: título con 5+ caracteres y descripción no vacía.
//   4. El botón Guardar se deshabilita (disabled + opacidad) mientras canSave sea false.
//   5. Extra: elegí la prioridad con 3 botones (Baja / Media / Alta).
export default function Ej2_ValidacionTiempoReal() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Media');

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Nueva tarea</Text>
      <TextInput value={title} onChangeText={setTitle} placeholder="Título" style={styles.input} />
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Descripción"
        style={styles.input}
      />
      <Text style={styles.label}>Prioridad: {priority}</Text>
      {/* TODO: botones de prioridad que llamen a setPriority */}
      <TouchableOpacity style={styles.button} onPress={() => console.log({ title, description, priority })}>
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg, justifyContent: 'center', backgroundColor: COLORS.background },
  heading: { fontSize: 24, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
  label: { fontSize: 15, color: COLORS.text, marginBottom: SPACING.sm },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: 12,
    fontSize: 16,
    marginBottom: SPACING.md,
  },
  button: { backgroundColor: COLORS.primary, padding: 15, borderRadius: RADIUS.sm, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
});
