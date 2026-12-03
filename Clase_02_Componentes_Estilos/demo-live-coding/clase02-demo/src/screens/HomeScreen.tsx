import { StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

// 📝 NOTA PROFE: Home es una pantalla "esqueleto": hoy solo dibujamos.
// La lista real de tareas llega en la Clase 4 (FlatList) y la navegación en la Clase 5.
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Hola, Ana 👋</Text>
      <Text style={styles.subtitle}>Tenés 3 tareas para hoy</Text>

      <View style={styles.summary}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Pendientes</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>5</Text>
          <Text style={styles.statLabel}>Completadas</Text>
        </View>
      </View>

      <View style={styles.empty}>
        <Text style={styles.emptyText}>Acá va a aparecer tu lista de tareas</Text>
      </View>

      <View style={styles.actions}>
        <PrimaryButton title="Nueva tarea" onPress={() => console.log('Nueva tarea')} />
        <PrimaryButton title="Ver perfil" variant="secondary" onPress={() => console.log('Perfil')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: SPACING.lg - 4, paddingTop: 60 },
  greeting: { fontSize: 26, fontWeight: 'bold', color: COLORS.text },
  subtitle: { fontSize: 15, color: COLORS.textLight, marginTop: SPACING.xs },
  summary: { flexDirection: 'row', gap: SPACING.sm + 4, marginTop: SPACING.lg },
  stat: {
    flex: 1, // 📝 flex: 1 en los dos hijos = se reparten el ancho en partes iguales
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statNumber: { fontSize: 28, fontWeight: 'bold', color: COLORS.primary },
  statLabel: { fontSize: 13, color: COLORS.textLight },
  empty: {
    flex: 1, // 📝 ocupa todo el alto que sobra entre el resumen y los botones
    marginVertical: SPACING.lg,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: { color: COLORS.textLight },
  actions: { gap: SPACING.sm + 4, marginBottom: SPACING.md },
});
