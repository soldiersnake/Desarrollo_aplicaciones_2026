import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { TaskItem } from '../components/TaskItem';
import { COLORS, SPACING } from '../constants/theme';
import { Task } from '../constants/types';
import { INITIAL_TASKS } from '../data/tasks';

export default function HomeScreen() {
  // La LISTA vive en el estado de la pantalla
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  // Marcar / desmarcar SIN mutar: array nuevo (map) y objeto nuevo (spread)
  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Mis tareas</Text>

      <FlatList
        data={tasks} // el array a mostrar
        keyExtractor={(item) => item.id} // la identidad de cada fila
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={toggleTask} onPress={(id) => console.log('abrir', id)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingTop: SPACING.lg * 2, paddingHorizontal: SPACING.lg - 4 },
  heading: { fontSize: 28, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
});
