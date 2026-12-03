# 📚 Desarrollo de Aplicaciones (V2) · Material de clase

Material para **dictar** el curso *Desarrollo de Aplicaciones* de Coderhouse (formato Flex): slides, guías del profesor, guías de live coding, código de las demos y soluciones de referencia de cada pre-entrega.

> 🔒 Repositorio **de uso interno para profesores**. Las soluciones de las pre-entregas no se comparten con los alumnos antes de la fecha de entrega.

Durante el curso los alumnos construyen **TaskFlow**, una app de gestión de tareas con **React Native + Expo**. Cada clase suma una pieza al mismo proyecto, y cada pre-entrega es un checkpoint de TaskFlow.

![React Native](https://img.shields.io/badge/React_Native-0.88-61DAFB?logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)

---

## 🗓️ Temario y estado del material

Clases en vivo: **jueves de 23:00 a 01:00 (hora de Madrid)**.

| Semana | Tema | Qué se ve | Pre-entrega (checkpoint de TaskFlow) | Material |
|:---:|---|---|---|:---:|
| 1 | [Introducción a React Native y Expo](./Clase_01_Intro_ReactNative_Expo) | Qué es RN y qué aporta Expo, entorno (Node, Expo Go, emulador), `View` / `Text` / `StyleSheet`, Flexbox, `onPress` | Estructura base del proyecto con Expo | ✅ |
| 2 | [Componentes, estilos y estructura](./Clase_02_Componentes_Estilos) | Carpetas `components` / `screens` / `constants`, props tipadas, `theme.ts`, `Image`, estilos condicionales | Pantallas iniciales y tarjeta de perfil | ✅ |
| 3 | [Estado local, eventos y formularios](./Clase_03_Estado_Formularios) | `useState`, inputs controlados, estado derivado, validaciones con *touched*, `KeyboardAvoidingView`, `Alert` | Formulario de nueva tarea (`TaskForm`) | ✅ |
| 4 | [Listas, renderizado y detalle](./Clase_04_Listas_Detalle) | `FlatList`, `keyExtractor`, inmutabilidad (`map` / `filter` / spread), estados vacíos, patrón lista → detalle, levantar el estado | Lista de tareas con detalle y estado vacío | ✅ |
| 5 | Navegación en React Native | React Navigation: Stack y Tabs, `route.params` (reemplaza la navegación simulada de la Clase 4) | Navegación real entre pantallas | ⏳ |
| 6 | Redux Toolkit y estado global | Store, slices, `useSelector` / `useDispatch` (el `console.log` / `useState` de las tareas pasa a Redux) | Estado global de las tareas | ⏳ |
| 7 | Firebase: autenticación y persistencia | Auth y Firestore, datos en la nube | Login y tareas persistidas | ⏳ |
| 8 | Proyecto final: TaskFlow completo | `expo-image-picker` (foto de perfil), revisión de arquitectura y calidad | **Entrega final** (clase en vivo: jueves 14/1) | ⏳ |

✅ listo · ⏳ pendiente

---

## 📁 Estructura del repositorio

```
.
├── README.md                                   ← este archivo
├── Guia_Instalacion_Windows_ReactNative_Expo.pdf
├── Guia_TypeScript_Expo.pdf
├── Clase_01_Intro_ReactNative_Expo/
├── Clase_02_Componentes_Estilos/
├── Clase_03_Estado_Formularios/
├── Clase_04_Listas_Detalle/
└── REPOSITORIO_EJEMPLO/                        ← código de referencia (ver más abajo)
```

### Guías generales (raíz)

| Archivo | Para qué |
|---|---|
| `Guia_Instalacion_Windows_ReactNative_Expo.pdf` | Instalar Node, Android Studio, el emulador y Expo en Windows, paso a paso, con los errores más comunes (PATH, `adb`, emulador que no abre, dispositivo *unauthorized*, etc.). Se puede compartir con los alumnos. |
| `Guia_TypeScript_Expo.pdf` | Cómo crear y configurar un proyecto Expo con TypeScript (`blank-typescript`, `tsconfig`, `npx tsc --noEmit`). |

---

## 🧩 Qué hay dentro de cada clase

Todas las carpetas siguen el mismo formato (la Clase 1 no tiene guía de live coding). Cada una trae su propio `README.md` con objetivos, agenda minuto a minuto y cómo correr la demo.

| Archivo / carpeta | Qué es | ¿Para quién? |
|---|---|---|
| `Clase_NN_Slides.pdf` | Presentación genérica (diseño propio) | Proyectar |
| `Clase_NN_Slides_Coderhouse.pdf` / `.pptx` | La misma clase con la marca **Coder 4.0**. El PPTX es editable y trae **notas del orador** | Proyectar |
| `Clase_NN_Guia_Profesor.pdf` | Guion privado: minuto a minuto, qué decir, soluciones de las actividades, tabla de corrección de la pre-entrega, preguntas probables y plan B | 🔒 Profe |
| `Clase_NN_Guia_LiveCoding.pdf` | El live coding paso a paso: comandos, archivos a crear, código de cada paso, qué se tiene que ver (💾), qué decir (🗣️) y un error provocado para mostrar (💥) | 🔒 Profe |
| `live-coding-pasos/` | El código de cada paso de la guía de live coding, para copiar y pegar si te atrasás | 🔒 Profe |
| `EJERCICIOS.md` | Consignas de las actividades de la clase (debugging, desafíos en breakouts, extras), con la solución plegada | Compartible |
| `demo-live-coding/claseNN-demo/` | Proyecto Expo con el resultado del live coding **y** las soluciones de los ejercicios | Profe / alumnos después de clase |
| `solucion-pre-entrega/taskflow-app/` | TaskFlow resuelto hasta ese checkpoint: referencia para **corregir** | 🔒 Profe |

La Clase 3 tiene además `envivo/`: un live coding alternativo **sin slides**, todo en código (8 ejemplos de `useState`, formularios y validaciones), con su guía PDF.

### Cómo leer `live-coding-pasos/`

- **El número del archivo es el número del paso** de la guía: `05_…` corresponde al paso 5.
- `NN_Archivo_cambios.tsx`: solo lo nuevo de ese paso (las líneas nuevas van marcadas con ★).
- `NN_Archivo_completo.tsx`: el archivo **entero** tal como queda al terminar el paso. Si te perdés en vivo, reemplazás el archivo por este y seguís.
- `NN_Archivo_final.tsx`: la versión final, igual a la de la demo.

### Cómo cambiar de pantalla en las demos

Hasta la Clase 5 no hay navegación, así que en cada demo `App.tsx` tiene una constante para elegir qué se muestra:

```ts
const ACTIVA: keyof typeof PANTALLAS = 'home'; // cambiá a 'ej1', 'ej1Solucion', 'ej2', …
```

Guardás y Fast Refresh muestra la otra pantalla. Las opciones de cada clase están en su `README.md`.

### Notas para el profe dentro del código

Los comentarios que empiezan con `📝 NOTA PROFE` son ayudamemoria para explicar en vivo. Los proyectos de `solucion-pre-entrega/` **no** los tienen: están escritos como los entregaría un alumno.

---

## ▶️ Cómo correr cualquier proyecto

Los proyectos se suben **sin `node_modules`**:

```bash
cd Clase_04_Listas_Detalle/demo-live-coding/clase04-demo
npm install
npx expo start
```

| Forma | Cómo |
|---|---|
| 📱 Emulador Android | `npx expo start` → tecla `a` (con el emulador ya abierto) |
| 🌐 Navegador | `npx expo start --web` (la primera vez: `npx expo install react-dom react-native-web @expo/metro-runtime`) |
| 🔳 Teléfono en la misma wifi | Escanear el QR con **Expo Go** (Android) o con la cámara (iPhone) |
| 🌍 Que los alumnos lo vean en su teléfono | `npm install -g @expo/ngrok` (una vez) y `npx expo start --tunnel` |

Otras teclas útiles con el servidor corriendo: `r` recarga, `j` abre las DevTools, `?` muestra todas. Si algo queda “viejo”: `npx expo start -c`.

> Para instalar paquetes de Expo, usar **`npx expo install`** y no `npm install`: elige la versión compatible con el SDK del proyecto.

---

## 🧭 Convenciones del curso

Lo acordamos entre los profes para que todo el material sea coherente:

- **TypeScript en todo** (`strict`). Expo no revisa los tipos al correr: antes de entregar, `npx tsc --noEmit` tiene que salir sin errores.
- **Expo SDK 58** · React Native 0.88 · React 19.3. Proyectos creados con `npx create-expo-app@latest nombre --template blank-typescript`.
- **Estructura:** `src/components` (componentes), `src/screens` (pantallas), `src/constants` (`theme.ts` con colores y espaciados, `types.ts` con los tipos), `src/data` (datos de prueba).
- **Exports:** los **componentes** con export nombrado (`export function TaskForm`) y las **pantallas** con `export default`.
- **Ramas de Git** por pre-entrega: `feature/add-task-form` (3), `feature/task-list-detail` (4)…
- **Estado:** nunca se muta. Agregar `[nuevo, ...prev]`, modificar `prev.map(…)`, eliminar `prev.filter(…)`.

---

## 📦 Código de referencia: `REPOSITORIO_EJEMPLO`

Es el repo de la otra comisión ([EricBz/DesarrolloDeApps_Com91235](https://github.com/EricBz/DesarrolloDeApps_Com91235)), con una carpeta por clase (`CLASE2` … `Clase8`). Las demos de este repo **se basan en ese código** y lo pasan a TypeScript; cuando hay diferencias (por ejemplo, `behavior="padding"` en `KeyboardAvoidingView` o guardar el id en lugar del objeto), la guía del profesor de cada clase las explica.

> ⚠️ Esa carpeta es un repositorio Git propio, así que en GitHub aparece como un enlace y no como archivos. Para verlo, abrí el enlace de arriba o clonalo aparte.

---

## 🔄 Flujo de trabajo para preparar una clase

1. Revisar en la plataforma de staff la semana: guion de la clase en vivo, actividades y consigna de la pre-entrega.
2. Partir del código de `REPOSITORIO_EJEMPLO/CLASE<N>` y pasarlo a TypeScript con las convenciones de arriba.
3. Armar la carpeta `Clase_NN_Tema/` con el mismo formato que las anteriores (slides, guías, pasos, demo, solución, ejercicios, README).
4. Verificar que cada proyecto pase `npx tsc --noEmit` y corra en el emulador.
5. Actualizar la tabla de **Temario** de este README (⏳ → ✅).

---

## 👨‍🏫 Profesores

| | |
|---|---|
| **Mariano Macias** | [@soldiersnake](https://github.com/soldiersnake) · [marianomaciasgandulfo.com](https://marianomaciasgandulfo.com/) |
| **Adrian Gonzalez** | [@Adrgon](https://github.com/Adrgon) |
