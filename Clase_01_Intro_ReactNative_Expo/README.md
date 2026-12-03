# Clase 01 · Consolidación de React Native y Expo

**Curso:** Desarrollo de Aplicaciones (V2) · Coderhouse · formato Flex
**Semana 1:** Introducción a React Native y Expo
**Clase en vivo:** jueves 12/11 · 2 h
**Pre-entrega:** estructura base de TaskFlow con Expo

## Objetivos

Al terminar la clase, cada estudiante:
1. Entiende qué es React Native (componentes nativos reales, no un WebView) y qué aporta Expo.
2. Tiene el entorno funcionando: Node LTS, `npx expo`, Expo Go o emulador Android.
3. Traduce sus conocimientos de React web: `View`/`Text`, `StyleSheet`, Flexbox en columna y `onPress`.
4. Sabe qué entregar en el checkpoint 1 y cómo se evalúa.

## Contenido de la carpeta

| Archivo / carpeta | Para qué |
|---|---|
| `Clase_01_Slides.pdf` | Presentación para proyectar en el Zoom |
| `Clase_01_Guia_Profesor.pdf` | Guion privado: tiempos, qué decir, live coding, preguntas |
| `EJERCICIOS.md` | Consignas de los ejercicios en clase |
| `demo-live-coding/clase01-demo/` | Proyecto Expo con los 4 pasos del live coding y las soluciones de los ejercicios |
| `solucion-pre-entrega/taskflow-app/` | Solución de referencia del checkpoint 1, para corregir |

## Agenda (120 min)

| Min | Bloque |
|---|---|
| 0–10 | Bienvenida y encuadre del curso Flex |
| 10–25 | Repaso: React Native, Bridge/JSI y Expo |
| 25–40 | Chequeo de entorno y troubleshooting |
| 40–70 | Live coding: del hola mundo al contador |
| 70–80 | Recreo |
| 80–100 | Ejercicios 1 y 2 (y el 3 como desafío) |
| 100–115 | Pre-entrega: consigna, estructura y rúbrica |
| 115–120 | Quiz rápido y cierre |

## Cómo correr la demo

```bash
cd demo-live-coding/clase01-demo
npm install
npx expo start
```
En `App.tsx`, cambiá `const ACTIVA = 'paso1'` por `paso2`…`paso4` o `ej1`…`ej4`.

> Proyectos creados con `create-expo-app` (template blank, **Expo SDK 58**, React Native 0.88, TypeScript). Se entregan sin `node_modules`: corré `npm install` antes.
