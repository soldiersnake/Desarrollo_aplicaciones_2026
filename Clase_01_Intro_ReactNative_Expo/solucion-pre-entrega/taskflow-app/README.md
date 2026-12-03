# TaskFlow 📋

Aplicación móvil de gestión de tareas construida con **React Native + Expo + TypeScript** (Managed Workflow).
Proyecto integrador del curso *Desarrollo de Aplicaciones* — Coderhouse.

> Estado: **Checkpoint 1 — Estructura base**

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

Luego escaneá el QR con Expo Go o presioná `a` para abrir el emulador Android.

## Estructura

```
taskflow-app/
├── App.tsx             # Punto de entrada: renderiza WelcomeScreen
├── tsconfig.json       # Configuración de TypeScript (strict)
├── app.json            # Configuración de Expo (nombre, ícono, splash)
├── assets/             # Íconos y splash requeridos por app.json
└── src/
    ├── components/     # Piezas de UI reutilizables (StatusBadge)
    ├── screens/        # Pantallas completas (WelcomeScreen)
    ├── assets/         # Imágenes y fuentes propias de la app
    └── theme/          # Colores y espaciados globales
```

## Próximos pasos

- Módulo 2: pantallas de lista y detalle de tareas
- Módulo 5: navegación · Módulo 6: Redux Toolkit · Módulo 7: Firebase
