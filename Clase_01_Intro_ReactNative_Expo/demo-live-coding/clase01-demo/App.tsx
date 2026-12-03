import { StatusBar } from 'expo-status-bar';

// ── Pasos del live coding ─────────────────────────────
import Paso1_HolaMundo from './src/pasos/Paso1_HolaMundo';
import Paso2_Flexbox from './src/pasos/Paso2_Flexbox';
import Paso3_Contador from './src/pasos/Paso3_Contador';
import Paso4_ContadorPro from './src/pasos/Paso4_ContadorPro';
// ── Soluciones de ejercicios ──────────────────────────
import Ej1_TarjetaNativa from './src/ejercicios/solucion/Ej1_TarjetaNativa';
import Ej2_FindTheBug_Solucion from './src/ejercicios/solucion/Ej2_FindTheBug_Solucion';
import Ej3_ContadorLimites from './src/ejercicios/solucion/Ej3_ContadorLimites';
import Ej4_LayoutApp from './src/ejercicios/solucion/Ej4_LayoutApp';

const PANTALLAS = {
  paso1: Paso1_HolaMundo,
  paso2: Paso2_Flexbox,
  paso3: Paso3_Contador,
  paso4: Paso4_ContadorPro,
  ej1: Ej1_TarjetaNativa,
  ej2: Ej2_FindTheBug_Solucion,
  ej3: Ej3_ContadorLimites,
  ej4: Ej4_LayoutApp,
};

// 👇 Cambiá esta clave en vivo y guardá: Fast Refresh muestra la pantalla al instante.
const ACTIVA: keyof typeof PANTALLAS = 'paso1';

export default function App() {
  const Pantalla = PANTALLAS[ACTIVA];
  return (
    <>
      <Pantalla />
      <StatusBar style="auto" />
    </>
  );
}
