// SOLUCIÓN EJERCICIO 3 — Contador con reglas de negocio
// - Rango 0..10 · botones se deshabilitan en los límites
// - Selector de "paso" (1 o 5) · color según el valor
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const MIN = 0;
const MAX = 10;

export default function Ej3_ContadorLimites() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const add = () => setCount((c) => Math.min(c + step, MAX));
  const sub = () => setCount((c) => Math.max(c - step, MIN));

  const color = count === MAX ? '#DC2626' : count >= MAX / 2 ? '#F59E0B' : '#16A34A';

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tareas en curso (máx. {MAX})</Text>
      <Text style={[styles.value, { color }]}>{count}</Text>
      {count === MAX && <Text style={styles.warning}>Llegaste al límite</Text>}

      <View style={styles.row}>
        <Pressable style={[styles.btn, count === MIN && styles.disabled]} disabled={count === MIN} onPress={sub}>
          <Text style={styles.btnText}>−{step}</Text>
        </Pressable>
        <Pressable style={[styles.btn, count === MAX && styles.disabled]} disabled={count === MAX} onPress={add}>
          <Text style={styles.btnText}>+{step}</Text>
        </Pressable>
      </View>

      <View style={styles.row}>
        {[1, 5].map((s) => (
          <Pressable key={s} onPress={() => setStep(s)} style={[styles.chip, step === s && styles.chipActive]}>
            <Text style={step === s ? styles.chipTextActive : null}>Paso {s}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  label: { fontSize: 18, color: '#475569' },
  value: { fontSize: 88, fontWeight: 'bold' },
  warning: { color: '#DC2626', marginBottom: 8 },
  row: { flexDirection: 'row', gap: 12, marginTop: 16 },
  btn: { backgroundColor: '#4F46E5', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 10 },
  disabled: { opacity: 0.35 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  chip: { borderWidth: 1, borderColor: '#CBD5E1', paddingVertical: 6, paddingHorizontal: 14, borderRadius: 999 },
  chipActive: { backgroundColor: '#1E1B4B', borderColor: '#1E1B4B' },
  chipTextActive: { color: '#fff' },
});
