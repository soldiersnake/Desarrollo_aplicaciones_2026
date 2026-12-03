import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

// ✅ SOLUCIÓN EJERCICIO 3: guardamos el ID y DERIVAMOS la tarea desde la lista.
// La lista es la única fuente de verdad: el detalle siempre muestra la versión actual.
type Task = { id: string; title: string; completed: boolean };

const INITIAL: Task[] = [
  { id: '1', title: 'Llamar al dentista', completed: false },
  { id: '2', title: 'Pagar el alquiler', completed: false },
];

export default function Ej3_IdVsObjeto_Solucion() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL);
  const [selectedId, setSelectedId] = useState<string | null>(null); // ✅ solo el id
  const selected = tasks.find((t) => t.id === selectedId) ?? null; // ✅ derivado: siempre actual

  const toggle = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));

  if (selected) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>{selected.title}</Text>
        <Text style={styles.status}>{selected.completed ? '✅ Completada' : '⏳ Pendiente'}</Text>
        <TouchableOpacity style={styles.button} onPress={() => toggle(selected.id)}>
          <Text style={styles.buttonText}>Marcar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setSelectedId(null)}>
          <Text style={styles.back}>‹ Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Objeto vs. ID</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => setSelectedId(item.id)}>
            <Text style={styles.title}>{item.completed ? '✅' : '⬜️'} {item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg, paddingTop: SPACING.lg * 2, backgroundColor: COLORS.background },
  heading: { fontSize: 26, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
  status: { fontSize: 18, color: COLORS.text, marginBottom: SPACING.lg },
  card: { backgroundColor: COLORS.card, padding: SPACING.md, borderRadius: RADIUS.sm, marginBottom: SPACING.sm },
  title: { fontSize: 16, color: COLORS.text },
  button: { backgroundColor: COLORS.primary, padding: 15, borderRadius: RADIUS.sm, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold' },
  back: { color: COLORS.primary, fontSize: 17, fontWeight: '600', marginTop: SPACING.md, textAlign: 'center' },
});
