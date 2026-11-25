/*
  Tarea 8 · DWEC · [Tu nombre y apellidos]
  Formulario de inscripción.

  Cómo usar esta plantilla:
  · Los ejercicios 1 a 3 son HTML: el formulario se valida y se envía solo, sin JavaScript.
  · Desde el ejercicio 4, la validación la haces tú: añade novalidate al <form>.
  · Los errores se escriben debajo de cada campo con mostrarError(); nada de alert().
  · Como en el tema 7: flechas en los callbacks. Dentro de ellos, this NO es el formulario:
    usa e.target o la constante form.
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");


function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  if (campo.type === "radio") {
    form.querySelectorAll(`[name="${campo.name}"]`).forEach((radio) => {
      radio.classList.remove("is-invalid");
    });
  } else {
    campo.classList.remove("is-invalid");
  }

  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");
}


// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Elige un taller de la tarde.",
  condiciones: "Debes aceptar las condiciones."
};

function mensajeDe(campo) {
  if (campo.validity.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }

  if (campo.validity.typeMismatch) {
    return "Escribe una dirección de correo válida.";
  }

  if (campo.validity.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }

  if (campo.validity.patternMismatch || campo.validity.rangeUnderflow || campo.validity.rangeOverflow) {
    return campo.title;
  }

  if (campo.validity.customError) {
    return campo.validationMessage;
  }

  return "El valor no es válido.";
}


// ============================================================
// Ejercicio 4 · La validación al enviar
// ============================================================

form.addEventListener("submit", (e) => {
  console.log("Se ha intentado enviar el formulario");
  e.preventDefault();
  comprobarCorreos();

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primerCampoInvalido = null;

  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      if (primerCampoInvalido === null) {
        primerCampoInvalido = campo;
      }
    }
  });

  if (primerCampoInvalido !== null) {
    primerCampoInvalido.focus();
    return;
  }

  e.target.submit();
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");

if (comentarios !== null && contador !== null) {
  const actualizarContador = () => {
    contador.textContent = `${comentarios.value.length} de 200 caracteres`;
  };

  comentarios.addEventListener("input", actualizarContador);
  actualizarContador();
}

const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");

if (nivel !== null && valorNivel !== null) {
  const actualizarNivel = () => {
    valorNivel.textContent = nivel.value;
  };

  nivel.addEventListener("input", actualizarNivel);
  actualizarNivel();
}

const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");

function comprobarCorreos() {
  if (email !== null && email2 !== null) {
    if (email2.value !== "" && email2.value !== email.value) {
      email2.setCustomValidity("Los dos correos no coinciden.");
    } else {
      email2.setCustomValidity("");
    }
  }
}

if (email !== null && email2 !== null) {
  email.addEventListener("input", comprobarCorreos);
  email2.addEventListener("input", comprobarCorreos);
}

form.querySelectorAll("input, select, textarea").forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo === email || campo === email2) {
      comprobarCorreos();
    }

    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

form.addEventListener("reset", () => {
  form.querySelectorAll("input, select, textarea").forEach((campo) => {
    if (campo.type === "radio" && campo !== form.querySelector(`[name="${campo.name}"]`)) {
      return;
    }
    quitarError(campo);
  });

  if (email2 !== null) {
    email2.setCustomValidity("");
  }
  if (contador !== null) {
    contador.textContent = "0 de 200 caracteres";
  }
  if (valorNivel !== null) {
    valorNivel.textContent = "5";
  }
});


// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

const verResumen = document.querySelector("#verResumen");
const resumen = document.querySelector("#resumen");
const avisoResumen = document.querySelector("#avisoResumen");

if (verResumen !== null && resumen !== null && avisoResumen !== null) {
  verResumen.addEventListener("click", () => {
    const datos = new FormData(form);
    let cantidadDatos = 0;

    resumen.replaceChildren();

    for (const [campo, valor] of datos) {
      const elemento = document.createElement("li");
      elemento.classList.add("list-group-item");
      elemento.textContent = `${campo}: ${valor === "" ? "(vacío)" : valor}`;
      resumen.append(elemento);
      cantidadDatos += 1;
    }

    avisoResumen.textContent = `Hay ${cantidadDatos} datos. «Repite el correo» no aparece porque ese campo no tiene atributo name y FormData solo recoge campos con name.`;
  });
}
