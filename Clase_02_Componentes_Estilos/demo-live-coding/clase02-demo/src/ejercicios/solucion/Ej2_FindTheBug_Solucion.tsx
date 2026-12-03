// SOLUCIÓN Ej. 2 · los 5 bugs:
// 1. <Image> remota sin width/height → no se ve.
// 2. Nombre "hardcodeado" ("Ana Gómez") → ignora la prop name: la card no es reutilizable.
// 3. color en el View (info) → los Text NO heredan estilos de un View.
// 4. Orden del array: [variante, base] → badge pisa el color (gana el último). Va [base, variante].
// 5. Badge sin alignSelf: 'flex-start' → se estira a todo el ancho.
import { Image, StyleSheet, Text, View } from 'react-native';

type Props = { name: string; role: string; image: string; isActive?: boolean };

export function FixedCard({ name, role, image, isActive = true }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>{role}</Text>
        <View style={[styles.badge, isActive ? styles.active : styles.inactive]}>
          <Text>{isActive ? 'Activo' : 'Inactivo'}</Text>
        </View>
      </View>
    </View>
  );
}

export default function Ej2_FindTheBug_Solucion() {
  return (
    <View style={styles.screen}>
      <FixedCard name="Lucía Fernández" role="Product Manager" image="https://i.pravatar.cc/150?img=32" />
      <FixedCard name="Carlos Ruiz" role="Diseñador UI" image="https://i.pravatar.cc/150?img=12" isActive={false} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F5F5', padding: 20, paddingTop: 60, gap: 12 },
  card: { flexDirection: 'row', padding: 16, backgroundColor: 'white', borderRadius: 16, alignItems: 'center' },
  avatar: { width: 64, height: 64, borderRadius: 32 },
  info: { marginLeft: 16, flex: 1 },
  name: { fontSize: 18, fontWeight: 'bold' },
  role: { color: 'gray' },
  badge: { alignSelf: 'flex-start', marginTop: 8, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: 'lightgray' },
  active: { backgroundColor: 'lightgreen' },
  inactive: { backgroundColor: 'pink' },
});
