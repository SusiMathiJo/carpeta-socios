document.addEventListener("DOMContentLoaded", () => {
    const tabla = document.getElementById("tablaNacionalidades");
    const form = document.getElementById("formNacionalidad");
    const nombrePaisInput = document.getElementById("nombrePais");
    const nombreNacInput = document.getElementById("nombreNacionalidad");

    let seleccionCodigo = null;

    // Función para cargar la grilla
    async function cargarNacionalidades() {
        const res = await fetch("http://127.0.0.1:8000/nacionalidades");
        const datos = await res.json();
        tabla.innerHTML = "";
        datos.forEach(item => {
            const fila = document.createElement("tr");
            fila.innerHTML = `
                <td>${item.CodigoPais}</td>
                <td>${item.NombrePais}</td>
                <td>${item.NombreNacionalidad}</td>
                <td>${item.Usuario}</td>
                <td>${item.WS}</td>
                <td>${item.Tiempo}</td>
            `;
            fila.addEventListener("click", () => {
                seleccionCodigo = item.CodigoPais;
                nombrePaisInput.value = item.NombrePais;
                nombreNacInput.value = item.NombreNacionalidad;
            });
            tabla.appendChild(fila);
        });
    }

    cargarNacionalidades();

    // Botón Agregar: limpia el formulario
    document.getElementById("btnAgregar").addEventListener("click", () => {
        seleccionCodigo = null;
        nombrePaisInput.value = "";
        nombreNacInput.value = "";
    });

    // Botón Modificar: solo activa el formulario para grabar cambios
    document.getElementById("btnModificar").addEventListener("click", () => {
        if (!seleccionCodigo) {
            alert("Seleccione un registro de la grilla primero.");
        }
    });

    // Botón Grabar
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const data = {
            nombrepais: nombrePaisInput.value,
            nombrenacionalidad: nombreNacInput.value
        };

        let url = "http://127.0.0.1:8000/nacionalidades";
        let metodo = "POST";

        if (seleccionCodigo) {
            url += `/${seleccionCodigo}`;
            metodo = "PUT";
        }

        const res = await fetch(url, {
            method: metodo,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        if (res.ok) {
            alert("Grabado correctamente");
            nombrePaisInput.value = "";
            nombreNacInput.value = "";
            seleccionCodigo = null;
            cargarNacionalidades();
        } else {
            const err = await res.json();
            alert("Error: " + err.detail);
        }
    });

    // Botón Cancelar
    document.getElementById("btnCancelar").addEventListener("click", () => {
        seleccionCodigo = null;
        nombrePaisInput.value = "";
        nombreNacInput.value = "";
    });

    // Botón Consultar: recarga la grilla
    document.getElementById("btnConsultar").addEventListener("click", cargarNacionalidades);

    // Botón Salir: recarga la página
    document.getElementById("btnSalir").addEventListener("click", () => {
        window.location.reload();
    });
});