import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

// ✅ SOLUCIÓN EJERCICIO 1
export default function Ej1_FormularioRebelde_Solucion() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleChangeTitle = (text: string) => {
    setTitle(text);
    // ✅ bug 3: setTitle no cambia "title" en ESTE render; se ve en el próximo.
    // Si necesito el valor nuevo ahora, uso el parámetro "text".
    console.log('Título actual:', text);
  };

  const handleSave = () => {
    Alert.alert('Guardado', `${title} — ${description}`);
    setTitle('');
    setDescription('');
  };

  return (
    // ✅ bug 1: KeyboardAvoidingView con behavior (sin behavior no hace nada)
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <Text style={styles.heading}>Formulario arreglado</Text>
      <TextInput
        value={title} // ✅ bug 2: input controlado → el reset sí limpia la pantalla
        onChangeText={handleChangeTitle}
        placeholder="Título"
        style={styles.input}
      />
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Descripción"
        multiline
        style={[styles.input, styles.multiline]}
      />
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg, justifyContent: 'flex-end', backgroundColor: COLORS.background },
  heading: { fontSize: 24, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: 12,
    fontSize: 16,
    marginBottom: SPACING.md,
  },
  multiline: { height: 100, textAlignVertical: 'top' },
  button: { backgroundColor: COLORS.primary, padding: 15, borderRadius: RADIUS.sm, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
});
