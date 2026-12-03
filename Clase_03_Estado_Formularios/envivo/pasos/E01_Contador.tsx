import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, SPACING } from '../theme';

// EJEMPLO 1 · useState con un NÚMERO
export default function E01_Contador() {
  // [valor, función para cambiarlo] = useState(valor inicial)
  // TS infiere el tipo: count es number
  const [count, setCount] = useState(0);

  // ❌ Si sumo 3 veces así, solo suma 1: las 3 líneas leen el MISMO count (foto vieja)
  const sumarTresMal = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  // ✅ Con la forma de función, cada llamada recibe el valor más nuevo (prev)
  const sumarTresBien = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.number}>{count}</Text>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={() => setCount(count - 1)}>
          <Text style={styles.buttonText}>−1</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setCount(0)}>
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setCount(count + 1)}>
          <Text style={styles.buttonText}>+1</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={[styles.button, styles.bad]} onPress={sumarTresMal}>
          <Text style={styles.buttonText}>+3 ❌</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.good]} onPress={sumarTresBien}>
          <Text style={styles.buttonText}>+3 ✅</Text>
        </TouchableOpacity>
      </View>

      {/* Estado DERIVADO: no es un useState, se calcula con count */}
      <Text style={styles.hint}>{count % 2 === 0 ? 'Es par' : 'Es impar'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: SPACING.md },
  number: { fontSize: 72, fontWeight: 'bold', color: COLORS.text },
  row: { flexDirection: 'row', gap: SPACING.sm },
  button: { backgroundColor: COLORS.primary, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  bad: { backgroundColor: COLORS.error },
  good: { backgroundColor: COLORS.success },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  hint: { color: COLORS.muted, fontSize: 16 },
});
