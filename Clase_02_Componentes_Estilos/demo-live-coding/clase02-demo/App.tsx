import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import Ej1_PantallaSpaghetti from './src/ejercicios/inicio/Ej1_PantallaSpaghetti';
import Ej1_PantallaRefactor from './src/ejercicios/solucion/Ej1_PantallaRefactor';
import Ej2_FindTheBug_Solucion from './src/ejercicios/solucion/Ej2_FindTheBug_Solucion';

// 📝 NOTA PROFE: mientras no tengamos navegación (Clase 5), App.tsx decide qué pantalla se ve.
// Cambiá ACTIVA y guardá: Fast Refresh muestra la otra pantalla al instante.
const PANTALLAS = {
  profile: ProfileScreen,
  home: HomeScreen,
  ej1: Ej1_PantallaSpaghetti,
  ej1Solucion: Ej1_PantallaRefactor,
  ej2Solucion: Ej2_FindTheBug_Solucion,
};

const ACTIVA: keyof typeof PANTALLAS = 'profile';

export default function App() {
  const Pantalla = PANTALLAS[ACTIVA];
  return (
    <>
      <Pantalla />
      <StatusBar style="dark" />
    </>
  );
}
