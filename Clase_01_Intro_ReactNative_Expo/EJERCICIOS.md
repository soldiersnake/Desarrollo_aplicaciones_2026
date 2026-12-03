# Clase 01 · Ejercicios en clase

Los ejercicios se resuelven dentro del proyecto `demo-live-coding/clase01-demo`.
Las soluciones están en `src/ejercicios/solucion/`. Para verlas, cambiá `ACTIVA` en `App.tsx` (`'ej1'`, `'ej2'`, `'ej3'`, `'ej4'`).

---

## Ejercicio 1 · Traductor web → native (15 min · grupos)

Partí de `src/ejercicios/inicio/Ej1_TarjetaWeb.jsx`: una tarjeta de tarea escrita en **React web** (div, h2, p, span, button, className y CSS).

**Consigna:** reescribila como componente de React Native que corra en Expo Go, con el mismo aspecto y comportamiento.

Pistas:
- ¿Qué reemplaza a `div`, `h2`, `p`, `span` y `button`?
- `box-shadow` no existe: investigá `shadow*` (iOS) y `elevation` (Android).
- `display: inline-block` tampoco existe: ¿cómo evitás que el badge se estire a todo el ancho? (`alignSelf`)

✅ Solución: `Ej1_TarjetaNativa.tsx`

---

## Ejercicio 2 · Find the bug 🐛 (10 min · individual)

Abrí `src/ejercicios/inicio/Ej2_FindTheBug.tsx`. Tiene **6 errores** típicos de quien viene de la web.

**Consigna:** encontralos, explicá por qué fallan y corregilos.

✅ Solución comentada: `Ej2_FindTheBug_Solucion.tsx`
1. `style` como string CSS → los estilos son objetos.
2. `className` → no existe.
3. Texto suelto dentro de `View` → tiene que ir en `<Text>`.
4. `onClick` → `onPress`.
5. `<img>` → `<Image source={require(...)} />` con tamaño explícito.
6. `font-size` y `'20px'` → `fontSize` y números sin unidad.

---

## Ejercicio 3 · Contador con reglas (15 min · individual · desafío)

Extendé el contador de la clase para que:
- No baje de **0** ni supere **10**.
- Los botones se **deshabiliten** al llegar al límite.
- Haya un selector de **paso** (1 o 5).
- El número cambie de **color**: verde (< 5), ámbar (≥ 5), rojo (= 10).

✅ Solución: `Ej3_ContadorLimites.tsx`

---

## Ejercicio 4 · Esqueleto de app con Flexbox (tarea / extra)

Armá el layout de una app con **header**, **contenido** y **tab bar** inferior usando solo proporciones de `flex` (sin alturas fijas): header `flex: 1`, contenido `flex: 6`, tab bar `flex: 1` con 3 ítems en fila.

✅ Solución: `Ej4_LayoutApp.tsx`. Este esqueleto anticipa la navegación con Bottom Tabs del Módulo 5.
