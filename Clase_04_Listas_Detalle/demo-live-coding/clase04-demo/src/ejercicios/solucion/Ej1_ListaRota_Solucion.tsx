import { memo, useCallback, useState } from 'react';
import { FlatList, ListRenderItemInfo, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

// ✅ SOLUCIÓN EJERCICIO 1
type Task = { id: string; title: string; completed: boolean };

const INITIAL: Task[] = [
  { id: 'a1', title: 'Leer sobre FlatList', completed: false },
  { id: 'b2', title: 'Hacer la pre-entrega', completed: false },
  { id: 'c3', title: 'Tomar un mate', completed: true },
];

// ✅ bug 3: la fila es un componente con memo → solo se redibuja si SUS props cambian
const Row = memo(function Row({ task, onToggle }: { task: Task; onToggle: (id: string) => void }) {
  console.log('render fila', task.title);
  return (
    <TouchableOpacity style={styles.card} onPress={() => onToggle(task.id)}>
      <Text style={[styles.title, task.completed && styles.done]}>
        {task.completed ? '✅' : '⬜️'} {task.title}
      </Text>
    </TouchableOpacity>
  );
});

export default function Ej1_ListaRota_Solucion() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL);

  // ✅ bug 2: nunca mutar. map crea un array NUEVO y un objeto NUEVO para la tarea que cambia.
  // React compara referencias: setTasks(tasks) con el mismo array = "no cambió nada".
  const toggle = useCallback((id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }, []);

  // ✅ bug 3: renderItem estable (useCallback) en vez de una flecha nueva en cada render
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Task>) => <Row task={item} onToggle={toggle} />,
    [toggle],
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Lista arreglada</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id} // ✅ bug 1: identidad estable (nunca el index)
        renderItem={renderItem}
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
