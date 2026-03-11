// ==================== ABSTRACT FACTORY CON FORMULARIOS ====================
function cambiarTema(tema) {
    const container = document.getElementById('theme-form-container');
    const themeName = document.getElementById('current-theme-name');
    const resultadoDiv = document.getElementById('result-abstract-factory');
    
    // Remover todas las clases de tema anteriores
    container.classList.remove('neobrutalismo', 'glassmorphism', 'darktech', 'minimalista');
    
    // Añadir la nueva clase de tema
    container.classList.add(tema);
    
    // Actualizar el nombre del tema
    let nombreTema = '';
    let descripcion = '';
    
    switch(tema) {
        case 'neobrutalismo':
            nombreTema = 'Neobrutalismo';
            descripcion = 'Estilo audaz con colores vibrantes, bordes gruesos y sombras marcadas.';
            break;
        case 'glassmorphism':
            nombreTema = 'Glassmorphism';
            descripcion = 'Efecto cristal con transparencia, difuminado y bordes suaves.';
            break;
        case 'darktech':
            nombreTema = 'Darktech';
            descripcion = 'Estilo tecnológico oscuro con acentos neón y efectos de luz.';
            break;
        case 'minimalista':
            nombreTema = 'Minimalista';
            descripcion = 'Diseño limpio con espacios blancos, tipografía clara y simplicidad.';
            break;
    }
    
    themeName.textContent = nombreTema;
    
    // Marcar la tarjeta activa
    document.querySelectorAll('.theme-card').forEach(card => {
        card.classList.remove('active');
        if (card.dataset.theme === tema) {
            card.classList.add('active');
        }
    });
    
    // Mostrar resultado
    resultadoDiv.innerHTML = `
        <i class="bi bi-check-circle-fill text-success me-2"></i>
        🎨 **TEMA CAMBIADO: ${nombreTema}**
═══════════════════════════
✓ Tema aplicado correctamente
✓ Estilo: ${descripcion}
✓ Elementos del formulario actualizados
═══════════════════════════
✨ Formulario generado con Abstract Factory
    `;
}

// También necesitamos modificar la función ejecutarAbstractFactory para mantener consistencia
function ejecutarAbstractFactory(tema) {
    cambiarTema(tema);
}

// ==================== PROTOTYPE MEJORADO ====================
function ejecutarPrototype(tipo) {
    const resultadoDiv = document.getElementById('result-prototype');
    
    let clon;
    let modificaciones = {};
    
    if (tipo === 'reporte') {
        modificaciones = {
            titulo: 'Reporte de Ventas Q1 2024',
            contenido: 'Las ventas aumentaron un 25% respecto al trimestre anterior. El producto más vendido fue el "Laptop Pro X".',
            autor: 'Juan Pérez'
        };
    } else {
        modificaciones = {
            titulo: 'Factura #F-2024-001',
            contenido: 'Factura #F-2024-001 - Cliente: María García - Total: $1,500.00 - Concepto: Servicios de consultoría',
            autor: 'Sistema'
        };
    }
    
    clon = prototypeRegistry.clonarPrototipo(tipo, modificaciones);
    
    if (clon) {
        resultadoDiv.innerHTML = `<i class="bi bi-check-circle-fill text-success me-2"></i>\n${clon.mostrarInfo()}`;
        
        // También mostrar que el original no se modificó
        const original = prototypeRegistry.getPrototipo(tipo);
        resultadoDiv.innerHTML += `\n\n📌 **NOTA**: El documento original "${original.titulo}" permanece sin cambios.`;
    } else {
        resultadoDiv.innerHTML = `<i class="bi bi-exclamation-circle-fill text-danger me-2"></i> Error al clonar el prototipo`;
    }
}

// ==================== FACTORY METHOD MEJORADO ====================
function ejecutarFactoryMethod(tipo) {
    const resultadoDiv = document.getElementById('result-factory-method');
    
    if (tipo === 'toast') {
        const select = document.getElementById('toastType');
        const toastType = select.value;
        const factory = new ToastFactory();
        
        const mensajes = {
            success: '¡Documento guardado correctamente!',
            error: 'No se pudo conectar al servidor. Verifica tu conexión.',
            warning: 'El archivo excede el tamaño permitido (máx. 10MB)',
            info: 'Hay 3 actualizaciones disponibles para instalar'
        };
        
        const toast = factory.crearNotificacion(toastType, mensajes[toastType]);
        resultadoDiv.innerHTML = `<i class="bi bi-check-circle-fill text-success me-2"></i>\n${toast.mostrar()}`;
        
    } else if (tipo === 'alert') {
        const select = document.getElementById('alertType');
        const alertType = select.value;
        const factory = new AlertFactory();
        
        const mensajes = {
            success: '¡Operación exitosa! Los cambios han sido guardados permanentemente.',
            danger: '¡Error crítico! No tienes permisos para realizar esta acción. Contacta al administrador.',
            warning: '¿Estás seguro de eliminar este archivo? Esta acción no se puede deshacer.',
            info: 'Bienvenido al sistema de gestión de documentos. Último acceso: 10:30 AM'
        };
        
        const alert = factory.crearNotificacion(alertType, mensajes[alertType]);
        resultadoDiv.innerHTML = `<i class="bi bi-check-circle-fill text-success me-2"></i>\n${alert.mostrar()}`;
    }
}

// Establecer tema inicial
document.addEventListener('DOMContentLoaded', function() {
    // Aplicar tema neobrutalismo por defecto
    setTimeout(() => {
        cambiarTema('neobrutalismo');
    }, 100);
});

// Exponer funciones globalmente
window.cambiarTema = cambiarTema;
window.ejecutarBuilder = ejecutarBuilder;
window.ejecutarAbstractFactory = ejecutarAbstractFactory;
window.ejecutarFactoryMethod = ejecutarFactoryMethod;
window.ejecutarPrototype = ejecutarPrototype;