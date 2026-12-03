// PASO 1 — Hola mundo nativo
// Objetivo: mostrar que NO hay HTML. View = div, Text = span/p.
// 💥 Demo de error en vivo: sacá el <Text> y dejá el string suelto dentro de la View.
//    RN lanza: "Text strings must be rendered within a <Text> component."
import { Text, View } from 'react-native';

export default function Paso1_HolaMundo() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>¡Hola desde TaskFlow! 👋</Text>
    </View>
  );
}
