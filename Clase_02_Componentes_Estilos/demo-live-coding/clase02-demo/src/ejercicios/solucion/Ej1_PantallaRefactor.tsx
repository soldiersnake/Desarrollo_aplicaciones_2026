import { StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING } from '../../constants/theme';
import { TaskCard } from './TaskCard';

// SOLUCIÓN Ej. 1: la pantalla ahora se LEE como una descripción de la interfaz.
export default function Ej1_PantallaRefactor() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis tareas</Text>
      <TaskCard title="Estudiar Flexbox" dueLabel="hoy" status="en-curso" />
      <TaskCard title="Armar ProfileCard" dueLabel="mañana" />
      <TaskCard title="Subir pre-entrega" dueLabel="viernes" status="hecha" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: SPACING.lg - 4, paddingTop: 60 },
  title: { fontSize: 26, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
});
