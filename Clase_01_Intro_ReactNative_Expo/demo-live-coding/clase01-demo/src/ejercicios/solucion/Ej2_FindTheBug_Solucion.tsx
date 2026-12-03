// SOLUCIÓN EJERCICIO 2 — los 6 bugs:
// 1. style como string CSS  → en RN los estilos son OBJETOS (camelCase).
// 2. className              → no existe; se usa style.
// 3. Texto suelto en View   → todo texto debe ir dentro de <Text>.
// 4. onClick                → en mobile es onPress.
// 5. <img>                  → no hay HTML; se usa <Image source={require(...)} />.
// 6. font-size / '20px'     → claves camelCase (fontSize) y números sin unidad (20).
import { useState } from 'react';
import { Button, Image, StyleSheet, Text, View } from 'react-native';

export default function Ej2_FindTheBug_Solucion() {
  const [likes, setLikes] = useState(0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Mis tareas de hoy</Text>
      </View>
      <Text style={styles.counter}>Likes: {likes}</Text>
      <Button title="Me gusta" onPress={() => setLikes(likes + 1)} />
      <Image source={require('../../../assets/icon.png')} style={styles.logo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: 'white', flex: 1, alignItems: 'center', paddingTop: 80 },
  header: { padding: 16 },
  headerText: { fontSize: 22, fontWeight: 'bold' },
  counter: { fontSize: 32, marginTop: 20, marginBottom: 12 },
  logo: { width: 96, height: 96, marginTop: 24 }, // las imágenes necesitan tamaño explícito
});
