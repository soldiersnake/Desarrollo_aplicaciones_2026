// SOLUCIÓN EJERCICIO 4 — Esqueleto de app con Flexbox
// Header / contenido / tab bar usando proporciones de flex (no alturas fijas).
import { StyleSheet, Text, View } from 'react-native';

export default function Ej4_LayoutApp() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.headerText}>TaskFlow</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}><Text>Tarea 1</Text></View>
        <View style={styles.card}><Text>Tarea 2</Text></View>
        <View style={styles.card}><Text>Tarea 3</Text></View>
      </View>

      <View style={styles.tabBar}>
        <Text>🏠 Inicio</Text>
        <Text>➕ Nueva</Text>
        <Text>👤 Perfil</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flex: 1, backgroundColor: '#4F46E5', justifyContent: 'flex-end', padding: 16 },
  headerText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  content: { flex: 6, padding: 16, gap: 12 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 10, borderWidth: 1, borderColor: '#E2E8F0' },
  tabBar: {
    flex: 1,
    flexDirection: 'row',           // los 3 ítems en fila
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    backgroundColor: '#fff',
  },
});
