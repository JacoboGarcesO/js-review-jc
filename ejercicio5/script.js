// Arreglo para almacenar usuarios registrados
let usuarios = [];

// Objeto con configuraciones y validaciones
const configuracion = {
    edadMinima: 18,
    edadMaxima: 100,
    longitudMinimaTexto: 2,
    patronEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    patronTelefono: /^[+]?[0-9\s\-()]{9,15}$/,
    interesesMinimos: 1
};

// Obtener elementos del DOM
const formulario = document.getElementById('formularioRegistro');
const campos = {
    nombre: document.getElementById('nombre'),
    email: document.getElementById('email'),
    edad: document.getElementById('edad'),
    telefono: document.getElementById('telefono'),
    ciudad: document.getElementById('ciudad'),
    intereses: document.querySelectorAll('input[name="intereses"]'),
    terminos: document.getElementById('terminos')
};

const errores = {
    nombre: document.getElementById('errorNombre'),
    email: document.getElementById('errorEmail'),
    edad: document.getElementById('errorEdad'),
    telefono: document.getElementById('errorTelefono'),
    ciudad: document.getElementById('errorCiudad'),
    intereses: document.getElementById('errorIntereses'),
    terminos: document.getElementById('errorTerminos')
};

const estadisticas = {
    total: document.getElementById('totalUsuarios'),
    promedio: document.getElementById('promedioEdad'),
    ciudadPopular: document.getElementById('ciudadPopular')
};

const listaUsuarios = document.getElementById('listaUsuarios');
const buscarUsuario = document.getElementById('buscarUsuario');
const filtrarCiudad = document.getElementById('filtrarCiudad');
const modal = document.getElementById('modalConfirmacion');
const notificacion = document.getElementById('notificacion');

// Función para validar un campo específico
function validarCampo(campo, valor) {
    switch(campo) {
        case 'nombre':
            if (!valor || valor.length < configuracion.longitudMinimaTexto) {
                return 'El nombre debe tener al menos 2 caracteres';
            }
            if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor)) {
                return 'El nombre solo puede contener letras y espacios';
            }
            break;
            
        case 'email':
            if (!valor) {
                return 'El email es obligatorio';
            }
            if (!configuracion.patronEmail.test(valor)) {
                return 'Ingresa un email válido';
            }
            // Verificar si el email ya existe
            if (usuarios.some(usuario => usuario.email === valor)) {
                return 'Este email ya está registrado';
            }
            break;
            
        case 'edad':
            const edad = parseInt(valor);
            if (!valor || isNaN(edad)) {
                return 'La edad es obligatoria';
            }
            if (edad < configuracion.edadMinima || edad > configuracion.edadMaxima) {
                return `La edad debe estar entre ${configuracion.edadMinima} y ${configuracion.edadMaxima} años`;
            }
            break;
            
        case 'telefono':
            if (!valor) {
                return 'El teléfono es obligatorio';
            }
            if (!configuracion.patronTelefono.test(valor)) {
                return 'Ingresa un teléfono válido';
            }
            break;
            
        case 'ciudad':
            if (!valor) {
                return 'Selecciona una ciudad';
            }
            break;
            
        case 'intereses':
            const interesesSeleccionados = Array.from(campos.intereses)
                .filter(checkbox => checkbox.checked);
            if (interesesSeleccionados.length < configuracion.interesesMinimos) {
                return 'Selecciona al menos un interés';
            }
            break;
            
        case 'terminos':
            if (!campos.terminos.checked) {
                return 'Debes aceptar los términos y condiciones';
            }
            break;
    }
    return null;
}

// Función para mostrar error en un campo
function mostrarError(campo, mensaje) {
    errores[campo].textContent = mensaje;
    campos[campo].style.borderColor = '#e74c3c';
}

// Función para limpiar error de un campo
function limpiarError(campo) {
    errores[campo].textContent = '';
    if (campos[campo].style) {
        campos[campo].style.borderColor = '#ddd';
    }
}

// Función para validar todo el formulario
function validarFormulario() {
    let esValido = true;
    
    // Limpiar errores previos
    Object.keys(errores).forEach(campo => limpiarError(campo));
    
    // Validar cada campo
    Object.keys(campos).forEach(campo => {
        let valor;
        
        if (campo === 'intereses') {
            valor = Array.from(campos[campo]).filter(cb => cb.checked);
        } else if (campo === 'terminos') {
            valor = campos[campo].checked;
        } else {
            valor = campos[campo].value.trim();
        }
        
        const error = validarCampo(campo, valor);
        if (error) {
            mostrarError(campo, error);
            esValido = false;
        }
    });
    
    return esValido;
}

// Función para obtener datos del formulario
function obtenerDatosFormulario() {
    const interesesSeleccionados = Array.from(campos.intereses)
        .filter(checkbox => checkbox.checked)
        .map(checkbox => checkbox.value);
    
    return {
        id: Date.now(), // ID único basado en timestamp
        nombre: campos.nombre.value.trim(),
        email: campos.email.value.trim().toLowerCase(),
        edad: parseInt(campos.edad.value),
        telefono: campos.telefono.value.trim(),
        ciudad: campos.ciudad.value,
        intereses: interesesSeleccionados,
        fechaRegistro: new Date().toLocaleDateString('es-ES'),
        horaRegistro: new Date().toLocaleTimeString('es-ES')
    };
}

