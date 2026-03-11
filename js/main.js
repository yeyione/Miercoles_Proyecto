// Inicializar el registry de prototypes
const prototypeRegistry = new PrototypeRegistry();

// ==================== BUILDER ====================
function ejecutarBuilder(tipo) {
    const resultadoDiv = document.getElementById('result-builder');
    const builder = new ComputadoraBuilder();
    
    let computadora;
    
    if (tipo === 'gamer') {
        computadora = builder
            .setProcesador('Intel Core i9-13900K')
            .setRam('32GB DDR5')
            .setAlmacenamiento('2TB NVMe SSD')
            .setTarjetaGrafica('NVIDIA RTX 4090')
            .setFuentePoder('1000W 80+ Gold')
            .build();
    } else {
        computadora = builder
            .setProcesador('Intel Core i5-13400')
            .setRam('16GB DDR4')
            .setAlmacenamiento('512GB SSD')
            .setFuentePoder('500W 80+ Bronze')
            .build();
    }
    
    resultadoDiv.innerHTML = `<i class="bi bi-check-circle-fill text-success me-2"></i>\n${computadora.mostrarEspecificaciones()}`;
}

// ==================== FACTORY METHOD CON TOASTS Y MODALES ====================

// Inicializar Bootstrap Modal
let alertModal;
document.addEventListener('DOMContentLoaded', function() {
    alertModal = new bootstrap.Modal(document.getElementById('alertModal'));
    // Aplicar tema corporate por defecto
    setTimeout(() => {
        cambiarTema('corporate');
    }, 100);
});

function crearToast() {
    const select = document.getElementById('toastType');
    const toastType = select.value;
    const factory = new ToastFactory();
    
    const mensajes = {
        success: '¡Documento guardado correctamente!',
        error: 'No se pudo conectar al servidor. Verifica tu conexión.',
        warning: 'El archivo excede el tamaño permitido (máx. 10MB)',
        info: 'Hay 3 actualizaciones disponibles para instalar'
    };
    
    const titulos = {
        success: 'Operación Exitosa',
        error: 'Error del Sistema',
        warning: 'Advertencia',
        info: 'Información'
    };
    
    const toast = factory.crearNotificacion(toastType, mensajes[toastType]);
    
    // Crear toast en el DOM
    const toastContainer = document.getElementById('toast-container');
    const toastElement = document.createElement('div');
    toastElement.className = `toast-elegant ${toastType} show`;
    toastElement.setAttribute('role', 'alert');
    toastElement.setAttribute('aria-live', 'assertive');
    toastElement.setAttribute('aria-atomic', 'true');
    
    toastElement.innerHTML = `
        <div class="toast-header">
            <i class="bi ${getIconForType(toastType)} me-2"></i>
            <strong class="me-auto">${titulos[toastType]}</strong>
            <small>ahora</small>
            <button type="button" class="btn-close btn-close-white" onclick="this.closest('.toast-elegant').remove()"></button>
        </div>
        <div class="toast-body">
            ${mensajes[toastType]}
        </div>
    `;
    
    toastContainer.appendChild(toastElement);
    
    // Auto-remover después de 5 segundos
    setTimeout(() => {
        toastElement.remove();
    }, 5000);
    
    // Actualizar resultado
    document.getElementById('result-factory-method').innerHTML = `
        <i class="bi bi-check-circle-fill text-success me-2"></i>
        🍞 Toast de tipo "${toastType}" creado con Factory Method
    `;
}

