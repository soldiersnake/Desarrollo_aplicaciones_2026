import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { EmptyState } from '../../components/EmptyState';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

// ✅ SOLUCIÓN EJERCICIO 2
type Task = { id: string; title: string; completed: boolean };
type Filter = 'all' | 'pending' | 'done';

const INITIAL: Task[] = [
  { id: '1', title: 'Configurar Expo', completed: true },
  { id: '2', title: 'Practicar FlatList', completed: false },
  { id: '3', title: 'Estado vacío creativo', completed: false },
];

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Todas' },
  { key: 'pending', label: 'Pendientes' },
  { key: 'done', label: 'Completadas' },
];

// Un mensaje vacío distinto para cada filtro
const EMPTY: Record<Filter, { title: string; message: string }> = {
  all: { title: 'No hay tareas', message: 'Creá la primera para empezar.' },
  pending: { title: '¡Nada pendiente! 🎉', message: 'Te ganaste un mate.' },
  done: { title: 'Todavía no completaste ninguna', message: 'Tocá una tarea para marcarla.' },
};

export default function Ej2_FiltrosVacios_Solucion() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL);
  const [filter, setFilter] = useState<Filter>('all');

  // ✅ DERIVADO: la lista filtrada se calcula, no se guarda
  const visible = tasks.filter((t) =>
    filter === 'all' ? true : filter === 'pending' ? !t.completed : t.completed,
  );

  const toggle = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const clearDone = () => setTasks((prev) => prev.filter((t) => !t.completed));

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Filtros</Text>
      <View style={styles.filters}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f.key}
            onPress={() => setFilter(f.key)}
            style={[styles.chip, filter === f.key && styles.chipActive]}
          >
            <Text style={[styles.chipText, filter === f.key && styles.chipTextActive]}>{f.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => toggle(item.id)}>
            <Text style={[styles.title, item.completed && styles.done]}>
              {item.completed ? '✅' : '⬜️'} {item.title}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<EmptyState {...EMPTY[filter]} />}
      />

      <TouchableOpacity onPress={clearDone} style={styles.clear}>
        <Text style={styles.clearText}>Borrar completadas</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg, paddingTop: SPACING.lg * 2, backgroundColor: COLORS.background },
  heading: { fontSize: 26, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
  filters: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.md },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: RADIUS.pill, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { color: COLORS.text, fontWeight: '600' },
  chipTextActive: { color: '#FFFFFF' },
  card: { backgroundColor: COLORS.card, padding: SPACING.md, borderRadius: RADIUS.sm, marginBottom: SPACING.sm },
  title: { fontSize: 16, color: COLORS.text },
  done: { textDecorationLine: 'line-through', color: COLORS.textLight },
  clear: { alignItems: 'center', padding: SPACING.md },
  clearText: { color: COLORS.dangerText, fontWeight: '600' },
});
