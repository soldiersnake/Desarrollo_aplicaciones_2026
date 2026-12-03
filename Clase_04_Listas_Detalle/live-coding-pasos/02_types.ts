// Tipos del dominio. La tarea suma dos campos respecto de la Clase 3:
export type Category = 'Trabajo' | 'Estudio' | 'Personal';

export type Task = {
  id: string; // ★ identidad ESTABLE para la lista (nunca el index)
  title: string;
  description: string;
  category: Category;
  createdAt: Date;
  completed: boolean; // ★ la lista ahora es interactiva
};

export const CATEGORIES: Category[] = ['Trabajo', 'Estudio', 'Personal'];
