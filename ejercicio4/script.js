// Arreglo de objetos con las imágenes
const imagenes = [
    {
        id: 1,
        url: 'https://picsum.photos/800/400?random=1',
        titulo: 'Paisaje Natural',
        descripcion: 'Una hermosa vista de la naturaleza con montañas y cielo azul.',
        categoria: 'Naturaleza',
        fecha: '2024-01-15'
    },
    {
        id: 2,
        url: 'https://picsum.photos/800/400?random=2',
        titulo: 'Arquitectura Moderna',
        descripcion: 'Edificios contemporáneos con diseño innovador y líneas limpias.',
        categoria: 'Arquitectura',
        fecha: '2024-01-16'
    },
    {
        id: 3,
        url: 'https://picsum.photos/800/400?random=3',
        titulo: 'Vida Urbana',
        descripcion: 'La energía y el movimiento de la ciudad en una sola imagen.',
        categoria: 'Ciudad',
        fecha: '2024-01-17'
    },
    {
        id: 4,
        url: 'https://picsum.photos/800/400?random=4',
        titulo: 'Arte Abstracto',
        descripcion: 'Formas y colores que despiertan la imaginación y creatividad.',
        categoria: 'Arte',
        fecha: '2024-01-18'
    },
    {
        id: 5,
        url: 'https://picsum.photos/800/400?random=5',
        titulo: 'Tecnología',
        descripcion: 'El futuro está aquí: innovación y desarrollo tecnológico.',
        categoria: 'Tecnología',
        fecha: '2024-01-19'
    }
];

// Variables globales
let imagenActualIndex = 0;
let slideshowInterval = null;
let velocidadSlideshow = 3000; // 3 segundos por defecto

// Obtener elementos del DOM
const imagenActual = document.getElementById('imagenActual');
const tituloImagen = document.getElementById('tituloImagen');
const descripcionImagen = document.getElementById('descripcionImagen');
const imagenActualNum = document.getElementById('imagenActualNum');
const totalImagenes = document.getElementById('totalImagenes');
const contenedorMiniaturas = document.getElementById('contenedorMiniaturas');
const velocidadRange = document.getElementById('velocidadSlideshow');
const valorVelocidad = document.getElementById('valorVelocidad');
const autoLoop = document.getElementById('autoLoop');
const modalInfo = document.getElementById('modalInfo');
const infoDetallada = document.getElementById('infoDetallada');

// Función para mostrar imagen actual
function mostrarImagen(index) {
    // Condicional para validar el índice
    if (index < 0 || index >= imagenes.length) {
        return;
    }
    
    imagenActualIndex = index;
    const imagen = imagenes[index];
    
    // Actualizar elementos del DOM
    imagenActual.src = imagen.url;
    imagenActual.alt = imagen.titulo;
    tituloImagen.textContent = imagen.titulo;
    descripcionImagen.textContent = imagen.descripcion;
    imagenActualNum.textContent = index + 1;
    
    // Actualizar miniaturas activas
    actualizarMiniaturas();
}

// Función para imagen siguiente
function imagenSiguiente() {
    let siguienteIndex = imagenActualIndex + 1;
    
    // Condicional para loop automático
    if (siguienteIndex >= imagenes.length) {
        siguienteIndex = autoLoop.checked ? 0 : imagenes.length - 1;
    }
    
    mostrarImagen(siguienteIndex);
}

// Función para imagen anterior
function imagenAnterior() {
    let anteriorIndex = imagenActualIndex - 1;
    
    // Condicional para loop automático
    if (anteriorIndex < 0) {
        anteriorIndex = autoLoop.checked ? imagenes.length - 1 : 0;
    }
    
    mostrarImagen(anteriorIndex);
}

// Función para crear miniaturas
function crearMiniaturas() {
    contenedorMiniaturas.innerHTML = '';
    
    // Ciclo para crear cada miniatura
    for (let i = 0; i < imagenes.length; i++) {
        const imagen = imagenes[i];
        const miniatura = document.createElement('div');
        miniatura.className = 'miniatura';
        miniatura.innerHTML = `<img src="${imagen.url}" alt="${imagen.titulo}">`;
        
        // Evento click para cambiar imagen
        miniatura.addEventListener('click', function() {
            mostrarImagen(i);
        });
        
        contenedorMiniaturas.appendChild(miniatura);
    }
}

// Función para actualizar miniaturas activas
function actualizarMiniaturas() {
    const miniaturas = document.querySelectorAll('.miniatura');
    
    // Ciclo para actualizar clases
    for (let i = 0; i < miniaturas.length; i++) {
        if (i === imagenActualIndex) {
            miniaturas[i].classList.add('activa');
        } else {
            miniaturas[i].classList.remove('activa');
        }
    }
}