// Función para agregar usuario al arreglo
function agregarUsuario(datosUsuario) {
    usuarios.push(datosUsuario);
    actualizarEstadisticas();
    renderizarUsuarios();
    guardarEnLocalStorage();
    mostrarNotificacion(`Usuario ${datosUsuario.nombre} registrado exitosamente`, 'success');
}

// Función para eliminar usuario
function eliminarUsuario(id) {
    const index = usuarios.findIndex(usuario => usuario.id === id);
    if (index !== -1) {
        const usuario = usuarios[index];
        usuarios.splice(index, 1);
        actualizarEstadisticas();
        renderizarUsuarios();
        guardarEnLocalStorage();
        mostrarNotificacion(`Usuario ${usuario.nombre} eliminado`, 'warning');
    }
}

// Función para actualizar estadísticas
function actualizarEstadisticas() {
    const total = usuarios.length;
    estadisticas.total.textContent = total;
    
    if (total > 0) {
        // Calcular edad promedio
        const sumaEdades = usuarios.reduce((suma, usuario) => suma + usuario.edad, 0);
        const promedioEdad = Math.round(sumaEdades / total);
        estadisticas.promedio.textContent = promedioEdad;
        
        // Encontrar ciudad más popular
        const ciudades = {};
        usuarios.forEach(usuario => {
            ciudades[usuario.ciudad] = (ciudades[usuario.ciudad] || 0) + 1;
        });
        
        const ciudadMasPopular = Object.keys(ciudades).reduce((a, b) => 
            ciudades[a] > ciudades[b] ? a : b
        );
        
        estadisticas.ciudadPopular.textContent = ciudadMasPopular.charAt(0).toUpperCase() + ciudadMasPopular.slice(1);
    } else {
        estadisticas.promedio.textContent = '0';
        estadisticas.ciudadPopular.textContent = '-';
    }
}

// Función para renderizar lista de usuarios
function renderizarUsuarios(usuariosFiltrados = usuarios) {
    if (usuariosFiltrados.length === 0) {
        listaUsuarios.innerHTML = '<p class="mensaje-vacio">No hay usuarios que coincidan con los filtros.</p>';
        return;
    }
    
    const html = usuariosFiltrados.map(usuario => `
        <div class="usuario-item" data-id="${usuario.id}">
            <div class="usuario-info">
                <div class="usuario-nombre">${usuario.nombre}</div>
                <div class="usuario-detalles">
                    📧 ${usuario.email} | 🎂 ${usuario.edad} años | 📍 ${usuario.ciudad.charAt(0).toUpperCase() + usuario.ciudad.slice(1)} | 📞 ${usuario.telefono}
                </div>
                <div class="usuario-detalles">
                    📅 Registrado: ${usuario.fechaRegistro} a las ${usuario.horaRegistro}
                </div>
                <div class="usuario-intereses">
                    ${usuario.intereses.map(interes => 
                        `<span class="interes-tag">${interes.charAt(0).toUpperCase() + interes.slice(1)}</span>`
                    ).join('')}
                </div>
            </div>
            <div class="usuario-acciones">
                <button class="btn-eliminar" onclick="confirmarEliminacion(${usuario.id})">
                    🗑️ Eliminar
                </button>
            </div>
        </div>
    `).join('');
    
    listaUsuarios.innerHTML = html;
}

// Función para filtrar usuarios
function filtrarUsuarios() {
    const textoBusqueda = buscarUsuario.value.toLowerCase();
    const ciudadFiltro = filtrarCiudad.value;
    
    let usuariosFiltrados = usuarios;
    
    // Filtrar por texto de búsqueda
    if (textoBusqueda) {
        usuariosFiltrados = usuariosFiltrados.filter(usuario => 
            usuario.nombre.toLowerCase().includes(textoBusqueda) ||
            usuario.email.toLowerCase().includes(textoBusqueda)
        );
    }
    
    // Filtrar por ciudad
    if (ciudadFiltro) {
        usuariosFiltrados = usuariosFiltrados.filter(usuario => 
            usuario.ciudad === ciudadFiltro
        );
    }
    
    renderizarUsuarios(usuariosFiltrados);
}

// Función para limpiar formulario
function limpiarFormulario() {
    formulario.reset();
    Object.keys(errores).forEach(campo => limpiarError(campo));
}

// Función para mostrar modal de confirmación
function mostrarModal(mensaje, callback) {
    document.getElementById('mensajeConfirmacion').textContent = mensaje;
    modal.style.display = 'block';
    
    document.getElementById('btnConfirmar').onclick = () => {
        callback();
        cerrarModal();
    };
}

// Función para cerrar modal
function cerrarModal() {
    modal.style.display = 'none';
}

// Función para confirmar eliminación
function confirmarEliminacion(id) {
    const usuario = usuarios.find(u => u.id === id);
    if (usuario) {
        mostrarModal(
            `¿Estás seguro de que quieres eliminar a ${usuario.nombre}?`,
            () => eliminarUsuario(id)
        );
    }
}

