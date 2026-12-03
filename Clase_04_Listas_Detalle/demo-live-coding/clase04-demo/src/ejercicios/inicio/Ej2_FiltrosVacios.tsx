import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

// 🧩 EJERCICIO 2 — Filtros + estados vacíos con contexto (breakouts)
// Consigna:
//   1. Agregá 3 botones de filtro: Todas / Pendientes / Completadas (un useState<Filter>).
//   2. La lista que se muestra es DERIVADA: no hagas un segundo useState con la lista filtrada.
//   3. Usá ListEmptyComponent con un mensaje distinto según el filtro
//      (ej. "¡Nada pendiente! 🎉" vs. "Todavía no completaste ninguna").
//   4. Extra: un botón "Borrar completadas" (filter) y mirá qué estado vacío aparece.
type Task = { id: string; title: string; completed: boolean };
type Filter = 'all' | 'pending' | 'done';

const INITIAL: Task[] = [
  { id: '1', title: 'Configurar Expo', completed: true },
  { id: '2', title: 'Practicar FlatList', completed: false },
  { id: '3', title: 'Estado vacío creativo', completed: false },
];

export default function Ej2_FiltrosVacios() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL);

  const toggle = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Filtros</Text>
      {/* TODO: botones de filtro */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => toggle(item.id)}>
            <Text style={[styles.title, item.completed && styles.done]}>{item.title}</Text>
          </TouchableOpacity>
        )}
        // TODO: ListEmptyComponent
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg, paddingTop: SPACING.lg * 2, backgroundColor: COLORS.background },
  heading: { fontSize: 26, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
  card: { backgroundColor: COLORS.card, padding: SPACING.md, borderRadius: RADIUS.sm, marginBottom: SPACING.sm },
  title: { fontSize: 16, color: COLORS.text },
  done: { textDecorationLine: 'line-through', color: COLORS.textLight },
});
