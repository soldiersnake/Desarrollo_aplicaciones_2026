// EJERCICIO 2 · #FindTheBug 🐛 — esta tarjeta compila, pero tiene 5 problemas.
// Pista: ninguno tira error en rojo. Se ven (o NO se ven) en la pantalla.
import { Image, StyleSheet, Text, View } from 'react-native';

type Props = { name: string; role: string; image: string; isActive?: boolean };

export function BuggyCard({ name, role, image, isActive = true }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} />
      <View style={styles.info}>
        <Text style={styles.name}>Ana Gómez</Text>
        <Text>{role}</Text>
        <View style={[isActive ? styles.active : styles.inactive, styles.badge]}>
          <Text>{isActive ? 'Activo' : 'Inactivo'}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', padding: 16, backgroundColor: 'white', borderRadius: 16 },
  info: { marginLeft: 16, color: 'gray' },
  name: { fontSize: 18, fontWeight: 'bold' },
  badge: { marginTop: 8, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: 'lightgray' },
  active: { backgroundColor: 'lightgreen' },
  inactive: { backgroundColor: 'pink' },
});
