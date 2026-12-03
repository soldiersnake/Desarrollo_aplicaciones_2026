import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import ProfileScreen from './src/screens/ProfileScreen';

export default function App() {
  return (
    <>
      <HomeScreen />
      {/* <ProfileScreen /> */}
      <StatusBar style="dark" />
    </>
  );
}
