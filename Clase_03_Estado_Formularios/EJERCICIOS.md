# Clase 03 · Ejercicios

## Ejercicio 1 · Debugging en vivo: "El Formulario Rebelde" (todo el grupo · 15 min)

Archivo: `src/ejercicios/inicio/Ej1_FormularioRebelde.tsx` (en la demo: `ACTIVA = 'ej1'`).

Los usuarios reportan tres problemas:

1. "Al abrir el teclado no veo el campo de descripción."
2. "Toco **Guardar** y el texto sigue en los campos."
3. "El `console.log` siempre muestra la letra anterior."

**Consigna:** encontrá la línea responsable de cada problema y proponé el arreglo en el chat (**línea + motivo**).

<details><summary>Solución</summary>

1. El contenedor es un `View`: hay que usar `KeyboardAvoidingView` con `behavior="padding"` (sin `behavior` no hace nada).
2. Los `TextInput` no tienen `value`: no están controlados, así que resetear el estado no limpia la pantalla.
3. `console.log(title)` justo después de `setTitle(text)` muestra el valor viejo: el estado nuevo llega en el próximo render. Usar el parámetro `text`.

Código: `src/ejercicios/solucion/Ej1_FormularioRebelde_Solucion.tsx` (`ACTIVA = 'ej1Solucion'`).
</details>

## Ejercicio 2 · Desafío: "Validaciones en tiempo real" (breakouts · 18 min)

Archivo de inicio: `src/ejercicios/inicio/Ej2_ValidacionTiempoReal.tsx` (`ACTIVA = 'ej2'`).

1. Pasá los tres `useState` (título, descripción, prioridad) a **un solo estado objeto**.
2. Actualizá cada campo con **spread**: `setForm((prev) => ({ ...prev, title: text }))`.
3. Creá una constante **derivada** `canSave`: título con 5 o más caracteres y descripción no vacía (sin contar espacios).
4. El botón **Guardar** queda deshabilitado (`disabled={!canSave}` y opacidad baja) mientras `canSave` sea `false`.
5. Extra: elegí la prioridad con tres botones (Baja / Media / Alta) y mostrá un contador `n/5` debajo del título.

Solución: `src/ejercicios/solucion/Ej2_ValidacionTiempoReal_Solucion.tsx` (`ACTIVA = 'ej2Solucion'`).

## Ejercicio 3 · Extra: mostrar / ocultar contraseña

Un `TextInput` de contraseña con un botón **Mostrar / Ocultar** (`secureTextEntry`) y un aviso derivado: "Faltan N caracteres" hasta llegar a 8.

Solución: `src/ejercicios/solucion/Ej3_PasswordToggle.tsx` (`ACTIVA = 'ej3'`).
