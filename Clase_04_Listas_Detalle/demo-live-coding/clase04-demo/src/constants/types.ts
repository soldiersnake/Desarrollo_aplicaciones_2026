// 📝 NOTA PROFE: Task crece respecto de la Clase 3:
//   id        → identidad ESTABLE para keyExtractor (nunca el index)
//   completed → la lista ahora es interactiva
export type Category = 'Trabajo' | 'Estudio' | 'Personal';

export type Task = {
  id: string;
  title: string;
  description: string;
  category: Category;
  createdAt: Date;
  completed: boolean;
};

export const CATEGORIES: Category[] = ['Trabajo', 'Estudio', 'Personal'];
