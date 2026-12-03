// ★ imports: sumá Alert y el tipo Task
import { Alert, KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { CATEGORIES, Category, Task } from '../constants/types';

  // debajo de los useState:
  const handleAddTask = () => {
    const task: Task = {
      title: title.trim(), // "     " no cuenta
      description: description.trim(),
      category,
      createdAt: new Date(),
    };

    console.log('Tarea creada:', task);
    Alert.alert('Éxito', 'Tarea capturada localmente');

    // reset: volvemos al estado inicial
    setTitle('');
    setDescription('');
    setCategory('Trabajo');
  };

      {/* al final, antes de cerrar el KeyboardAvoidingView */}
      <TouchableOpacity style={styles.button} onPress={handleAddTask} activeOpacity={0.7}>
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>

  // ★ estilos nuevos
  button: {
    marginTop: SPACING.lg,
    paddingVertical: 15,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    backgroundColor: COLORS.primary,
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
