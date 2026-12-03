// 📝 NOTA PROFE: los tipos del dominio viven juntos (el repo de referencia también usa constants/types.ts).
// Category es una UNIÓN: TS solo acepta esos 3 textos → no se puede guardar "trabajo" en minúscula por error.
export type Category = 'Trabajo' | 'Estudio' | 'Personal';

// La tarea que arma el formulario. En la Clase 4 le sumamos un id para la FlatList.
export type Task = {
  title: string;
  description: string;
  category: Category;
  createdAt: Date;
};

export const CATEGORIES: Category[] = ['Trabajo', 'Estudio', 'Personal'];
