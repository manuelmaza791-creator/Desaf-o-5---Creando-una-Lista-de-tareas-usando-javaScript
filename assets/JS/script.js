// Arreglo inicial Req. 6
const tareas = [
    { id: 1738775201, descripcion: "Hacer deporte", completado: false },
    { id: 1738775202, descripcion: "Estudiar para el desafío", completado: false },
    { id: 1738775203, descripcion: "Sacar a pasear a Laynus", completado: false }
];

// Referencias al DOM para manipular elementos HTML
const input = document.querySelector("#nuevaTareaInput");
const btnAgregar = document.querySelector("#btnAgregar");
const listaTareas = document.querySelector("#listaTareas");
const totalSpan = document.querySelector("#totalTareas");
const realizadasSpan = document.querySelector("#tareasRealizadas");

// Función para renderizar o dibujar la lista de tareas
const render = () => {
    let html = "";
    tareas.forEach((tarea) => {
        html += `
            <tr>
                <td>${tarea.id.toString().slice(-4)}</td> 
                <td class="${tarea.completado ? 'completed' : ''}">${tarea.descripcion}</td>
                <td>
                    <i class="fa-solid ${tarea.completado ? 'fa-check-circle' : 'fa-regular fa-circle'}" 
                       onclick="cambiarEstado(${tarea.id})"></i>
                    <i class="fa-solid fa-times-circle" onclick="borrar(${tarea.id})"></i>
                </td>
            </tr>`;
    });
    listaTareas.innerHTML = html;
    actualizarContadores();
};

// Lógica para agregar, borrar y cambiar estado de tareas
const agregarTarea = () => {
    const nombreTarea = input.value.trim();
    if (!nombreTarea) return alert("Escribe algo primero");

    const nueva = { id: Date.now(), descripcion: nombreTarea, completado: false };
    tareas.push(nueva);
    input.value = "";
    render();
};

const borrar = (id) => {
    const index = tareas.findIndex((t) => t.id === id);
    tareas.splice(index, 1);
    render();
};

const cambiarEstado = (id) => {
    const tarea = tareas.find((t) => t.id === id);
    tarea.completado = !tarea.completado;
    render();
};

const actualizarContadores = () => {
    totalSpan.textContent = tareas.length;
    const realizadas = tareas.filter(t => t.completado).length;
    realizadasSpan.textContent = realizadas;
};

// usamos Event Listeners para agregar las tareas
btnAgregar.addEventListener("click", agregarTarea);

// Agregar con la tecla Enter como alternativa
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") agregarTarea();
});

// Carga inicial de la lista
render();
