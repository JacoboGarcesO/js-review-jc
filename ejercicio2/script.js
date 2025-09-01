// Arreglo para almacenar las tareas
let tareas = [];
let contadorId = 1;

// Obtener elementos del DOM
const inputNuevaTarea = document.getElementById('nuevaTarea');
const btnAgregarTarea = document.getElementById('agregarTarea');
const listaTareas = document.getElementById('listaTareas');
const totalTareas = document.getElementById('totalTareas');
const tareasCompletadas = document.getElementById('tareasCompletadas');
const btnLimpiarCompletadas = document.getElementById('limpiarCompletadas');
const btnLimpiarTodo = document.getElementById('limpiarTodo');

// Función para crear objeto tarea
function crearTarea(texto) {
    return {
        id: contadorId++,
        texto: texto,
        completada: false,
        fechaCreacion: new Date().toLocaleString()
    };
}

// Función para agregar tarea
function agregarTarea() {
    const textoTarea = inputNuevaTarea.value.trim();
    
    // Condicional para validar entrada
    if (textoTarea === '') {
        alert('Por favor, escribe una tarea');
        return;
    }
    
    // Crear nueva tarea y agregarla al arreglo
    const nuevaTarea = crearTarea(textoTarea);
    tareas.push(nuevaTarea);
    
    // Limpiar input
    inputNuevaTarea.value = '';
    
    // Actualizar la vista
    renderizarTareas();
    actualizarEstadisticas();
}

// Función para eliminar tarea
function eliminarTarea(id) {
    // Usar filter para crear nuevo arreglo sin la tarea eliminada
    tareas = tareas.filter(tarea => tarea.id !== id);
    renderizarTareas();
    actualizarEstadisticas();
}

// Función para marcar tarea como completada
function toggleCompletada(id) {
    // Buscar la tarea en el arreglo y cambiar su estado
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].id === id) {
            tareas[i].completada = !tareas[i].completada;
            break;
        }
    }
    renderizarTareas();
    actualizarEstadisticas();
}

// Función para renderizar todas las tareas
function renderizarTareas() {
    // Limpiar lista actual
    listaTareas.innerHTML = '';
    
    // Condicional para mostrar mensaje si no hay tareas
    if (tareas.length === 0) {
        listaTareas.innerHTML = '<li class="empty-state">No hay tareas. ¡Agrega una nueva!</li>';
        return;
    }
    
    // Ciclo para crear elementos de cada tarea
    tareas.forEach(tarea => {
        const li = document.createElement('li');
        li.className = `tarea-item ${tarea.completada ? 'completada' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" class="tarea-checkbox" ${tarea.completada ? 'checked' : ''} 
                   onchange="toggleCompletada(${tarea.id})">
            <span class="tarea-texto ${tarea.completada ? 'completada' : ''}">${tarea.texto}</span>
            <button class="btn-eliminar" onclick="eliminarTarea(${tarea.id})">Eliminar</button>
        `;
        
        listaTareas.appendChild(li);
    });
}

// Función para actualizar estadísticas
function actualizarEstadisticas() {
    const total = tareas.length;
    const completadas = tareas.filter(tarea => tarea.completada).length;
    
    totalTareas.textContent = total;
    tareasCompletadas.textContent = completadas;
}

// Función para limpiar tareas completadas
function limpiarCompletadas() {
    tareas = tareas.filter(tarea => !tarea.completada);
    renderizarTareas();
    actualizarEstadisticas();
}

// Función para limpiar todas las tareas
function limpiarTodo() {
    if (tareas.length > 0 && confirm('¿Estás seguro de que quieres eliminar todas las tareas?')) {
        tareas = [];
        contadorId = 1;
        renderizarTareas();
        actualizarEstadisticas();
    }
}

// Eventos del DOM
btnAgregarTarea.addEventListener('click', agregarTarea);
btnLimpiarCompletadas.addEventListener('click', limpiarCompletadas);
btnLimpiarTodo.addEventListener('click', limpiarTodo);

// Evento para agregar tarea con Enter
inputNuevaTarea.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        agregarTarea();
    }
});

// Inicializar la aplicación
renderizarTareas();
actualizarEstadisticas();

// Agregar algunas tareas de ejemplo
const tareasEjemplo = [
    'Estudiar JavaScript',
    'Practicar ejercicios del DOM',
    'Revisar conceptos de arreglos'
];

// Ciclo para agregar tareas de ejemplo
for (let i = 0; i < tareasEjemplo.length; i++) {
    const tarea = crearTarea(tareasEjemplo[i]);
    tareas.push(tarea);
}

// Actualizar vista inicial
renderizarTareas();
actualizarEstadisticas();