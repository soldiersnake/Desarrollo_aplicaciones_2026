import { Alert, Platform } from 'react-native';

// 📝 NOTA PROFE: Alert.alert es un diálogo NATIVO (iOS / Android).
// En web no hace nada, así que en el navegador usamos window.alert.
// Así los alumnos que miran desde la web también ven las alertas.
export function showAlert(title: string, message: string) {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
}
