// PASO 3 — Mi primer contador (implementación de referencia del temario)
// Objetivo: useState funciona IGUAL que en React web. Lo que cambia: onPress en vez de onClick.
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Paso3_Contador() {
  const [count, setCount] = useState(0);

  const increment = () => {
    console.log('Incrementar → valor actual:', count); // aparece en la terminal y en DevTools
    setCount(count + 1);
  };
  const reset = () => {
    console.log('Reiniciar contador');
    setCount(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>¡Hola desde TaskFlow!</Text>

      <View style={styles.counterContainer}>
        <Text style={styles.label}>Contador actual:</Text>
        <Text style={styles.counterValue}>{count}</Text>
      </View>

      <View style={styles.buttonContainer}>
        {/* En móvil usamos onPress en lugar de onClick */}
        <Button title="Incrementar" onPress={increment} color="#2196F3" />
        <View style={styles.spacer} />
        <Button title="Reiniciar" onPress={reset} color="#F44336" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', padding: 20 },
  greeting: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, color: '#333' },
  counterContainer: { alignItems: 'center', marginBottom: 40 },
  label: { fontSize: 18, color: '#666' },
  counterValue: { fontSize: 60, fontWeight: 'bold', color: '#2196F3' },
  buttonContainer: { width: '100%', paddingHorizontal: 50 },
  spacer: { height: 15 }, // en RN no hay márgenes colapsables
});
