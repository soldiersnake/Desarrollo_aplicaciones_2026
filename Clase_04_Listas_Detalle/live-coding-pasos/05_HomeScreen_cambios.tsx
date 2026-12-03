import { EmptyState } from '../components/EmptyState'; // ★

  // ★ derivado: cuántas quedan pendientes (debajo de toggleTask)
  const pending = tasks.filter((t) => !t.completed).length;

      <Text style={styles.heading}>Mis tareas</Text>
      {/* ★ subtítulo con el contador */}
      <Text style={styles.subheading}>
        {pending === 0 ? 'Todo al día 🎉' : `${pending} pendiente${pending === 1 ? '' : 's'}`}
      </Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={toggleTask} onPress={(id) => console.log('abrir', id)} />
        )}
        ListEmptyComponent={<EmptyState />} // ★ se muestra SOLO si data está vacío
        contentContainerStyle={{ flexGrow: 1 }} // ★
      />

  // ★ estilos: heading con marginBottom: 2 y uno nuevo
  subheading: { fontSize: 14, color: COLORS.textLight, marginBottom: SPACING.md },
