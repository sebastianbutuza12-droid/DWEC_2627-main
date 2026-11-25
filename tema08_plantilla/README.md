# Tarea 8 · Formulario de inscripción

**Autor:** Eduard Sebastian Butuza · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

> **Plantilla de la tarea 8.** Cómo usarla:
>
> 1. Copia esta carpeta en tu repositorio de DWEC y cámbiale el nombre a `tema08`.
> 2. Esta vez el formulario lo maquetas tú: `index.html` solo trae el primer campo, «nombre», como modelo. Los `id` que usa el JavaScript están en el enunciado.
> 3. `js/app.js` trae `mostrarError()` hecha y el resto con `TODO`; `js/recibido.js`, la lectura de un dato como modelo.
> 4. Flechas en los callbacks y, dentro de ellos, `e.target` en vez de `this`. Nada de `alert()`.
> 5. Sustituye las imágenes de `capturas/` por las tuyas, **con el mismo nombre**.
> 6. Todo lo que va entre [corchetes] es un hueco: cámbialo por lo tuyo. Al terminar, borra este aviso.

[Una o dos líneas: qué hay en esta carpeta y cómo se ve. Por ejemplo: abrir la carpeta en VS Code, pulsar **Go Live** y probar el formulario con la consola abierta (F12).]

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">

La página recién cargada muestra mi nombre y el formulario completo, con los apartados «Tus datos» y «Tu inscripción».

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

Con el campo «Nombre y apellidos» vacío, el navegador muestra «Completa este campo». Si se quita `required` desde F12, el navegador deja pasar ese campo; el servidor debe validar los datos de nuevo porque la validación del cliente se puede modificar.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

Al enviar por GET, los campos con `name` aparecen en la consulta de la URL y la tabla los presenta por campo. «Repite el correo» no llega porque ese control no tiene `name`; nunca enviaría una contraseña por GET porque quedaría expuesta en la URL y el historial del navegador.

### d) Ejercicio 4: los errores, junto a cada campo

![Los errores debajo de cada campo](capturas/d-ej4-errores.png)

[Al menos cuatro errores distintos y de dónde sale cada mensaje.]

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">

[El contador y el nivel después de escribir, el error de los correos y el resumen de FormData.]

## Reflexión

[De 5 a 8 líneas: ¿qué ganas validando con JavaScript en vez de dejarlo al navegador? ¿Por qué ni una ni otra bastan sin validar también en el servidor? ¿Qué pasa con `this` si el manejador del submit es una flecha?]

## Fuentes

- [Título de la página](https://enlace-a-la-fuente)

## Uso de IA

[Si has usado IA: qué herramienta, para qué y qué hiciste después con su respuesta. Si no la has usado, borra este apartado.]