function crearAlert() {
    const select = document.getElementById('alertType');
    const alertType = select.value;
    const factory = new AlertFactory();
    
    const mensajes = {
        success: '¡Operación exitosa! Los cambios han sido guardados permanentemente en el sistema.',
        danger: '¡Error crítico! No tienes permisos para realizar esta acción. Por favor, contacta al administrador del sistema.',
        warning: '¿Estás seguro de eliminar este archivo? Esta acción no se puede deshacer y se perderán los datos permanentemente.',
        info: 'Bienvenido al sistema de gestión de documentos. Tu último acceso fue: 10:30 AM del día de hoy.'
    };
    
    const titulos = {
        success: '¡Éxito!',
        danger: '¡Error!',
        warning: '¡Atención!',
        info: 'Información'
    };
    
    const alert = factory.crearNotificacion(alertType, mensajes[alertType]);
    
    // Configurar modal
    document.getElementById('alert-title').textContent = titulos[alertType];
    document.getElementById('alert-message').textContent = mensajes[alertType];
    
    const header = document.getElementById('alert-modal-header');
    const confirmBtn = document.getElementById('alert-confirm-btn');
    const icon = document.getElementById('alert-icon');
    
    // Resetear clases
    header.className = 'modal-header';
    confirmBtn.className = 'btn';
    
    // Aplicar clases según tipo
    header.classList.add(alertType);
    confirmBtn.classList.add(alertType);
    
    // Configurar icono
    const iconMap = {
        success: 'bi-check-circle-fill',
        danger: 'bi-exclamation-triangle-fill',
        warning: 'bi-exclamation-circle-fill',
        info: 'bi-info-circle-fill'
    };
    icon.className = `bi ${iconMap[alertType]} me-2`;
    
    // Mostrar modal
    alertModal.show();
    
    // Actualizar resultado
    document.getElementById('result-factory-method').innerHTML = `
        <i class="bi bi-check-circle-fill text-success me-2"></i>
        ⚠️ Alert de tipo "${alertType}" creado con Factory Method
    `;
}

function getIconForType(type) {
    const icons = {
        success: 'bi-check-circle-fill',
        error: 'bi-exclamation-triangle-fill',
        warning: 'bi-exclamation-circle-fill',
        info: 'bi-info-circle-fill'
    };
    return icons[type] || 'bi-bell-fill';
}

// ==================== ABSTRACT FACTORY ACTUALIZADO ====================
function cambiarTema(tema) {
    const container = document.getElementById('theme-form-container');
    const themeName = document.getElementById('current-theme-name');
    const resultadoDiv = document.getElementById('result-abstract-factory');
    
    // Remover todas las clases de tema anteriores
    container.classList.remove('corporate', 'nature', 'midnight', 'autumn');
    
    // Añadir la nueva clase de tema
    container.classList.add(tema);
    
    // Actualizar el nombre del tema
    let nombreTema = '';
    let descripcion = '';
    
    switch(tema) {
        case 'corporate':
            nombreTema = 'Corporate';
            descripcion = 'Estilo profesional con azules corporativos, limpio y formal.';
            break;
        case 'nature':
            nombreTema = 'Nature';
            descripcion = 'Tonos verdes orgánicos que transmiten frescura y sostenibilidad.';
            break;
        case 'midnight':
            nombreTema = 'Midnight';
            descripcion = 'Elegante modo oscuro con acentos azules, perfecto para la noche.';
            break;
        case 'autumn':
            nombreTema = 'Autumn';
            descripcion = 'Cálidos tonos otoñales que evocan confort y calidez.';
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

// Exponer funciones globales
window.crearToast = crearToast;
window.crearAlert = crearAlert;
window.cambiarTema = cambiarTema;
// ==================== PROTOTYPE ====================
function ejecutarPrototype(tipo) {
    const resultadoDiv = document.getElementById('result-prototype');
    
    let clon;
    
    if (tipo === 'reporte') {
        clon = prototypeRegistry.clonarPrototipo('reporte', {
            titulo: 'Reporte de Ventas Q1 2024',
            contenido: 'Las ventas aumentaron un 25% respecto al trimestre anterior',
            autor: 'Juan Pérez'
        });
    } else {
        clon = prototypeRegistry.clonarPrototipo('factura', {
            titulo: 'Factura #F-2024-001',
            contenido: 'Factura #F-2024-001 - Cliente: María García - Total: $1,500.00',
            autor: 'Sistema'
        });
    }
    
    if (clon) {
        resultadoDiv.innerHTML = `<i class="bi bi-check-circle-fill text-success me-2"></i>\n${clon.mostrarInfo()}`;
    } else {
        resultadoDiv.innerHTML = `<i class="bi bi-exclamation-circle-fill text-danger me-2"></i> Error al clonar el prototipo`;
    }
}

// Exponer funciones globalmente
window.ejecutarBuilder = ejecutarBuilder;
window.ejecutarAbstractFactory = ejecutarAbstractFactory;
window.ejecutarFactoryMethod = ejecutarFactoryMethod;
window.ejecutarPrototype = ejecutarPrototype;