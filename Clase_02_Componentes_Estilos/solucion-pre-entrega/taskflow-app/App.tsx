import { StatusBar } from 'expo-status-bar';
import ProfileScreen from './src/screens/ProfileScreen';

// Por ahora App.tsx muestra ProfileScreen. En el Módulo 5 acá vive la navegación.
export default function App() {
  return (
    <>
      <ProfileScreen />
      <StatusBar style="dark" />
    </>
  );
}
