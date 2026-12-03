# Clase 04 · Listas, renderizado y detalle de elementos

**Curso:** Desarrollo de Aplicaciones (V2) · Coderhouse · formato Flex
**Semana 4:** Listas, renderizado y detalle de elementos
**Clase en vivo:** jueves 3/12 · 23:00–01:00 (hora de Madrid) · 2 h
**Pre-entrega 4:** lista de tareas con detalle y estado vacío

## Objetivos

1. Entender por qué en mobile se usa `FlatList` (virtualización) y no `ScrollView` + `.map`.
2. Usar `keyExtractor` con ids estables y actualizar listas de forma inmutable (`map`, `filter`, spread).
3. Diseñar estados vacíos con `ListEmptyComponent`.
4. Implementar el patrón lista → detalle con un estado (`selectedId`) y conectar el formulario de la Clase 3 a la lista.

## Contenido de la carpeta

| Archivo / carpeta | Para qué |
|---|---|
| `Clase_04_Slides.pdf` | Presentación genérica (25 slides) |
| `Clase_04_Slides_Coderhouse.pdf` / `.pptx` | Presentación con la marca Coder 4.0 (31 slides, con notas del orador) |
| `Clase_04_Guia_Profesor.pdf` | Guion privado: tiempos, qué decir, soluciones, corrección y preguntas |
| `Clase_04_Guia_LiveCoding.pdf` | Paso a paso del live coding: comandos, archivos y código |
| `live-coding-pasos/` | El código de cada paso (el número del archivo es el número del paso). `_cambios` = solo lo nuevo; `_completo` = archivo entero |
| `EJERCICIOS.md` | Consignas del debugging, los filtros y el debate de id vs. objeto |
| `demo-live-coding/clase04-demo/` | Proyecto Expo con la lista de TaskFlow y las soluciones de los ejercicios |
| `solucion-pre-entrega/taskflow-app/` | Solución de referencia del checkpoint 4, para corregir |

## Agenda (120 min)

| Min | Bloque |
|---|---|
| 0–10 | Repaso de la pre-entrega 3 |
| 10–25 | Listas en mobile: FlatList, keys e inmutabilidad |
| 25–60 | Live coding: lista, detalle y estado vacío |
| 60–70 | Recreo |
| 70–88 | Debugging en vivo: la Lista Rota |
| 88–108 | Debate en breakouts: listas profesionales |
| 108–120 | Pre-entrega 4, quiz y cierre |

## Cómo correr la demo

```bash
cd demo-live-coding/clase04-demo
npm install
npx expo start
```

En `App.tsx`, cambiá `const ACTIVA = 'home'` por `ej1`, `ej1Solucion`, `ej2`, `ej2Solucion`, `ej3` o `ej3Solucion`.

> Basado en `REPOSITORIO_EJEMPLO/CLASE4`, en TypeScript (Expo SDK 58). Diferencias: el formulario está conectado a la lista (`onAddTask`), se guarda el `id` seleccionado en vez del objeto, `TaskItem` es un componente y los componentes usan export nombrado.
> La plataforma no publica pesos por criterio para esta pre-entrega: la guía del profesor trae la tabla de corrección con los 5 criterios de evaluación.
