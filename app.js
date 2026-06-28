const URL_PONENTES = "http://localhost:8080/api/ponentes";
const URL_EVENTOS = "http://localhost:8080/api/eventos";

window.onload = () => {

    listarPonentes();
    listarEventos();
    cargarPonentes();

};

/*=================================
        CRUD PONENTES
=================================*/

async function guardarPonente() {

    const id = document.getElementById("idPonente").value;

    const ponente = {

        nombre: document.getElementById("nombre").value,
        especialidad: document.getElementById("especialidad").value,
        email: document.getElementById("email").value,
        aniosExperiencia: parseInt(document.getElementById("aniosExperiencia").value)

    };

    const metodo = id ? "PUT" : "POST";
    const url = id ? `${URL_PONENTES}/${id}` : URL_PONENTES;

    await fetch(url, {

        method: metodo,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(ponente)

    });

    limpiarPonente();
    listarPonentes();
    cargarPonentes();

}

async function listarPonentes() {

    const respuesta = await fetch(URL_PONENTES);
    const datos = await respuesta.json();

    let filas = "";

    datos.forEach(p => {

        filas += `
        <tr>

            <td>${p.id}</td>
            <td>${p.nombre}</td>
            <td>${p.especialidad}</td>
            <td>${p.email}</td>
            <td>${p.aniosExperiencia}</td>

            <td>

                <button
                    class="editar"
                    onclick="editarPonente(${p.id})">

                    Editar

                </button>

                <button
                    class="eliminar"
                    onclick="eliminarPonente(${p.id})">

                    Eliminar

                </button>

            </td>

        </tr>
        `;

    });

    document.getElementById("tablaPonentes").innerHTML = filas;

}

async function cargarPonentes() {

    const respuesta = await fetch(URL_PONENTES);
    const datos = await respuesta.json();

    let opciones = `<option value="">Seleccione un Ponente</option>`;

    datos.forEach(p => {

        opciones += `
            <option value="${p.id}">
                ${p.nombre}
            </option>
        `;

    });

    document.getElementById("ponente").innerHTML = opciones;

}
/*=================================
    EDITAR PONENTE
=================================*/

async function editarPonente(id) {

    const respuesta = await fetch(`${URL_PONENTES}/${id}`);
    const p = await respuesta.json();

    document.getElementById("idPonente").value = p.id;
    document.getElementById("nombre").value = p.nombre;
    document.getElementById("especialidad").value = p.especialidad;
    document.getElementById("email").value = p.email;
    document.getElementById("aniosExperiencia").value = p.aniosExperiencia;

}

/*=================================
    ELIMINAR PONENTE
=================================*/

async function eliminarPonente(id) {

    if (!confirm("¿Desea eliminar este ponente?")) return;

    await fetch(`${URL_PONENTES}/${id}`, {
        method: "DELETE"
    });

    listarPonentes();
    cargarPonentes();

}

/*=================================
    LIMPIAR FORMULARIO
=================================*/

function limpiarPonente() {

    document.getElementById("idPonente").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("especialidad").value = "";
    document.getElementById("email").value = "";
    document.getElementById("aniosExperiencia").value = "";

}

/*=================================
        CRUD EVENTOS
=================================*/

async function guardarEvento() {

    const id = document.getElementById("idEvento").value;

    const evento = {

        nombre: document.getElementById("nombreEvento").value,
        tipo: document.getElementById("tipo").value,
        fecha: document.getElementById("fecha").value,
        capacidad: parseInt(document.getElementById("capacidad").value),

        ponente: {
            id: parseInt(document.getElementById("ponente").value)
        }

    };

    const metodo = id ? "PUT" : "POST";
    const url = id ? `${URL_EVENTOS}/${id}` : URL_EVENTOS;

    await fetch(url, {

        method: metodo,

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(evento)

    });

    limpiarEvento();
    listarEventos();

}

/*=================================
    LISTAR EVENTOS
=================================*/

async function listarEventos() {

    const respuesta = await fetch(URL_EVENTOS);
    const datos = await respuesta.json();

    let filas = "";

    datos.forEach(e => {

        filas += `
        <tr>

            <td>${e.id}</td>
            <td>${e.nombre}</td>
            <td>${e.tipo}</td>
            <td>${e.fecha}</td>
            <td>${e.capacidad}</td>
            <td>${e.ponente ? e.ponente.nombre : "Sin Ponente"}</td>

            <td>

                <button
                    class="editar"
                    onclick="editarEvento(${e.id})">

                    Editar

                </button>

                <button
                    class="eliminar"
                    onclick="eliminarEvento(${e.id})">

                    Eliminar

                </button>

            </td>

        </tr>
        `;

    });

    document.getElementById("tablaEventos").innerHTML = filas;

}
/*=================================
    EDITAR EVENTO
=================================*/

async function editarEvento(id) {

    const respuesta = await fetch(`${URL_EVENTOS}/${id}`);
    const e = await respuesta.json();

    document.getElementById("idEvento").value = e.id;
    document.getElementById("nombreEvento").value = e.nombre;
    document.getElementById("tipo").value = e.tipo;
    document.getElementById("fecha").value = e.fecha;
    document.getElementById("capacidad").value = e.capacidad;
    document.getElementById("ponente").value = e.ponente.id;

}

/*=================================
    ELIMINAR EVENTO
=================================*/

async function eliminarEvento(id) {

    const confirmar = confirm("¿Desea eliminar este evento?");

    if (!confirmar) return;

    await fetch(`${URL_EVENTOS}/${id}`, {
        method: "DELETE"
    });

    listarEventos();

}

/*=================================
    LIMPIAR FORMULARIO EVENTO
=================================*/

function limpiarEvento() {

    document.getElementById("idEvento").value = "";
    document.getElementById("nombreEvento").value = "";
    document.getElementById("tipo").value = "";
    document.getElementById("fecha").value = "";
    document.getElementById("capacidad").value = "";
    document.getElementById("ponente").value = "";

}

/*=================================
    MENSAJE DE BIENVENIDA
=================================*/

console.log("Sistema TechEvent cargado correctamente.");