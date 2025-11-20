// main.js
const readline = require("readline");
const { listarTareas, agregarTarea, completarTarea, removerTarea, filtrarTareas } = require("./funciones");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function mostrarMenu() {
  console.log(`
===== 📌 MENÚ DE TAREAS =====
1. Listar tareas
2. Agregar tarea
3. Completar tarea
4. Remover tarea
5. Filtrar completadas
6. Filtrar pendientes
0. Salir
`);
  rl.question("Selecciona una opción: ", manejarOpcion);
}

function manejarOpcion(opcion) {
  switch (opcion) {
    case "1":
      listarTareas();
      break;
    case "2":
      rl.question("Descripción de la nueva tarea: ", desc => {
        agregarTarea(desc);
        mostrarMenu();
      });
      return;
    case "3":
      rl.question("ID de la tarea a completar: ", id => {
        completarTarea(parseInt(id));
        mostrarMenu();
      });
      return;
    case "4":
      rl.question("ID de la tarea a eliminar: ", id => {
        removerTarea(parseInt(id));
        mostrarMenu();
      });
      return;
    case "5":
      filtrarTareas(true);
      break;
    case "6":
      filtrarTareas(false);
      break;
    case "0":
      console.log("👋 Saliendo del gestor de tareas...");
      rl.close();
      return;
    default:
      console.log("⚠️ Opción inválida");
  }
  mostrarMenu();
}

mostrarMenu();
