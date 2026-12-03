// SOLUCIÓN EJERCICIO 1 — Traducción web → native
// div → View · h2/p/span → Text · className → style · onClick → onPress · button → Pressable
// box-shadow → shadow* (iOS) + elevation (Android)
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Ej1_TarjetaNativa() {
  const [done, setDone] = useState(false);

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>Estudiar React Native</Text>
        <Text style={styles.desc}>Leer la unidad 1 y armar el entorno con Expo.</Text>
        <View style={[styles.badge, done && styles.badgeDone]}>
          <Text>{done ? 'Completada' : 'Pendiente'}</Text>
        </View>
        <Pressable style={styles.button} onPress={() => setDone(!done)}>
          <Text style={styles.buttonText}>{done ? 'Marcar pendiente' : 'Marcar completada'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F1F5F9' },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    width: '85%',
    // Sombra: iOS usa shadow*, Android usa elevation
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  desc: { color: '#555', marginBottom: 12 },
  // "display: inline-block" no existe: alignSelf evita que el badge se estire a todo el ancho
  badge: { alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, backgroundColor: '#FDE68A' },
  badgeDone: { backgroundColor: '#BBF7D0' },
  button: { marginTop: 16, backgroundColor: '#4F46E5', padding: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' },
});
