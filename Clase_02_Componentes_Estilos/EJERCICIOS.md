# Clase 02 · Ejercicios en clase

Se resuelven dentro de `demo-live-coding/clase02-demo` (TypeScript).
Para ver una pantalla, cambiá `ACTIVA` en `App.tsx`.

---

## Ejercicio 1 · De spaghetti a componentes (12 min · breakout)

Abrí `src/ejercicios/inicio/Ej1_PantallaSpaghetti.tsx` (`ACTIVA = 'ej1'`).
La pantalla funciona, pero repite tres veces el mismo bloque de tarjeta con estilos inline.

**Consigna:** extraé un componente `TaskCard` reutilizable que reciba `title` y `dueLabel` por props, con sus estilos en `StyleSheet`, y usalo tres veces.

🔥 **Desafío:** agregá la prop `status: 'pendiente' | 'en-curso' | 'hecha'` con un badge de color distinto para cada estado (y el título tachado si está hecha).

🕵️ ¿Notaste que la 3ª tarjeta tiene otro `marginBottom` y otro `borderColor`? Así nacen las inconsistencias cuando copiamos y pegamos.

✅ Solución: `src/ejercicios/solucion/TaskCard.tsx` + `Ej1_PantallaRefactor.tsx` (`ACTIVA = 'ej1Solucion'`).

---

## Ejercicio 2 · #FindTheBug 🐛 (6 min · individual)

Abrí `src/ejercicios/inicio/Ej2_FindTheBug.tsx`. La tarjeta **compila**, pero tiene **5 problemas**. Ninguno muestra pantalla roja: se ven (o no se ven) en la pantalla.

**Consigna:** encontralos, explicá por qué pasan y corregilos.

✅ Solución comentada: `src/ejercicios/solucion/Ej2_FindTheBug_Solucion.tsx` (`ACTIVA = 'ej2Solucion'`).

1. `<Image>` remota sin `width`/`height` → no se ve.
2. Nombre escrito a mano dentro de la card → ignora la prop `name`, no es reutilizable.
3. `color` en un `View` → los `Text` no heredan estilos de un View.
4. Array de estilos `[variante, base]` → gana el último; va `[base, variante]`.
5. Badge sin `alignSelf: 'flex-start'` → se estira a todo el ancho.
