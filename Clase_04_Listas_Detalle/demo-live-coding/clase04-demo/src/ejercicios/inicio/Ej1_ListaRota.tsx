import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

// 🐛 EJERCICIO 1 — "La Lista Rota" (debugging en vivo)
// Síntomas:
//   1. En la consola aparece un warning sobre "key".
//   2. Tocás una tarea para marcarla y NO pasa nada en pantalla (aunque el console.log dice que cambió).
//   3. Cada vez que algo cambia, se redibujan TODAS las filas (mirá el log "render fila").
// Consigna: 3 minutos solos, después contá en el chat qué falla y cómo lo arreglarías.
type Task = { title: string; completed: boolean }; // 🐛 sin id

const INITIAL: Task[] = [
  { title: 'Leer sobre FlatList', completed: false },
  { title: 'Hacer la pre-entrega', completed: false },
  { title: 'Tomar un mate', completed: true },
];

export default function Ej1_ListaRota() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL);

  const toggle = (index: number) => {
    tasks[index].completed = !tasks[index].completed; // 🐛
    console.log('Ahora vale:', tasks[index].completed);
    setTasks(tasks); // 🐛
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Lista rota</Text>
      <FlatList
        data={tasks}
        // 🐛 sin keyExtractor, FlatList busca item.key o item.id… y no hay ninguno
        renderItem={({ item, index }) => {
          // 🐛 función anónima nueva en cada render
          console.log('render fila', item.title);
          return (
            <TouchableOpacity style={styles.card} onPress={() => toggle(index)}>
              <Text style={[styles.title, item.completed && styles.done]}>
                {item.completed ? '✅' : '⬜️'} {item.title}
              </Text>
            </TouchableOpacity>
          );
        }}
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
