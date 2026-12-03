import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

// 🐛 EJERCICIO 1 — "El Formulario Rebelde" (debugging en vivo)
// Síntomas que reportan los usuarios:
//   1. Al abrir el teclado, el campo de descripción (abajo de todo) queda TAPADO.
//   2. Después de "Guardar", el texto sigue en los inputs aunque "se resetea".
//   3. El console.log muestra SIEMPRE la letra anterior ("estado fantasma").
// Consigna: encontrá los 3 bugs y proponé el arreglo en el chat.
export default function Ej1_FormularioRebelde() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleChangeTitle = (text: string) => {
    setTitle(text);
    console.log('Título actual:', title); // 🐛 bug 3
  };

  const handleSave = () => {
    Alert.alert('Guardado', `${title} — ${description}`);
    setTitle('');
    setDescription('');
  };

  return (
    // 🐛 bug 1: View común, nada empuja el contenido cuando aparece el teclado
    <View style={styles.container}>
      <Text style={styles.heading}>Formulario rebelde</Text>
      <TextInput
        // 🐛 bug 2: falta value → el input NO está controlado
        onChangeText={handleChangeTitle}
        placeholder="Título"
        style={styles.input}
      />
      <TextInput
        onChangeText={setDescription}
        placeholder="Descripción"
        multiline
        style={[styles.input, styles.multiline]}
      />
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>
    </View>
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
