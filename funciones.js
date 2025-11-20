// funciones.js
let tareas = require("./data");

// Mostrar todas las tareas
function listarTareas() {
  console.log("\n📋 Lista de tareas:");
  tareas.forEach(t => {
    console.log(`${t.id}. ${t.descripcion} [${t.completada ? "✅" : "❌"}]`);
  });
}

// Agregar nueva tarea con id consecutivo
function agregarTarea(descripcion) {
  const nuevoId = tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1;
  const nuevaTarea = { id: nuevoId, descripcion, completada: false };
  tareas.push(nuevaTarea);
  console.log(`✅ Tarea agregada: ${descripcion}`);
}

// Marcar tarea como completada
function completarTarea(id) {
  const tarea = tareas.find(t => t.id === id);
  if (tarea) {
    tarea.completada = true;
    console.log(`✔️ Tarea completada: ${tarea.descripcion}`);
  } else {
    console.log("⚠️ Tarea no encontrada");
  }
}

// Remover tarea
function removerTarea(id) {
  tareas = tareas.filter(t => t.id !== id);
  console.log(`🗑️ Tarea con id ${id} eliminada`);
}

// Filtrar tareas completadas o pendientes
function filtrarTareas(completadas = true) {
  const filtradas = tareas.filter(t => t.completada === completadas);
  console.log(`\n🔎 Tareas ${completadas ? "completadas" : "pendientes"}:`);
  filtradas.forEach(t => console.log(`${t.id}. ${t.descripcion}`));
}

module.exports = { listarTareas, agregarTarea, completarTarea, removerTarea, filtrarTareas };
