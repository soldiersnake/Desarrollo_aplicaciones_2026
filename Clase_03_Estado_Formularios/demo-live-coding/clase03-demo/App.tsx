import { StatusBar } from 'expo-status-bar';
import AddTaskScreen from './src/screens/AddTaskScreen';
import HomeScreen from './src/screens/HomeScreen';
import Ej1_FormularioRebelde from './src/ejercicios/inicio/Ej1_FormularioRebelde';
import Ej1_FormularioRebelde_Solucion from './src/ejercicios/solucion/Ej1_FormularioRebelde_Solucion';
import Ej2_ValidacionTiempoReal from './src/ejercicios/inicio/Ej2_ValidacionTiempoReal';
import Ej2_ValidacionTiempoReal_Solucion from './src/ejercicios/solucion/Ej2_ValidacionTiempoReal_Solucion';
import Ej3_PasswordToggle from './src/ejercicios/solucion/Ej3_PasswordToggle';

// 📝 NOTA PROFE: seguimos sin navegación (llega en la Clase 5): App.tsx elige la pantalla.
// Cambiá ACTIVA y guardá → Fast Refresh muestra la otra.
const PANTALLAS = {
  addTask: AddTaskScreen, // ← el live coding de hoy
  home: HomeScreen, // lo de la clase pasada
  ej1: Ej1_FormularioRebelde,
  ej1Solucion: Ej1_FormularioRebelde_Solucion,
  ej2: Ej2_ValidacionTiempoReal,
  ej2Solucion: Ej2_ValidacionTiempoReal_Solucion,
  ej3: Ej3_PasswordToggle,
};

const ACTIVA: keyof typeof PANTALLAS = 'addTask';

export default function App() {
  const Pantalla = PANTALLAS[ACTIVA];
  return (
    <>
      <Pantalla />
      <StatusBar style="dark" />
    </>
  );
}
