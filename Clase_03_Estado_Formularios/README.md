# Clase 03 · Estado local, eventos y formularios

**Curso:** Desarrollo de Aplicaciones (V2) · Coderhouse · formato Flex
**Semana 3:** Estado local, eventos y formularios
**Clase en vivo:** jueves 26/11 · 23:00–01:00 (hora de Madrid) · 2 h
**Pre-entrega 3:** formulario de nueva tarea (TaskForm) con estado local y validaciones

## Objetivos

1. Entender `useState` como la memoria del componente.
2. Construir inputs controlados con `value` + `onChangeText`.
3. Distinguir estado de estado derivado y validar con el patrón *touched* (`onBlur`).
4. Manejar el teclado con `KeyboardAvoidingView`.

## Contenido de la carpeta

| Archivo / carpeta | Para qué |
|---|---|
| `Clase_03_Slides.pdf` | Presentación genérica (25 slides) |
| `Clase_03_Slides_Coderhouse.pdf` / `.pptx` | Presentación con la marca Coder 4.0 (31 slides, con notas del orador) |
| `Clase_03_Guia_Profesor.pdf` | Guion privado: tiempos, qué decir, soluciones, corrección y preguntas |
| `Clase_03_Guia_LiveCoding.pdf` | Paso a paso del live coding: comandos, archivos y código |
| `live-coding-pasos/` | El código de cada paso de la guía, para copiar y pegar |
| `EJERCICIOS.md` | Consignas del debugging, el desafío y el extra |
| `demo-live-coding/clase03-demo/` | Proyecto Expo con el TaskForm y las soluciones de los ejercicios |
| `solucion-pre-entrega/taskflow-app/` | Solución de referencia del checkpoint 3, para corregir |

## Agenda (120 min)

| Min | Bloque |
|---|---|
| 0–10 | Repaso de la pre-entrega 2 |
| 10–25 | Estado local: useState, inputs controlados, estado derivado |
| 25–60 | Live coding: TaskForm |
| 60–70 | Recreo |
| 70–90 | Debugging en vivo: el Formulario Rebelde |
| 90–108 | Desafío en breakouts: validaciones en tiempo real |
| 108–120 | Pre-entrega 3, quiz y cierre |

## Cómo correr la demo

```bash
cd demo-live-coding/clase03-demo
npm install
npx expo start
```

En `App.tsx`, cambiá `const ACTIVA = 'addTask'` por `ej1`, `ej1Solucion`, `ej2`, `ej2Solucion` o `ej3`.

> Basado en `REPOSITORIO_EJEMPLO/CLASE3`, en TypeScript (Expo SDK 58). Diferencias: `TaskForm` con export nombrado, `KeyboardAvoidingView` con `behavior="padding"`, tipo `Category` y borde de foco.
> Ojo: la consigna de la plataforma dice "título mínimo 3" en los criterios y 5/10 en "Cómo resolver". La demo usa 5/10.
