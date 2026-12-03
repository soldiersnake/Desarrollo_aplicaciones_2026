# Clase 04 · Ejercicios

## Ejercicio 1 · Debugging en vivo: "La Lista Rota" (todo el grupo · 18 min)

Archivo: `src/ejercicios/inicio/Ej1_ListaRota.tsx` (en la demo: `ACTIVA = 'ej1'`).

Síntomas:

1. En la consola aparece un warning sobre **key**.
2. Tocás una tarea para marcarla y **no pasa nada** en pantalla, aunque el `console.log` dice que cambió.
3. Cada vez que algo cambia, se redibujan **todas** las filas (mirá el log "render fila").

**Consigna:** analizá el código solo durante 3 minutos y después contá en el chat qué falla y cómo lo arreglarías.

<details><summary>Solución</summary>

1. Las tareas no tienen `id` y no hay `keyExtractor`: FlatList usa el índice. Agregar un `id` a cada tarea y `keyExtractor={(item) => item.id}`.
2. `tasks[index].completed = …` muta el objeto y `setTasks(tasks)` pasa **el mismo array**: React compara la referencia y no re-renderiza. Usar `setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))`.
3. `renderItem` es una función anónima nueva en cada render. Extraer la fila a un componente con `memo` y estabilizar `renderItem` y `toggle` con `useCallback`.

Código: `src/ejercicios/solucion/Ej1_ListaRota_Solucion.tsx` (`ACTIVA = 'ej1Solucion'`).
</details>

## Ejercicio 2 · Filtros y estados vacíos con contexto (breakouts o práctica)

Archivo de inicio: `src/ejercicios/inicio/Ej2_FiltrosVacios.tsx` (`ACTIVA = 'ej2'`).

1. Agregá tres botones de filtro: **Todas / Pendientes / Completadas** (un `useState<Filter>`).
2. La lista que se muestra es **derivada**: no hagas un segundo `useState` con la lista filtrada.
3. Usá `ListEmptyComponent` con un mensaje distinto según el filtro (por ejemplo, "¡Nada pendiente! 🎉" o "Todavía no completaste ninguna").
4. Extra: un botón **Borrar completadas** (con `filter`). Mirá qué estado vacío aparece.

Solución: `src/ejercicios/solucion/Ej2_FiltrosVacios_Solucion.tsx` (`ACTIVA = 'ej2Solucion'`).

## Ejercicio 3 · ¿Guardo el objeto o el id? (breakout 3)

Archivo: `src/ejercicios/inicio/Ej3_IdVsObjeto.tsx` (`ACTIVA = 'ej3'`).

Abrí una tarea y tocá **Marcar**: el detalle no cambia, pero al volver la lista sí. ¿Por qué pasa? ¿Cómo lo arreglás guardando solo el `id`?

<details><summary>Solución</summary>

`selected` guarda una **copia** del objeto del momento en que lo tocaste. Al marcar, la lista crea un objeto nuevo, pero `selected` sigue apuntando al viejo. Guardá `selectedId` y derivá la tarea: `const selected = tasks.find((t) => t.id === selectedId) ?? null`. La lista queda como única fuente de verdad.

Código: `src/ejercicios/solucion/Ej3_IdVsObjeto_Solucion.tsx` (`ACTIVA = 'ej3Solucion'`).
</details>
