# Clase 03 · Live coding en vivo (sin slides)

- `Clase_03_LiveCoding_EnVivo.pdf`: la guía paso a paso (crear la app, levantarla en emulador / web / QR / túnel, atajos y los 8 ejemplos).
- `clase03-envivo/`: el proyecto terminado. `npm install` y `npx expo start`. El menú de arriba cambia de ejemplo.
- `pasos/`: cada archivo suelto, para copiar y pegar si te atrasás.

| Archivo | Tema |
|---|---|
| `E01_Contador.tsx` | useState con número · actualización con `prev` |
| `E02_Toggle.tsx` | useState con booleano · Switch |
| `E03_Saludo.tsx` | useState con string · TextInput controlado · derivados |
| `E04_ListaCompras.tsx` | useState con array · inmutabilidad |
| `E05_Perfil.tsx` | useState con objeto · spread |
| `E06_FormLogin.tsx` | Formulario con un useState por campo |
| `E07_FormObjeto.tsx` | Formulario con un objeto + `updateField` genérico |
| `E08_FormValidacion.tsx` | Validación: alerta, mensaje en el campo y botón deshabilitado |
| `showAlert.ts` | `Alert.alert` en el teléfono y `window.alert` en web |

## Levantar la app

```bash
npx expo start            # a = emulador · w = web · QR con Expo Go (misma wifi)
npx expo start --web      # directo al navegador
npm install -g @expo/ngrok
npx expo start --tunnel   # QR que los alumnos pueden escanear desde sus casas
```
