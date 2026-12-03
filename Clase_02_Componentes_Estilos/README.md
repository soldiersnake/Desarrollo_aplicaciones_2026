# Clase 02 · Consolidación de arquitectura y estilos

**Curso:** Desarrollo de Aplicaciones (V2) · Coderhouse · formato Flex
**Semana 2:** Componentes, estilos y estructura del proyecto
**Clase en vivo:** jueves 19/11 · 23:00–01:00 (hora de Madrid)
**Pre-entrega:** pantallas iniciales y tarjeta de perfil de TaskFlow

## Objetivos

1. Distinguir screens, components, assets y constants.
2. Crear un componente reutilizable que recibe datos por props (`ProfileCard`).
3. Usar `StyleSheet`, un archivo de theme y la composición de estilos con arrays.
4. Tener clara la pre-entrega 2 y cómo se evalúa.

## Contenido de la carpeta

| Archivo / carpeta | Para qué |
|---|---|
| `Clase_02_Slides.pdf` | Presentación genérica para el Zoom |
| `Clase_02_Slides_Coderhouse.pdf` / `.pptx` | Presentación con la plantilla Coder 4.0 |
| `Clase_02_Guia_Profesor.pdf` | Guion privado: tiempos, live coding, corrección y preguntas frecuentes |
| `EJERCICIOS.md` | Consignas de los ejercicios en clase |
| `demo-live-coding/clase02-demo/` | Proyecto Expo en **TypeScript** (igual que `REPOSITORIO_EJEMPLO/CLASE2`) con notas `📝 NOTA PROFE` |
| `solucion-pre-entrega/taskflow-app/` | Solución de referencia de la pre-entrega 2 en **TypeScript** (migrada desde la pre-entrega 1) |
| `../Guia_TypeScript_Expo.pdf` | Guía para alumnos: proyecto nuevo en TS o migración desde JS |

## Agenda (120 min)

| Min | Bloque |
|---|---|
| 0–10 | Repaso de la pre-entrega 1 |
| 10–30 | Arquitectura: screens, components, assets y constants |
| 30–40 | StyleSheet, theme y composición de estilos |
| 40–75 | Live coding: ProfileCard, ProfileScreen, HomeScreen |
| 75–85 | Recreo |
| 85–105 | Ejercicio 1 (refactor) y Ejercicio 2 (#FindTheBug) |
| 105–120 | Pre-entrega 2, quiz V/F y cierre |

## Cómo correr la demo

```bash
cd demo-live-coding/clase02-demo
npm install
npx expo start
```
En `App.tsx`, cambiá `const ACTIVA = 'profile'` por `'home'`, `'ej1'`, `'ej1Solucion'` o `'ej2Solucion'`.

> Proyectos en TypeScript con `create-expo-app` (Expo SDK 58). Revisá los tipos con `npx tsc --noEmit`. Se entregan sin `node_modules`: corré `npm install` antes.
> Las fotos de perfil salen de `i.pravatar.cc`: el dispositivo necesita internet.
