# TaskFlow 📋

Aplicación móvil de gestión de tareas construida con **React Native + Expo + TypeScript** (Managed Workflow).
Proyecto integrador del curso *Desarrollo de Aplicaciones* — Coderhouse.

> Estado: **Checkpoint 2 — Pantallas iniciales y tarjeta de perfil**

## Requisitos

- Node.js LTS
- App **Expo Go** en tu teléfono, o un emulador Android / simulador iOS

## Cómo ejecutarlo

```bash
git clone <url-del-repo>
cd taskflow-app
npm install
npx expo start
```

Para revisar los tipos: `npx tsc --noEmit`

Luego escaneá el QR con Expo Go o presioná `a` para abrir el emulador Android.

## Estructura

```
taskflow-app/
├── App.tsx             # Punto de entrada: renderiza ProfileScreen
├── tsconfig.json       # Configuración de TypeScript (strict)
├── app.json            # Configuración de Expo (nombre, ícono, splash)
├── assets/             # Íconos y splash requeridos por app.json
└── src/
    ├── components/     # ProfileCard (reutilizable, recibe datos por props)
    ├── screens/        # HomeScreen y ProfileScreen
    ├── assets/         # Imágenes y fuentes propias de la app
    └── constants/      # theme.ts: colores y espaciados globales
```

## Qué se ve en esta entrega

- **ProfileScreen**: mi tarjeta de perfil y las de mi equipo, usando el mismo componente `ProfileCard` con distintos datos y estado (Activo / Ausente).
- **HomeScreen**: estructura base de la pantalla de inicio (para verla, cambiá el import en `App.tsx`).

## Próximos pasos

- Módulo 3: formulario para crear tareas · Módulo 4: lista con FlatList
- Módulo 5: navegación · Módulo 6: Redux Toolkit · Módulo 7: Firebase
