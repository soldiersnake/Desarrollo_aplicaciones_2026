import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';
import { Task } from '../constants/types';
import { INITIAL_TASKS } from '../data/tasks';

export default function HomeScreen() {
  // La LISTA vive en el estado de la pantalla
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Mis tareas</Text>

      <FlatList
        data={tasks} // el array a mostrar
        keyExtractor={(item) => item.id} // la identidad de cada fila
        renderItem={({ item }) => ( // cómo se dibuja UNA fila
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.category}>{item.category}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingTop: SPACING.lg * 2, paddingHorizontal: SPACING.lg - 4 },
  heading: { fontSize: 28, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
  card: {
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: 16,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  category: { fontSize: 13, color: COLORS.textLight, marginTop: 2 },
});
