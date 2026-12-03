import { TaskDetail } from '../components/TaskDetail'; // ★

  const [selectedId, setSelectedId] = useState<string | null>(null); // ★ null = estamos en la lista

  // ★ eliminar: filter devuelve un array nuevo sin esa tarea
  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setSelectedId(null); // volvemos a la lista
  };

  // ★ derivado: la tarea elegida, buscada en la lista (siempre la versión actual)
  const selectedTask = tasks.find((t) => t.id === selectedId) ?? null;

  // ★ "navegación simulada": ANTES del return de la lista
  if (selectedTask) {
    return (
      <TaskDetail
        task={selectedTask}
        onBack={() => setSelectedId(null)}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    );
  }

          {/* ★ en el renderItem: tocar la fila elige la tarea */}
          <TaskItem task={item} onToggle={toggleTask} onPress={setSelectedId} />
