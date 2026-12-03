import { TaskItem } from '../components/TaskItem'; // ★

  // ★ debajo del useState: marcar / desmarcar SIN mutar
  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)), // ★ array y objeto NUEVOS
    );
  };

        // ★ el renderItem ahora usa el componente de la fila
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={toggleTask} onPress={(id) => console.log('abrir', id)} />
        )}

  // ★ borrá los estilos card, title y category: ahora viven en TaskItem
