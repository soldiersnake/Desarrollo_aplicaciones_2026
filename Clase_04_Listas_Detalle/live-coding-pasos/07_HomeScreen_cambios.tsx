import { KeyboardAvoidingView, TouchableOpacity } from 'react-native'; // ★ sumalos a los imports
import { TaskForm } from '../components/TaskForm'; // ★

  const [showForm, setShowForm] = useState(false); // ★ ¿mostramos el formulario?

  // ★ el form nos entrega la tarea; la sumamos ARRIBA con un array nuevo
  const addTask = (task: Task) => {
    setTasks((prev) => [task, ...prev]);
    setShowForm(false);
  };

    // ★ la raíz pasa a ser KeyboardAvoidingView y el título va en una fila con el botón
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>Mis tareas</Text>
          <Text style={styles.subheading}>{/* …contador… */}</Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={() => setShowForm((v) => !v)}>
          <Text style={styles.addButtonText}>{showForm ? 'Cerrar' : '+ Nueva'}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        /* …data, keyExtractor, renderItem, ListEmptyComponent… */
        ListHeaderComponent={showForm ? <TaskForm onAddTask={addTask} /> : undefined} // ★
        keyboardShouldPersistTaps="handled" // ★
      />
    </KeyboardAvoidingView>
