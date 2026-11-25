# Tarea 8 · Formulario de inscripción

**Autor:** Eduard Sebastian Butuza · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

## Descripción

Esta práctica contiene un formulario de inscripción a las Jornadas de Desarrollo Web 2026. En `index.html` se usan los controles y atributos de validación de HTML5; `app.js` muestra errores junto a los campos y actualiza el contador, el nivel y el resumen. Al enviar el formulario por GET se abre `recibido.html`, donde `recibido.js` lee la consulta de la URL y crea una tabla con los datos. Para abrirlo, carga `index.html` en el navegador desde VS Code, por ejemplo con Live Server.

## Capturas

### a) Página recién cargada

![Página recién cargada con el formulario completo](capturas/a-pagina.png)

Se ve mi nombre en la barra superior y el formulario vacío, organizado en «Tus datos» y «Tu inscripción».

### b) Validación HTML5 del navegador

![Aviso nativo del navegador para el nombre obligatorio](capturas/b-ej2-navegador.png)

Al enviar el formulario vacío, el navegador señala el campo obligatorio «Nombre y apellidos». Si se quita `required` con las herramientas de desarrollo, el navegador deja de exigir ese campo; por eso el servidor debe validar los datos de nuevo, ya que el usuario puede modificar el HTML del cliente.

### c) Datos recibidos por GET

![Página de recepción con la consulta y la tabla de datos](capturas/c-ej3-recibido.png)

El formulario envía por GET los controles que tienen `name`; sus valores aparecen en la consulta de la URL y en la tabla. «Repite el correo» no aparece porque ese control no tiene `name`. No enviaría una contraseña por GET porque quedaría expuesta en la URL y podría permanecer en el historial del navegador.

### d) Errores junto a los campos

![Mensajes de error de validación junto a los campos](capturas/d-ej4-errores.png)

Los errores de nombre, modalidad, taller y condiciones aparecen porque faltan valores obligatorios; sus textos salen del objeto `OBLIGATORIOS`. El mensaje del teléfono sale de su `title`, porque el valor no cumple el `pattern` de nueve cifras.

### e) Eventos y resumen con FormData

![Contador, nivel de JavaScript, correos distintos y resumen](capturas/e-ej5-ej6.png)

El contador muestra los caracteres escritos y el nivel está en 8. Los correos distintos producen un error y el resumen se crea con `FormData`; explica que «Repite el correo» no aparece porque no tiene `name`. En esta prueba también quedaron vacíos algunos campos obligatorios.

## Reflexión

La validación de HTML5 da avisos rápidos para condiciones comunes, como un campo obligatorio o un correo con formato incorrecto.
Con JavaScript puedo mostrar mensajes propios junto a cada campo y comprobar que los dos correos coincidan.
También puedo reaccionar mientras escribo, actualizar el contador y mostrar el resumen antes de enviar.
Ni HTML5 ni JavaScript protegen por sí solos los datos, porque el usuario puede modificar la página o enviar una petición distinta.
Por eso, el servidor debe validar de nuevo cada dato antes de aceptarlo o guardarlo.
En un callback de flecha, `this` no apunta al formulario; uso `e.target` para acceder al formulario que originó el evento.

## Fuentes

- [Bootstrap: formularios](https://getbootstrap.com/docs/5.3/forms/overview/) · estilos, controles y disposición del formulario.
- [MDN: validación de formularios HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation) · atributos de validación y API de restricciones.
- [MDN: URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams) · lectura de los parámetros enviados por GET.
- [MDN: FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData) · recogida de los controles del formulario.

## Uso de IA

He usado chat gpt para errores de codigo y ayudarme a hacer algunos ejercicios