// Función para mostrar notificación
function mostrarNotificacion(mensaje, tipo = 'success') {
    const mensajeElement = document.getElementById('mensajeNotificacion');
    mensajeElement.textContent = mensaje;
    
    notificacion.className = `notificacion ${tipo}`;
    notificacion.style.display = 'block';
    
    // Auto-ocultar después de 3 segundos
    setTimeout(() => {
        notificacion.style.display = 'none';
    }, 3000);
}

// Función para exportar lista de usuarios
function exportarUsuarios() {
    if (usuarios.length === 0) {
        mostrarNotificacion('No hay usuarios para exportar', 'warning');
        return;
    }
    
    const datosExport = usuarios.map(usuario => ({
        Nombre: usuario.nombre,
        Email: usuario.email,
        Edad: usuario.edad,
        Teléfono: usuario.telefono,
        Ciudad: usuario.ciudad,
        Intereses: usuario.intereses.join(', '),
        'Fecha de Registro': usuario.fechaRegistro
    }));
    
    const csv = convertirACSV(datosExport);
    descargarArchivo(csv, 'usuarios_registrados.csv', 'text/csv');
    mostrarNotificacion('Lista exportada exitosamente', 'success');
}

// Función para convertir datos a CSV
function convertirACSV(datos) {
    const headers = Object.keys(datos[0]);
    const csvContent = [
        headers.join(','),
        ...datos.map(fila => 
            headers.map(header => `"${fila[header]}"`).join(',')
        )
    ].join('\n');
    
    return csvContent;
}

// Función para descargar archivo
function descargarArchivo(contenido, nombreArchivo, tipoMime) {
    const blob = new Blob([contenido], { type: tipoMime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = nombreArchivo;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Función para guardar en localStorage
function guardarEnLocalStorage() {
    try {
        localStorage.setItem('usuariosRegistrados', JSON.stringify(usuarios));
    } catch (error) {
        console.error('Error al guardar en localStorage:', error);
    }
}

// Función para cargar desde localStorage
function cargarDesdeLocalStorage() {
    try {
        const datosGuardados = localStorage.getItem('usuariosRegistrados');
        if (datosGuardados) {
            usuarios = JSON.parse(datosGuardados);
            actualizarEstadisticas();
            renderizarUsuarios();
        }
    } catch (error) {
        console.error('Error al cargar desde localStorage:', error);
        usuarios = [];
    }
}

// Event Listeners
formulario.addEventListener('submit', function(event) {
    event.preventDefault();
    
    if (validarFormulario()) {
        const datosUsuario = obtenerDatosFormulario();
        agregarUsuario(datosUsuario);
        limpiarFormulario();
    }
});

// Validación en tiempo real
Object.keys(campos).forEach(campo => {
    if (campo === 'intereses') {
        campos[campo].forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                const error = validarCampo(campo, Array.from(campos[campo]).filter(cb => cb.checked));
                if (error) {
                    mostrarError(campo, error);
                } else {
                    limpiarError(campo);
                }
            });
        });
    } else if (campo === 'terminos') {
        campos[campo].addEventListener('change', () => {
            const error = validarCampo(campo, campos[campo].checked);
            if (error) {
                mostrarError(campo, error);
            } else {
                limpiarError(campo);
            }
        });
    } else {
        campos[campo].addEventListener('blur', () => {
            const error = validarCampo(campo, campos[campo].value.trim());
            if (error) {
                mostrarError(campo, error);
            } else {
                limpiarError(campo);
            }
        });
        
        campos[campo].addEventListener('input', () => {
            if (errores[campo].textContent) {
                limpiarError(campo);
            }
        });
    }
});

// Otros event listeners
document.getElementById('btnLimpiar').addEventListener('click', limpiarFormulario);

buscarUsuario.addEventListener('input', filtrarUsuarios);
filtrarCiudad.addEventListener('change', filtrarUsuarios);

document.getElementById('btnExportar').addEventListener('click', exportarUsuarios);

document.getElementById('btnLimpiarLista').addEventListener('click', function() {
    if (usuarios.length > 0) {
        mostrarModal(
            '¿Estás seguro de que quieres eliminar todos los usuarios?',
            () => {
                usuarios = [];
                actualizarEstadisticas();
                renderizarUsuarios();
                guardarEnLocalStorage();
                mostrarNotificacion('Lista de usuarios limpiada', 'warning');
            }
        );
    } else {
        mostrarNotificacion('No hay usuarios para eliminar', 'warning');
    }
});

document.getElementById('btnCancelar').addEventListener('click', cerrarModal);

document.getElementById('cerrarNotificacion').addEventListener('click', function() {
    notificacion.style.display = 'none';
});

// Cerrar modal al hacer click fuera
modal.addEventListener('click', function(event) {
    if (event.target === modal) {
        cerrarModal();
    }
});

// Función de inicialización
function inicializar() {
    cargarDesdeLocalStorage();
    console.log('Sistema de registro inicializado');
    console.log('Usuarios cargados:', usuarios.length);
}

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', inicializar);