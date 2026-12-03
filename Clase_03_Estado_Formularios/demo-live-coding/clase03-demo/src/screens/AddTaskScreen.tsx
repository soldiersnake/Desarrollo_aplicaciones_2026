import { TaskForm } from '../components/TaskForm';

// 📝 NOTA PROFE: la pantalla es fina a propósito. El formulario es un componente
// para poder reutilizarlo (ej. "Editar tarea" en el futuro). En la Clase 5 esta
// pantalla se conecta a la navegación y al guardar vuelve a la lista.
export default function AddTaskScreen() {
  return <TaskForm />;
}