// Función para iniciar slideshow
function iniciarSlideshow() {
    if (slideshowInterval) {
        clearInterval(slideshowInterval);
    }
    
    slideshowInterval = setInterval(function() {
        imagenSiguiente();
    }, velocidadSlideshow);
}

// Función para detener slideshow
function detenerSlideshow() {
    if (slideshowInterval) {
        clearInterval(slideshowInterval);
        slideshowInterval = null;
    }
}

// Función para mostrar modal de información
function mostrarInfo() {
    const imagen = imagenes[imagenActualIndex];
    
    infoDetallada.innerHTML = `
        <p><strong>Título:</strong> ${imagen.titulo}</p>
        <p><strong>Descripción:</strong> ${imagen.descripcion}</p>
        <p><strong>Categoría:</strong> ${imagen.categoria}</p>
        <p><strong>Fecha:</strong> ${imagen.fecha}</p>
        <p><strong>ID:</strong> ${imagen.id}</p>
        <p><strong>URL:</strong> <a href="${imagen.url}" target="_blank">Ver imagen original</a></p>
    `;
    
    modalInfo.style.display = 'block';
}

// Función para cerrar modal
function cerrarModal() {
    modalInfo.style.display = 'none';
}

// Función para actualizar velocidad del slideshow
function actualizarVelocidad() {
    const valor = velocidadRange.value;
    velocidadSlideshow = valor * 1000; // Convertir a milisegundos
    valorVelocidad.textContent = valor;
    
    // Si el slideshow está activo, reiniciarlo con nueva velocidad
    if (slideshowInterval) {
        iniciarSlideshow();
    }
}

// Eventos del DOM
velocidadRange.addEventListener('input', actualizarVelocidad);

// Eventos de teclado
document.addEventListener('keydown', function(event) {
    switch(event.key) {
        case 'ArrowLeft':
            imagenAnterior();
            break;
        case 'ArrowRight':
            imagenSiguiente();
            break;
        case ' ': // Espacio
            event.preventDefault();
            if (slideshowInterval) {
                detenerSlideshow();
            } else {
                iniciarSlideshow();
            }
            break;
        case 'Escape':
            cerrarModal();
            detenerSlideshow();
            break;
        case 'i':
        case 'I':
            mostrarInfo();
            break;
    }
});

// Cerrar modal al hacer click fuera de él
modalInfo.addEventListener('click', function(event) {
    if (event.target === modalInfo) {
        cerrarModal();
    }
});

// Función de inicialización
function inicializar() {
    // Establecer total de imágenes
    totalImagenes.textContent = imagenes.length;
    
    // Crear miniaturas
    crearMiniaturas();
    
    // Mostrar primera imagen
    mostrarImagen(0);
    
    // Configurar velocidad inicial
    actualizarVelocidad();
    
    console.log('Galería inicializada con', imagenes.length, 'imágenes');
}

// Función para agregar nueva imagen (funcionalidad extra)
function agregarImagen(nuevaImagen) {
    // Validar que el objeto tenga las propiedades necesarias
    if (nuevaImagen.url && nuevaImagen.titulo && nuevaImagen.descripcion) {
        imagenes.push({
            id: imagenes.length + 1,
            url: nuevaImagen.url,
            titulo: nuevaImagen.titulo,
            descripcion: nuevaImagen.descripcion,
            categoria: nuevaImagen.categoria || 'Sin categoría',
            fecha: new Date().toISOString().split('T')[0]
        });
        
        // Actualizar la galería
        totalImagenes.textContent = imagenes.length;
        crearMiniaturas();
        
        console.log('Nueva imagen agregada:', nuevaImagen.titulo);
    }
}

// Función para filtrar imágenes por categoría
function filtrarPorCategoria(categoria) {
    const imagenesFiltradas = imagenes.filter(imagen => 
        imagen.categoria.toLowerCase().includes(categoria.toLowerCase())
    );
    
    console.log(`Imágenes de categoría "${categoria}":`, imagenesFiltradas);
    return imagenesFiltradas;
}

// Inicializar la galería cuando se carga la página
document.addEventListener('DOMContentLoaded', inicializar);

// Ejemplo de uso de las funciones adicionales
// Descomentar para probar:
// setTimeout(() => {
//     agregarImagen({
//         url: 'https://picsum.photos/800/400?random=6',
//         titulo: 'Nueva Imagen',
//         descripcion: 'Una imagen agregada dinámicamente',
//         categoria: 'Ejemplo'
//     });
// }, 5000);