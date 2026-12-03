import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { EmptyState } from '../components/EmptyState';
import { TaskDetail } from '../components/TaskDetail';
import { TaskItem } from '../components/TaskItem';
import { COLORS, SPACING } from '../constants/theme';
import { Task } from '../constants/types';
import { INITIAL_TASKS } from '../data/tasks';

export default function HomeScreen() {
  // La LISTA vive en el estado de la pantalla
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS); // probá con [] para ver el estado vacío
  const [selectedId, setSelectedId] = useState<string | null>(null); // null = estamos en la lista

  // Marcar / desmarcar SIN mutar: array nuevo (map) y objeto nuevo (spread)
  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setSelectedId(null); // volvemos a la lista
  };

  // Derivados: la tarea elegida (siempre la versión actual) y cuántas quedan pendientes
  const selectedTask = tasks.find((t) => t.id === selectedId) ?? null;
  const pending = tasks.filter((t) => !t.completed).length;

  // "Navegación simulada": si hay tarea elegida, mostramos SOLO el detalle
  if (selectedTask) {
    return (
      <TaskDetail
        task={selectedTask}
        onBack={() => setSelectedId(null)}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    );
  }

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
          <TaskItem task={item} onToggle={toggleTask} onPress={setSelectedId} />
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
