import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

// ⭐ EJERCICIO 3 (extra) — Mostrar / ocultar contraseña
// Un booleano en el estado decide secureTextEntry y el texto del botón.
export default function Ej3_PasswordToggle() {
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);

  const isLongEnough = password.length >= 8; // derivado

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Contraseña</Text>
      <View style={styles.row}>
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!visible}
          autoCapitalize="none"
          placeholder="Mínimo 8 caracteres"
          style={styles.input}
        />
        <TouchableOpacity onPress={() => setVisible((v) => !v)} style={styles.toggle}>
          <Text style={styles.toggleText}>{visible ? 'Ocultar' : 'Mostrar'}</Text>
        </TouchableOpacity>
      </View>
      <Text style={{ color: isLongEnough ? COLORS.successText : COLORS.dangerText, marginTop: SPACING.sm }}>
        {isLongEnough ? '✓ Longitud OK' : `Faltan ${8 - password.length} caracteres`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg, justifyContent: 'center', backgroundColor: COLORS.background },
  heading: { fontSize: 24, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  input: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: 12,
    fontSize: 16,
  },
  toggle: { paddingHorizontal: 12, paddingVertical: 12 },
  toggleText: { color: COLORS.primary, fontWeight: 'bold' },
});
