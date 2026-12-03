import { StatusBar } from 'expo-status-bar';
import WelcomeScreen from './src/screens/WelcomeScreen';

// App.tsx queda limpio: solo decide QUÉ se renderiza.
// En el Módulo 5 acá vivirá el NavigationContainer.
export default function App() {
  return (
    <>
      <WelcomeScreen />
      <StatusBar style="dark" />
    </>
  );
}
