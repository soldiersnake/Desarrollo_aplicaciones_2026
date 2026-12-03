import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS, SPACING } from '../theme';

// atajo rnfes

// EJEMPLO 4 · useState con un ARRAY (inmutabilidad)
type Item = { id: string; name: string };

export default function E04_ListaCompras() {
  const [text, setText] = useState('');
  const [items, setItems] = useState<Item[]>([]); // 📝 <Item[]>: sin esto TS infiere never[]

  const addItem = () => {
    if (!text.trim()) return;
    // ❌ items.push(...) modifica el MISMO array: React no se entera
    // ✅ creamos un array NUEVO con spread
    setItems((prev) => [...prev, { id: Date.now().toString(), name: text.trim() }]);
    setText('');
  };

  // ✅ filter también devuelve un array nuevo
  const removeItem = (id: string) => setItems((prev) => prev.filter((item) => item.id !== id));

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TextInput
          value={text}
          onChangeText={setText}
          onSubmitEditing={addItem} // Enter del teclado = agregar
          placeholder="Ej: pan"
          style={styles.input}
        />
        <TouchableOpacity style={styles.button} onPress={addItem}>
          <Text style={styles.buttonText}>Agregar</Text>
        </TouchableOpacity>
      </View>

      {/* La FlatList llega la próxima clase; para pocos elementos alcanza con map */}
      {items.map((item) => (
        <TouchableOpacity key={item.id} style={styles.item} onPress={() => removeItem(item.id)}>
          <Text style={styles.itemText}>🛒 {item.name}</Text>
          <Text style={styles.remove}>✕</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.total}>Total: {items.length} productos</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.lg, paddingTop: SPACING.lg * 2, gap: SPACING.sm },
  row: { flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.sm },
  input: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
  },
  button: { backgroundColor: COLORS.primary, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 10 },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold' },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    padding: 14,
    borderRadius: 10,
  },
  itemText: { fontSize: 16, color: COLORS.text },
  remove: { color: COLORS.error, fontWeight: 'bold' },
  total: { marginTop: SPACING.md, color: COLORS.muted },
});
