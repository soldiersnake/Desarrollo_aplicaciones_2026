// EJERCICIO 1 · Refactor: de "pantalla spaghetti" a componentes
// Esta pantalla FUNCIONA, pero repite tres veces el mismo bloque de tarjeta con estilos inline.
// Consigna: extraé un componente TaskCard reutilizable (props + StyleSheet) y usalo 3 veces.
import { Text, View } from 'react-native';

export default function Ej1_PantallaSpaghetti() {
  return (
    <View style={{ flex: 1, backgroundColor: '#F5F5F5', padding: 20, paddingTop: 60 }}>
      <Text style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 16 }}>Mis tareas</Text>

      <View style={{ backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#E5E7EB' }}>
        <Text style={{ fontSize: 17, fontWeight: '600' }}>Estudiar Flexbox</Text>
        <Text style={{ fontSize: 13, color: 'gray', marginTop: 4 }}>Vence: hoy</Text>
      </View>

      <View style={{ backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#E5E7EB' }}>
        <Text style={{ fontSize: 17, fontWeight: '600' }}>Armar ProfileCard</Text>
        <Text style={{ fontSize: 13, color: 'gray', marginTop: 4 }}>Vence: mañana</Text>
      </View>

      <View style={{ backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 14, borderWidth: 1, borderColor: '#E4E7EB' }}>
        <Text style={{ fontSize: 17, fontWeight: '600' }}>Subir pre-entrega</Text>
        <Text style={{ fontSize: 13, color: 'grey', marginTop: 4 }}>Vence: viernes</Text>
      </View>
    </View>
  );
}
// 🕵️ ¿Notaste que la 3ª tarjeta tiene marginBottom 14 y otro borderColor? Así nacen las inconsistencias.
