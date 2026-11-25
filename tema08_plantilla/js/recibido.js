/*
  Tarea 8 · DWEC · Eduard Sebastian Butuza
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?, por ejemplo "?nombre=Luc%C3%ADa&taller=html"
console.log("Ha llegado:", location.search);

// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios.
// El modelo: un dato suelto, por su name
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));

const consulta = document.querySelector("#consulta");
const datos = document.querySelector("#datos");
const avisoVacio = document.querySelector("#avisoVacio");

if (consulta !== null) {
  consulta.textContent = location.search || "(nada)";
}

let cantidadDatos = 0;

if (datos !== null) {
  for (const [campo, valor] of parametros) {
    const fila = document.createElement("tr");
    const nombreCampo = document.createElement("th");
    const valorCampo = document.createElement("td");

    nombreCampo.scope = "row";
    nombreCampo.textContent = campo;
    valorCampo.textContent = valor === "" ? "(vacío)" : valor;
    fila.append(nombreCampo, valorCampo);
    datos.append(fila);
    cantidadDatos += 1;
  }
}

if (cantidadDatos === 0 && avisoVacio !== null) {
  avisoVacio.classList.remove("d-none");
}
