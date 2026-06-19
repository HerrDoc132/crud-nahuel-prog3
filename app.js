const URL = "http://localhost:3000/alumnos";

verificarAuth();

const mensaje = document.getElementById("mensaje");

// MENSAJES
function mostrarMensaje(texto) {
  if (!mensaje) return;
  mensaje.textContent = texto;
}

// VALIDAR
function validar(nombre, apellido, email) {
  return nombre && apellido && email;
}

// FORMULARIO
const form = document.getElementById("formAlumno");

if (form) {

  if (!esAdmin()) {
    form.style.display = "none";
    mostrarMensaje("Solo admin puede modificar");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("id").value;
    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const edad = document.getElementById("edad").value;
    const email = document.getElementById("email").value;
    const comision = document.getElementById("comision").value;
    const activo = document.getElementById("activo").checked;

    if (!validar(nombre, apellido, email)) {
      mostrarMensaje("Completar campos");
      return;
    }

    const alumno = { nombre, apellido, edad, email, comision, activo };

    if (id) {
      await fetch(`${URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(alumno)
      });
    } else {
      await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(alumno)
      });
    }

    form.reset();
  });
}

// LISTA
const lista = document.getElementById("listaAlumnos");
const busqueda = document.getElementById("busqueda");

let alumnos = [];

async function obtenerAlumnos() {
  if (!lista) return;

  const res = await fetch(URL);
  alumnos = await res.json();
  render(alumnos);
}

function render(datos) {
  lista.innerHTML = "";

  datos.forEach(a => {
    lista.innerHTML += `
      <div class="card">
        <h3>${a.nombre} ${a.apellido}</h3>
        <p>${a.email}</p>
        <p>Comisión: ${a.comision}</p>

        <span class="estado ${a.activo ? "activo" : "inactivo"}">
          ${a.activo ? "Activo" : "Inactivo"}
        </span>

        <br><br>

        ${
          esAdmin() ? `
          <button class="btn-edit" onclick="editar(${a.id})">Editar</button>
          <button class="btn-danger" onclick="eliminar(${a.id})">Eliminar</button>
          ` : ""
        }
      </div>
    `;
  });
}

busqueda?.addEventListener("input", () => {
  const texto = busqueda.value.toLowerCase();
  const filtrados = alumnos.filter(a =>
    a.nombre.toLowerCase().includes(texto)
  );
  render(filtrados);
});

function editar(id) {
  window.location.href = `index.html?id=${id}`;
}

async function eliminar(id) {
  if (!confirm("Eliminar?")) return;

  await fetch(`${URL}/${id}`, { method: "DELETE" });
  obtenerAlumnos();
}

async function cargarAlumno() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) return;

  const res = await fetch(`${URL}/${id}`);
  const a = await res.json();

  document.getElementById("id").value = a.id;
  document.getElementById("nombre").value = a.nombre;
  document.getElementById("apellido").value = a.apellido;
  document.getElementById("edad").value = a.edad;
  document.getElementById("email").value = a.email;
  document.getElementById("comision").value = a.comision;
  document.getElementById("activo").checked = a.activo;
}

function mostrarUsuario() {
  const user = obtenerUsuario();
  const span = document.getElementById("usuarioLogueado");

  if (span && user) {
    span.textContent = user.username + " (" + user.rol + ")";
  }
}

mostrarUsuario();

obtenerAlumnos();
cargarAlumno();