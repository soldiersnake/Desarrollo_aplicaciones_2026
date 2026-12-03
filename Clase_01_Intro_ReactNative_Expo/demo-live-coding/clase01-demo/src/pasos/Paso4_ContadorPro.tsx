// PASO 4 — Contador "pro" con Pressable
// Objetivo: <Button> es limitado (casi no se puede estilar y se ve distinto en iOS/Android).
// <Pressable> nos da control total y feedback visual con la función ({ pressed }).
// Extra: estilos condicionales combinando arrays de estilos.
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type ActionButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'danger' | 'ghost';
  disabled?: boolean;
};

function ActionButton({ title, onPress, variant = 'primary', disabled = false }: ActionButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        variant === 'danger' && styles.buttonDanger,
        variant === 'ghost' && styles.buttonGhost,
        pressed && styles.buttonPressed,
        disabled && styles.buttonDisabled,
      ]}
    >
      <Text style={[styles.buttonText, variant === 'ghost' && styles.buttonTextGhost]}>{title}</Text>
    </Pressable>
  );
}

export default function Paso4_ContadorPro() {
  const [count, setCount] = useState(0);
  const isHigh = count >= 10;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tareas completadas</Text>
      <Text style={[styles.counter, isHigh && styles.counterHigh]}>{count}</Text>
      {isHigh && <Text style={styles.hint}>🔥 ¡Racha productiva!</Text>}

      <View style={styles.row}>
        <ActionButton title="−" variant="ghost" onPress={() => setCount((c) => c - 1)} disabled={count === 0} />
        <ActionButton title="+1" onPress={() => setCount((c) => c + 1)} />
      </View>
      <ActionButton title="Reiniciar" variant="danger" onPress={() => setCount(0)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EEF2FF', padding: 24 },
  title: { fontSize: 20, color: '#1E1B4B', fontWeight: '600' },
  counter: { fontSize: 96, fontWeight: 'bold', color: '#4F46E5', marginVertical: 8 },
  counterHigh: { color: '#16A34A' },
  hint: { fontSize: 16, marginBottom: 16, color: '#16A34A' },
  row: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  button: { backgroundColor: '#4F46E5', paddingVertical: 14, paddingHorizontal: 28, borderRadius: 12, minWidth: 96, alignItems: 'center' },
  buttonDanger: { backgroundColor: '#EF4444' },
  buttonGhost: { backgroundColor: 'transparent', borderWidth: 2, borderColor: '#4F46E5' },
  buttonPressed: { opacity: 0.7, transform: [{ scale: 0.97 }] },
  buttonDisabled: { opacity: 0.35 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  buttonTextGhost: { color: '#4F46E5' },
});
