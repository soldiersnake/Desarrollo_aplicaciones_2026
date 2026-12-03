import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import Ej1_ListaRota from './src/ejercicios/inicio/Ej1_ListaRota';
import Ej1_ListaRota_Solucion from './src/ejercicios/solucion/Ej1_ListaRota_Solucion';
import Ej2_FiltrosVacios from './src/ejercicios/inicio/Ej2_FiltrosVacios';
import Ej2_FiltrosVacios_Solucion from './src/ejercicios/solucion/Ej2_FiltrosVacios_Solucion';
import Ej3_IdVsObjeto from './src/ejercicios/inicio/Ej3_IdVsObjeto';
import Ej3_IdVsObjeto_Solucion from './src/ejercicios/solucion/Ej3_IdVsObjeto_Solucion';

// 📝 NOTA PROFE: la navegación real llega en la Clase 5. Cambiá ACTIVA y guardá.
const PANTALLAS = {
  home: HomeScreen, // ← el live coding de hoy (lista + detalle + form)
  ej1: Ej1_ListaRota,
  ej1Solucion: Ej1_ListaRota_Solucion,
  ej2: Ej2_FiltrosVacios,
  ej2Solucion: Ej2_FiltrosVacios_Solucion,
  ej3: Ej3_IdVsObjeto,
  ej3Solucion: Ej3_IdVsObjeto_Solucion,
};

const ACTIVA: keyof typeof PANTALLAS = 'home';

export default function App() {
  const Pantalla = PANTALLAS[ACTIVA];
  return (
    <>
      <Pantalla />
      <StatusBar style="dark" />
    </>
  );
}
