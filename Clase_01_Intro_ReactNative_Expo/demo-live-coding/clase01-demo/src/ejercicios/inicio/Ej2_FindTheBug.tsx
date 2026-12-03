// EJERCICIO 2 — FIND THE BUG 🐛
// Este componente tiene 6 errores típicos de quien viene de React web.
// Encontralos, explicá por qué fallan y corregilos.
import { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function Ej2_FindTheBug() {
  const [likes, setLikes] = useState(0);

  return (
    <View style="background-color: white; flex: 1">
      <View className="header">
        Mis tareas de hoy
      </View>
      <Text style={styles.counter}>Likes: {likes}</Text>
      <Button title="Me gusta" onClick={() => setLikes(likes + 1)} />
      <img src="./logo.png" />
    </View>
  );
}

const styles = StyleSheet.create({
  counter: {
    font-size: 32,
    marginTop: '20px',
  },
});
