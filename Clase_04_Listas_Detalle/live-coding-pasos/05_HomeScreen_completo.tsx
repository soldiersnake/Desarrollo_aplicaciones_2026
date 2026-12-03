import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { EmptyState } from '../components/EmptyState';
import { TaskItem } from '../components/TaskItem';
import { COLORS, SPACING } from '../constants/theme';
import { Task } from '../constants/types';
import { INITIAL_TASKS } from '../data/tasks';

export default function HomeScreen() {
  // La LISTA vive en el estado de la pantalla
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS); // probá con [] para ver el estado vacío

  // Marcar / desmarcar SIN mutar: array nuevo (map) y objeto nuevo (spread)
  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  // Derivado: cuántas quedan pendientes
  const pending = tasks.filter((t) => !t.completed).length;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Mis tareas</Text>
      <Text style={styles.subheading}>
        {pending === 0 ? 'Todo al día 🎉' : `${pending} pendiente${pending === 1 ? '' : 's'}`}
      </Text>

      <FlatList
        data={tasks} // el array a mostrar
        keyExtractor={(item) => item.id} // la identidad de cada fila
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={toggleTask} onPress={(id) => console.log('abrir', id)} />
        )}
        ListEmptyComponent={<EmptyState />} // se muestra SOLO si data está vacío
        contentContainerStyle={{ flexGrow: 1 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingTop: SPACING.lg * 2, paddingHorizontal: SPACING.lg - 4 },
  heading: { fontSize: 28, fontWeight: 'bold', color: COLORS.text, marginBottom: 2 },
  subheading: { fontSize: 14, color: COLORS.textLight, marginBottom: SPACING.md },
});
