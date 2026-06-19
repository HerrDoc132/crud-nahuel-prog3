const URL_USERS = "http://localhost:3000/usuarios";

// LOGIN
const formLogin = document.getElementById("loginForm");

if (formLogin) {
  formLogin.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const res = await fetch(URL_USERS);
    const usuarios = await res.json();

    const user = usuarios.find(u =>
      u.username === username && u.password === password
    );

    if (!user) {
      alert("Usuario o contraseña incorrectos");
      return;
    }

    localStorage.setItem("usuario", JSON.stringify(user));
    window.location.href = "lista.html";
  });
}

// FUNCIONES GLOBALES
function obtenerUsuario() {
  return JSON.parse(localStorage.getItem("usuario"));
}

function esAdmin() {
  const user = obtenerUsuario();
  return user && user.rol === "admin";
}

function verificarAuth() {
  if (!obtenerUsuario()) {
    window.location.href = "login.html";
  }
}

function logout() {
  localStorage.removeItem("usuario");
  window.location.href = "login.html";
}