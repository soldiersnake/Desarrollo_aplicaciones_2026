// ★ imports: sumá TouchableOpacity y View, y los tipos
import { KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { CATEGORIES, Category } from '../constants/types'; // ★

  // debajo del estado del título:
  const [description, setDescription] = useState(''); // ★
  const [category, setCategory] = useState<Category>('Trabajo'); // ★

      {/* debajo del input del título (borrá el "Escribiste") */}
      <Text style={styles.label}>Descripción</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="¿Qué hay que hacer?"
        multiline // ★ varias líneas
        style={[styles.input, styles.multiline]}
      />

      <Text style={styles.label}>Categoría</Text>
      <View style={styles.categories}>
        {CATEGORIES.map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setCategory(item)}
            style={[styles.category, category === item && styles.categorySelected]}
          >
            <Text style={[styles.categoryText, category === item && styles.categoryTextSelected]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

  // ★ estilos nuevos (dentro de StyleSheet.create)
  multiline: { height: 100, textAlignVertical: 'top' },
  categories: { flexDirection: 'row', gap: SPACING.sm },
  category: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.card,
  },
  categorySelected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  categoryText: { color: COLORS.text, fontWeight: '500' },
  categoryTextSelected: { color: '#FFFFFF', fontWeight: '700' },
