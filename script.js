const form = document.getElementById("form-tarea");
const input = document.getElementById("input-tarea");
const lista = document.getElementById("lista-tareas");
const contador = document.getElementById("contador");
const botonesFiltro = document.querySelectorAll(".filtro");

let tareas = cargarTareas();
let filtroActual = "todas";

function cargarTareas() {
  try {
    return JSON.parse(localStorage.getItem("tareas")) || [];
  } catch {
    return [];
  }
}

function guardarTareas() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function tareasFiltradas() {
  if (filtroActual === "pendientes") return tareas.filter(t => !t.completada);
  if (filtroActual === "completadas") return tareas.filter(t => t.completada);
  return tareas;
}

function render() {
  lista.innerHTML = "";

  tareasFiltradas().forEach(tarea => {
    const li = document.createElement("li");
    if (tarea.completada) li.classList.add("completada");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = tarea.completada;
    check.addEventListener("change", () => alternarTarea(tarea.id));

    const texto = document.createElement("span");
    texto.textContent = tarea.texto;

    const eliminar = document.createElement("button");
    eliminar.type = "button";
    eliminar.className = "btn-eliminar";
    eliminar.textContent = "✕";
    eliminar.setAttribute("aria-label", "Eliminar tarea");
    eliminar.addEventListener("click", () => eliminarTarea(tarea.id));

    li.append(check, texto, eliminar);
    lista.appendChild(li);
  });

  actualizarContador();
}

function actualizarContador() {
  const pendientes = tareas.filter(t => !t.completada).length;
  contador.textContent =
    tareas.length === 0
      ? "No hay tareas todavía."
      : `${pendientes} pendiente(s) de ${tareas.length}`;
}

function agregarTarea(texto) {
  tareas.push({ id: Date.now(), texto: texto, completada: false });
  guardarTareas();
  render();
}

function alternarTarea(id) {
  const tarea = tareas.find(t => t.id === id);
  tarea.completada = !tarea.completada;
  guardarTareas();
  render();
}

function eliminarTarea(id) {
  tareas = tareas.filter(t => t.id !== id);
  guardarTareas();
  render();
}

form.addEventListener("submit", evento => {
  evento.preventDefault();
  const texto = input.value.trim();
  if (texto === "") return;
  agregarTarea(texto);
  input.value = "";
  input.focus();
});

botonesFiltro.forEach(boton => {
  boton.addEventListener("click", () => {
    filtroActual = boton.dataset.filtro;
    botonesFiltro.forEach(b => b.classList.remove("activo"));
    boton.classList.add("activo");
    render();
  });
});

render();