// ★ 1) sacá Alert y KeyboardAvoidingView de los imports

// ★ 2) el formulario recibe una función del padre
type Props = {
  onAddTask: (task: Task) => void;
};

export function TaskForm({ onAddTask }: Props) {

    // ★ 3) en handleAddTask: en lugar de console.log + Alert…
    onAddTask(task);

  return (
    // ★ 4) el KeyboardAvoidingView pasa a HomeScreen: acá alcanza con un View
    <View style={styles.container}>
      {/* ★ borrá el <Text style={styles.heading}>Nueva tarea</Text> */}
      {/* … los campos quedan igual … */}
    </View>
  );

  // ★ 5) estilos: ahora es una tarjeta dentro de la lista (borrá "heading")
  container: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
