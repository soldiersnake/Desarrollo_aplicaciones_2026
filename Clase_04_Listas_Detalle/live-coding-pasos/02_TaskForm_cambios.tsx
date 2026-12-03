// En handleAddTask, el objeto task ahora necesita los 2 campos nuevos:
    const task: Task = {
      id: Date.now().toString(), // ★ id único simple (en la Clase 7 lo genera Firebase)
      title: title.trim(),
      description: description.trim(),
      category,
      createdAt: new Date(),
      completed: false, // ★ toda tarea nueva arranca pendiente
    };
