// PASO 2 — Flexbox en mobile
// Objetivo: el eje principal por defecto es COLUMN (al revés que en la web).
// En vivo: cambiá flexDirection a 'row' y jugá con justifyContent / alignItems.
// Sin unidades: 80 = 80 puntos lógicos (no "80px").
import { StyleSheet, Text, View } from 'react-native';

export default function Paso2_Flexbox() {
  return (
    <View style={styles.container}>
      <View style={[styles.box, { backgroundColor: '#4F46E5' }]}><Text style={styles.label}>1</Text></View>
      <View style={[styles.box, { backgroundColor: '#22C55E' }]}><Text style={styles.label}>2</Text></View>
      <View style={[styles.box, { backgroundColor: '#F97316' }]}><Text style={styles.label}>3</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // flexDirection: 'row',        // 👈 descomentar en vivo
    justifyContent: 'space-evenly', // eje principal
    alignItems: 'center',           // eje cruzado
    backgroundColor: '#F8FAFC',
  },
  box: {
    width: 80,
    height: 80,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
});
